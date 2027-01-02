"""Nextbike Austria integration."""

from __future__ import annotations

import functools
import logging
from typing import Any

import voluptuous as vol
from homeassistant.components.websocket_api import async_register_command
from homeassistant.components.websocket_api.connection import ActiveConnection
from homeassistant.components.websocket_api.decorators import (
    async_response,
    websocket_command,
)
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED, Platform
from homeassistant.core import CoreState, Event, HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import issue_registry as ir
from homeassistant.util.hass_dict import HassKey

from .card_registration import JSModuleRegistration
from .const import CARD_VERSION, CONF_SYSTEM_ID, DOMAIN
from .coordinator import (
    NextbikeAustriaConfigEntry,
    NextbikeStationCoordinator,
    degraded_issue_id,
)
from .outage import async_clear_outage

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

# Set once the last entry has taken the card's dashboard resource with it.
_CARD_WITHDRAWN: HassKey[bool] = HassKey(f"{DOMAIN}_card_withdrawn")

_LOGGER = logging.getLogger(__name__)
PLATFORMS: list[Platform] = [Platform.SENSOR]


@websocket_command({vol.Required("type"): "nextbike_austria/card_version"})
@async_response
async def _websocket_card_version(
    hass: HomeAssistant,
    connection: ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return the version the card's banner compares its own with."""
    connection.send_result(msg["id"], {"version": CARD_VERSION})


async def async_setup(hass: HomeAssistant, config: dict[str, Any]) -> bool:
    """Set up the Nextbike Austria component (domain-level init).

    Card registration runs once per HA process, not per config entry. The
    bundle is served at once; the resource waits for
    ``EVENT_HOMEASSISTANT_STARTED`` while HA is starting up.
    """
    hass.data.setdefault(DOMAIN, {})

    async_register_command(hass, _websocket_card_version)
    registration = JSModuleRegistration(hass)
    # Right away: HA's web server answers before the started event, and the
    # resource of the last run already sends every dashboard to the bundle.
    await registration.async_register_path()

    async def _register_card(_event: Event | None = None) -> None:
        await registration.async_register()

    if hass.state == CoreState.running:
        await _register_card()
    else:
        hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _register_card)

    return True


async def async_setup_entry(
    hass: HomeAssistant, entry: NextbikeAustriaConfigEntry
) -> bool:
    """Set up Nextbike Austria from a config entry."""
    if hass.data.pop(_CARD_WITHDRAWN, False):
        # async_setup, which registers the card, runs once per HA start.
        await JSModuleRegistration(hass).async_register()

    coordinator = NextbikeStationCoordinator(hass, entry)

    # Subscribe to the shared client's snapshot fan-out BEFORE the first
    # refresh, so a sibling entry's in-flight fetch can already serve this
    # entry rather than making it wait for its own. Wire the unsubscribe via
    # `async_on_unload`, which HA runs on normal unload AND on a setup that
    # never completes (first-refresh ConfigEntryNotReady, platform-forward
    # failure) — leaving a dead coordinator in the member map would have the
    # client pushing snapshots into a torn-down entry.
    coordinator.client.register(coordinator)
    entry.async_on_unload(functools.partial(_deregister_from_client, coordinator))

    # Raises ConfigEntryNotReady when the first fetch fails.
    await coordinator.async_config_entry_first_refresh()

    entry.runtime_data = coordinator

    # Register a device explicitly so the Devices panel shows the entry
    # even before any entity reports state.
    dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(DOMAIN, entry.entry_id)},
        name=entry.title,
        manufacturer="nextbike GmbH",
        model="Bike Sharing Station",
        configuration_url="https://www.nextbike.at/",
    )

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_async_reload_entry))
    return True


def _deregister_from_client(coordinator: NextbikeStationCoordinator) -> None:
    """Unsubscribe a coordinator from its shared client's fan-out.

    Covers a setup that never completed, too. Dropping the client itself from
    ``hass.data`` stays ``async_unload_entry``'s job.
    """
    coordinator.client.unregister(coordinator.entry_id)


async def _async_reload_entry(
    hass: HomeAssistant, entry: NextbikeAustriaConfigEntry
) -> None:
    """Reload the config entry when options are updated."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(
    hass: HomeAssistant, entry: NextbikeAustriaConfigEntry
) -> bool:
    """Unload a config entry.

    The stations of one Austrian system share a ``SharedSystemClient``. It
    leaves ``hass.data`` with the last coordinator registered on it, and
    before the platforms unload, so an entry set up meanwhile gets a new one.
    """
    coordinator = entry.runtime_data
    # Ask the client, not the other entries: ``runtime_data`` exists on a
    # loaded entry only, and reading it from a disabled or retrying one raises.
    if coordinator.client.unregister(coordinator.entry_id):
        hass.data[DOMAIN].get("systems", {}).pop(coordinator.system_id, None)
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)


async def async_remove_entry(
    hass: HomeAssistant, entry: NextbikeAustriaConfigEntry
) -> None:
    """Clean up what outlives the entry.

    The entry's own Repairs issue goes every time: nothing else clears it
    once the coordinator is gone, and it would keep warning about a
    station nobody tracks any more.

    The card resource is registered once globally per integration, so
    reloading or removing a single entry must not remove it. Only when
    no other entries of this domain remain do we unregister.
    """
    ir.async_delete_issue(
        hass, DOMAIN, degraded_issue_id("station_gone", entry.entry_id)
    )
    remaining = [
        e
        for e in hass.config_entries.async_entries(DOMAIN)
        if e.entry_id != entry.entry_id
    ]
    # Nothing is left to report this system's outage for. Read from the
    # entry data, not runtime_data: HA deletes that when it unloads the
    # entry, before it calls this.
    system_id = str(entry.data[CONF_SYSTEM_ID])
    if not any(str(e.data[CONF_SYSTEM_ID]) == system_id for e in remaining):
        async_clear_outage(hass, system_id)
    if remaining:
        return
    registration = JSModuleRegistration(hass)
    await registration.async_unregister()
    hass.data[_CARD_WITHDRAWN] = True
