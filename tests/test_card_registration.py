"""Tests for the JSModuleRegistration helper.

The storage-vs-yaml duck-typing path, the read of the stored list, and the
async_unregister teardown.
"""

from __future__ import annotations

import asyncio
import importlib.util
import sys
from http import HTTPStatus
from types import ModuleType
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.components.lovelace.resources import ResourceStorageCollection
from homeassistant.core import CoreState, HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant.common import MockConfigEntry
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.nextbike_austria import card_registration
from custom_components.nextbike_austria.card_registration import (
    JSModuleRegistration,
)
from custom_components.nextbike_austria.const import (
    CARD_URL,
    CARD_VERSION,
    CONF_STATION_ID,
    DOMAIN,
)

from ._fakes import FakeClient
from .conftest import BASE_ENTRY_DATA, station_snapshot


def _stub_static(hass: HomeAssistant) -> AsyncMock:
    """Replace ``hass.http.async_register_static_paths`` with an AsyncMock."""
    static = AsyncMock()
    hass.http = MagicMock(spec_set=("async_register_static_paths",))
    hass.http.async_register_static_paths = static
    return static


def _build_lovelace(
    items: list[dict[str, Any]],
    *,
    mode: str | None = "storage",
    resource_mode: str | None = None,
) -> MagicMock:
    """Build a fake LovelaceData object with the surface the helper reads."""
    resources = MagicMock()
    resources.async_get_info = AsyncMock()
    resources.async_items = MagicMock(return_value=list(items))
    resources.async_create_item = AsyncMock()
    resources.async_update_item = AsyncMock()
    resources.async_delete_item = AsyncMock()
    lovelace = MagicMock()
    # Use object.__delattr__-friendly pattern: only set the attribute we
    # want to expose on this fake. MagicMock auto-creates attrs, so we
    # explicitly delete the unwanted one before exposing the chosen one.
    if mode is not None:
        lovelace.mode = mode
    else:
        del lovelace.mode
    if resource_mode is not None:
        lovelace.resource_mode = resource_mode
    else:
        del lovelace.resource_mode
    lovelace.resources = resources
    return lovelace


async def test_register_creates_resource_when_absent(hass: HomeAssistant) -> None:
    """Storage-mode + no existing resource → async_create_item is called once."""
    static = _stub_static(hass)
    lovelace = _build_lovelace([])
    hass.data["lovelace"] = lovelace

    reg = JSModuleRegistration(hass)
    await reg.async_register_path()
    await reg.async_register()

    static.assert_awaited_once()
    lovelace.resources.async_create_item.assert_awaited_once()
    created = lovelace.resources.async_create_item.await_args.args[0]
    assert created["url"] == f"{CARD_URL}?v={CARD_VERSION}"
    assert created["res_type"] == "module"


# HA reads the stored resource list when a client first asks for it, so at
# the end of a start it usually isn't loaded. The next two run against HA's
# own collection, with the read made slow enough to overlap.


def _stored_lovelace(
    hass: HomeAssistant, hass_storage: dict[str, Any], *urls: str
) -> ResourceStorageCollection:
    """Install HA's own resource collection over a stored, still unread list."""
    hass_storage["lovelace_resources"] = {
        "version": 1,
        "minor_version": 1,
        "key": "lovelace_resources",
        "data": {
            "items": [
                {"id": f"id{index}", "url": url, "type": "module"}
                for index, url in enumerate(urls)
            ]
        },
    }
    resources = ResourceStorageCollection(hass, MagicMock())
    read = resources.store._async_load

    async def _slow_read() -> Any:
        await asyncio.sleep(0.01)
        return await read()

    resources.store._async_load = _slow_read  # type: ignore[method-assign]
    lovelace = MagicMock(spec_set=("resource_mode", "resources"))
    lovelace.resource_mode = "storage"
    lovelace.resources = resources
    hass.data["lovelace"] = lovelace
    return resources


def _sibling_registration(monkeypatch: pytest.MonkeyPatch, url: str) -> ModuleType:
    """Load card_registration.py a second time, as another integration would."""
    name = f"{card_registration.__name__}_sibling"
    spec = importlib.util.spec_from_file_location(name, card_registration.__file__)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    monkeypatch.setitem(sys.modules, name, module)
    spec.loader.exec_module(module)
    monkeypatch.setattr(module, "CARD_URL", url)
    return module


async def test_register_card_loads_the_stored_list(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The first page opened after an update already gets the new URL."""
    _stub_static(hass)
    resources = _stored_lovelace(
        hass, hass_storage, f"{CARD_URL}?v=0.0.0", "/other/card.js?v=1"
    )

    await JSModuleRegistration(hass).async_register()

    assert [item["url"] for item in resources.async_items()] == [
        f"{CARD_URL}?v={CARD_VERSION}",
        "/other/card.js?v=1",
    ]


async def test_register_card_keeps_a_sibling_update(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Two integrations registering at the same moment both keep their URL."""
    _stub_static(hass)
    sibling_url = "/sibling/card.js"
    resources = _stored_lovelace(
        hass, hass_storage, f"{CARD_URL}?v=0.0.0", f"{sibling_url}?v=0.0.0"
    )
    sibling = _sibling_registration(monkeypatch, sibling_url)

    await asyncio.gather(
        JSModuleRegistration(hass).async_register(),
        sibling.JSModuleRegistration(hass).async_register(),
    )

    assert [item["url"] for item in resources.async_items()] == [
        f"{CARD_URL}?v={CARD_VERSION}",
        f"{sibling_url}?v={CARD_VERSION}",
    ]


async def test_register_updates_outdated_resource(hass: HomeAssistant) -> None:
    """An existing resource with a stale ?v=… is upserted to the current version."""
    _stub_static(hass)
    stale = {"id": "abc", "url": f"{CARD_URL}?v=0.0.0", "res_type": "module"}
    lovelace = _build_lovelace([stale])
    hass.data["lovelace"] = lovelace

    reg = JSModuleRegistration(hass)
    await reg.async_register()

    lovelace.resources.async_update_item.assert_awaited_once_with(
        "abc",
        {"res_type": "module", "url": f"{CARD_URL}?v={CARD_VERSION}"},
    )
    lovelace.resources.async_create_item.assert_not_awaited()


async def test_register_skips_when_already_current(hass: HomeAssistant) -> None:
    """Existing resource matching ``CARD_URL?v=CARD_VERSION`` → no writes."""
    _stub_static(hass)
    current = {
        "id": "abc",
        "url": f"{CARD_URL}?v={CARD_VERSION}",
        "res_type": "module",
    }
    lovelace = _build_lovelace([current])
    hass.data["lovelace"] = lovelace

    reg = JSModuleRegistration(hass)
    await reg.async_register()

    lovelace.resources.async_update_item.assert_not_awaited()
    lovelace.resources.async_create_item.assert_not_awaited()


async def test_register_noop_in_yaml_mode(hass: HomeAssistant) -> None:
    """YAML-mode Lovelace must not be mutated — user manages the resource."""
    _stub_static(hass)
    lovelace = _build_lovelace([], mode="yaml")
    hass.data["lovelace"] = lovelace

    reg = JSModuleRegistration(hass)
    await reg.async_register()

    lovelace.resources.async_create_item.assert_not_awaited()
    lovelace.resources.async_update_item.assert_not_awaited()


async def test_register_uses_resource_mode_on_new_ha(hass: HomeAssistant) -> None:
    """HA ≥ 2026.2 reads `resource_mode` instead of `mode`."""
    _stub_static(hass)
    lovelace = _build_lovelace([], mode=None, resource_mode="storage")
    hass.data["lovelace"] = lovelace

    reg = JSModuleRegistration(hass)
    await reg.async_register()

    lovelace.resources.async_create_item.assert_awaited_once()


async def test_register_fails_closed_when_neither_mode_field_set(
    hass: HomeAssistant,
) -> None:
    """If neither `mode` nor `resource_mode` exists, treat as non-storage."""
    _stub_static(hass)
    lovelace = _build_lovelace([], mode=None, resource_mode=None)
    hass.data["lovelace"] = lovelace

    reg = JSModuleRegistration(hass)
    await reg.async_register()

    lovelace.resources.async_create_item.assert_not_awaited()


async def test_register_warns_when_card_missing(
    hass: HomeAssistant, tmp_path: Any, caplog: pytest.LogCaptureFixture
) -> None:
    """A missing card JS path logs a warning instead of raising."""
    _stub_static(hass)
    bad_path = tmp_path / "missing.js"

    with patch("custom_components.nextbike_austria.card_registration.Path") as path_cls:
        path_cls.return_value.parent.__truediv__.return_value.__truediv__.return_value = bad_path
        caplog.clear()
        with caplog.at_level("WARNING"):
            reg = JSModuleRegistration(hass)
            await reg.async_register_path()

    assert any("Card JS not found" in rec.message for rec in caplog.records), (
        "expected warning when card JS file is missing"
    )


async def test_register_skips_when_http_unavailable(hass: HomeAssistant) -> None:
    """Pytest env without `http` component must not crash registration."""
    # `hass.http` is None in the bare pytest-homeassistant env.
    reg = JSModuleRegistration(hass)
    await reg.async_register_path()  # no exception = pass


async def test_unregister_removes_resource(hass: HomeAssistant) -> None:
    """async_unregister deletes the integration's resource in storage mode."""
    existing = {
        "id": "abc",
        "url": f"{CARD_URL}?v={CARD_VERSION}",
        "res_type": "module",
    }
    lovelace = _build_lovelace([existing])
    hass.data["lovelace"] = lovelace

    reg = JSModuleRegistration(hass)
    await reg.async_unregister()

    lovelace.resources.async_delete_item.assert_awaited_once_with("abc")


async def test_unregister_noop_in_yaml_mode(hass: HomeAssistant) -> None:
    """YAML mode → unregister must not touch the resource collection."""
    existing = {"id": "abc", "url": f"{CARD_URL}?v={CARD_VERSION}"}
    lovelace = _build_lovelace([existing], mode="yaml")
    hass.data["lovelace"] = lovelace

    reg = JSModuleRegistration(hass)
    await reg.async_unregister()

    lovelace.resources.async_delete_item.assert_not_awaited()


async def test_the_bundle_is_served_while_ha_is_starting(
    hass: HomeAssistant, hass_client_no_auth: ClientSessionGenerator
) -> None:
    """HA's web server answers before the started event, so the path must too.

    The resource of the last run already sends every dashboard to the bundle,
    and a page asks for it once: a 404 leaves the card out until a reload.
    """
    hass.set_state(CoreState.starting)
    assert await async_setup_component(hass, "http", {})
    assert await async_setup_component(hass, DOMAIN, {})
    client = await hass_client_no_auth()

    response = await client.get(CARD_URL)

    assert response.status == HTTPStatus.OK


async def test_a_station_added_after_the_last_one_brings_the_card_back(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """Without a restart: `async_setup` doesn't run a second time."""

    async def _add() -> MockConfigEntry:
        entry = MockConfigEntry(domain=DOMAIN, data=dict(BASE_ENTRY_DATA))
        entry.add_to_hass(hass)
        assert await hass.config_entries.async_setup(entry.entry_id)
        await hass.async_block_till_done()
        return entry

    assert await async_setup_component(hass, "http", {})
    _stub_static(hass)
    resources = _stored_lovelace(hass, hass_storage)
    client = FakeClient()
    client.set_stations({str(BASE_ENTRY_DATA[CONF_STATION_ID]): station_snapshot()})
    with patch(
        "custom_components.nextbike_austria.coordinator._get_shared_client",
        return_value=client,
    ):
        first = await _add()
        registered = [item["url"] for item in resources.async_items()]
        assert registered

        await hass.config_entries.async_remove(first.entry_id)
        await hass.async_block_till_done()
        assert resources.async_items() == []

        await _add()
    assert [item["url"] for item in resources.async_items()] == registered
