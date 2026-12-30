"""Sensor platform for Nextbike Austria.

Each config entry (one station) exposes three sensors:

* ``bikes_available`` — total bikes currently parked at the station.
* ``docks_available`` — empty docks (inverse of bikes; useful for
  automations that trigger when you can return a bike).
* ``ebikes_available`` — subset of bikes whose vehicle type is pedelec or
  throttle-electric. 0 when the system has no e-bikes.

Richer per-vehicle data (coords of every floating bike, rental URIs, etc.)
is available via the shared client but would inflate the entity count and
attribute size. If a user needs it, they can template against
``extra_state_attributes["rental_uri"]`` or query the diagnostics dump.
"""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.components.sensor import SensorEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity
from homeassistant.util import dt as dt_util

from .const import ATTRIBUTION, AUSTRIAN_SYSTEMS, DOMAIN
from .coordinator import NextbikeAustriaConfigEntry, NextbikeStationCoordinator

_LOGGER = logging.getLogger(__name__)

PARALLEL_UPDATES = 0

# Single source of truth for human-friendly per-system labels — the
# card mirrors this via the `system_label` sensor attribute rather
# than carrying its own `SYSTEM_LABEL` table. Adding a system is a
# one-line change in `AUSTRIAN_SYSTEMS` and propagates everywhere.
_SYSTEM_LABELS: dict[str, str] = {sys["id"]: sys["region"] for sys in AUSTRIAN_SYSTEMS}


def _epoch_to_iso(value: Any) -> str | None:
    """Convert a GBFS Unix-epoch second to ISO-8601 UTC.

    GBFS publishes `last_reported` as an integer epoch second; HA template
    consumers and the Lovelace card both prefer ISO-8601, so convert at the
    attribute boundary. Non-numeric, missing, or out-of-range values yield
    None instead of raising — upstream payload shape drift shouldn't take
    the sensor down.
    """
    if value is None:
        return None
    try:
        ts = float(value)
        return dt_util.utc_from_timestamp(ts).isoformat()
    except (TypeError, ValueError, OverflowError, OSError):
        # OverflowError / OSError: an absurd epoch (e.g. a garbage
        # 99999999999999) is out of range for the platform's time_t.
        return None


async def async_setup_entry(
    hass: HomeAssistant,
    entry: NextbikeAustriaConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up sensor entities from a config entry."""
    coordinator = entry.runtime_data
    async_add_entities(
        [
            _BikesAvailableSensor(coordinator, entry),
            _DocksAvailableSensor(coordinator, entry),
            _EbikesAvailableSensor(coordinator, entry),
        ]
    )


class _BaseStationSensor(CoordinatorEntity[NextbikeStationCoordinator], SensorEntity):
    """Shared scaffolding for all per-station sensors."""

    _attr_has_entity_name = True
    _attr_attribution = ATTRIBUTION
    # Deliberately no state_class: bikes-available is a sawtooth that
    # jumps on every rental/return — the hourly LTS mean/min/max
    # carries no analytical signal worth keeping forever. Dropping
    # state_class stops new long-term statistics; existing orphan
    # buckets clear via Settings → System → Statistics.
    _attr_native_unit_of_measurement = "bikes"

    # Subclasses set these:
    _translation_key: str
    _unique_key: str

    def __init__(
        self,
        coordinator: NextbikeStationCoordinator,
        entry: NextbikeAustriaConfigEntry,
    ) -> None:
        """Initialise the sensor."""
        super().__init__(coordinator)
        self._entry = entry
        # KEEP STABLE — changing the unique_id format wipes existing
        # entity registry rows for all users.
        self._attr_unique_id = f"{entry.entry_id}_{self._unique_key}"
        self._attr_translation_key = self._translation_key
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=entry.title,
            manufacturer="nextbike GmbH",
            model="Bike Sharing Station",
            configuration_url="https://www.nextbike.at/",
        )


class _BikesAvailableSensor(_BaseStationSensor):
    """Total bikes available at the station."""

    _translation_key = "bikes_available"
    _unique_key = "bikes"

    # Excluded from the recorder — only _BikesAvailableSensor publishes
    # these attributes, so the _unrecorded_attributes set belongs here
    # rather than on the shared base class the docks / ebikes sensors
    # also derive from.
    # - last_reported: ISO timestamp from upstream that rotates on every
    #   poll cycle. Pure churn; the card reads it live.
    # - vehicle_types_available: per-type {id, count} list that rotates on
    #   every rental/return. The aggregated counts are already the sensor
    #   *states* (bikes/docks/ebikes) — keeping the breakdown in history
    #   isn't why anyone installed nextbike.
    # - e_bike_battery_list: per-bike battery percentages, list rotates on
    #   every rental + every battery sample. Aggregated avg/min/max are
    #   recorded — those carry the real battery-health trend.
    _unrecorded_attributes = frozenset(
        {"last_reported", "vehicle_types_available", "e_bike_battery_list"}
    )

    @property
    def native_value(self) -> int | None:
        """Return the bike count from the latest coordinator snapshot."""
        data = self.coordinator.data or {}
        value = data.get("num_bikes_available")
        # `bool` is a subclass of `int`, so a stray GBFS boolean would
        # otherwise coerce to 0/1 — reject it explicitly.
        if isinstance(value, bool) or not isinstance(value, int):
            return None
        return int(value)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Station metadata, per-type breakdown, and rental links.

        ``num_docks_available`` and ``is_virtual_station`` are mirrored
        here (also on the dedicated docks sensor) so the bundled card
        can paint the full station view from a single fingerprint entity
        — no sibling-sensor lookup through the entity registry.

        E-bike battery stats are only present when the options flow has
        ``track_e_bike_range`` enabled AND upstream reported
        ``current_fuel_percent`` for at least one e-bike at this station
        in the last ~20 minutes. Keys are omitted otherwise rather than
        published as ``None`` — templates can check with
        ``if 'e_bike_avg_battery_pct' in states.xxx.attributes``.
        """
        data = self.coordinator.data or {}
        attrs: dict[str, Any] = {
            "station_id": self.coordinator.station_id,
            "system_id": self.coordinator.system_id,
            "system_label": _SYSTEM_LABELS.get(self.coordinator.system_id, ""),
            # Clean station name (= entry title set by the config flow)
            # so the card can render the device label without resorting
            # to a regex strip of the localised entity-name suffix HA
            # appends from `_attr_has_entity_name=True + translation_key`.
            # Adding a new locale (it_IT, fr_FR, …) would otherwise leave
            # the suffix unstripped on the card; the entry title is
            # locale-agnostic.
            "station_display_name": self._entry.title,
            "capacity": data.get("capacity"),
            "num_docks_available": data.get("num_docks_available"),
            "is_virtual_station": data.get("is_virtual_station"),
            "latitude": data.get("lat"),
            "longitude": data.get("lon"),
            "is_installed": data.get("is_installed"),
            "is_renting": data.get("is_renting"),
            "is_returning": data.get("is_returning"),
            "last_reported": _epoch_to_iso(data.get("last_reported")),
            "vehicle_types_available": data.get("vehicle_types_available"),
            "rental_uri": (data.get("rental_uris") or {}).get("web"),
        }
        # Battery stats are merged under `_e_bike_*` prefixes by the
        # coordinator; re-expose them as friendly attribute names. Only
        # surface keys whose source values actually exist — keeps the
        # attrs payload clean for templates that do `if 'x' in attrs`.
        if "_e_bike_range_samples" in data:
            attrs["e_bike_avg_battery_pct"] = data.get("_e_bike_avg_battery_pct")
            attrs["e_bike_min_battery_pct"] = data.get("_e_bike_min_battery_pct")
            attrs["e_bike_max_battery_pct"] = data.get("_e_bike_max_battery_pct")
            attrs["e_bike_range_samples"] = data.get("_e_bike_range_samples")
            if "_e_bike_battery_list" in data:
                attrs["e_bike_battery_list"] = data["_e_bike_battery_list"]
        # Reserved bikes: physically at the station but held by another
        # user. Upstream excludes them from `num_bikes_available`, so
        # the card renders them as extra locked slots.
        if "_bikes_reserved" in data:
            attrs["bikes_reserved"] = data["_bikes_reserved"]
            attrs["bikes_reserved_types"] = data["_bikes_reserved_types"]
        # Disabled bikes: physically at the station but out of service.
        # Also excluded from `num_bikes_available`, rendered as wrench
        # slots.
        if "_bikes_disabled" in data:
            attrs["bikes_disabled"] = data["_bikes_disabled"]
            attrs["bikes_disabled_types"] = data["_bikes_disabled_types"]
        # `vehicle_type_names` is carried whenever tracking is on, so
        # the card can build tooltips even before the first battery
        # sample lands.
        if "_vehicle_type_names" in data:
            attrs["vehicle_type_names"] = data["_vehicle_type_names"]
        # E-bike vehicle-type ids, so the card doesn't have to resolve
        # propulsion types itself. Absent while the vehicle types aren't
        # loaded, and in systems without e-bikes.
        if "_ebike_type_ids" in data:
            attrs["e_bike_vehicle_type_ids"] = data["_ebike_type_ids"]
        return attrs


class _DocksAvailableSensor(_BaseStationSensor):
    """Empty docks at the station.

    GBFS sets ``num_docks_available`` to 0 at virtual stations. Some
    Austrian systems (nextbike Niederösterreich in particular) also
    omit the ``capacity`` field for most stations *and* report a
    permanent ``num_docks_available: 0`` — which would read as "station
    is full" when it actually means "upstream doesn't track docks
    here". We treat a missing capacity as "docks unknown" so the sensor
    renders as ``unknown`` instead of lying with 0.

    Use ``is_virtual_station`` from the bikes sensor if you need to
    distinguish "geofence with no physical docks" from "station is
    full".
    """

    _translation_key = "docks_available"
    _unique_key = "docks"
    _attr_native_unit_of_measurement = "docks"

    @property
    def native_value(self) -> int | None:
        """Return the dock count, or None when upstream doesn't publish it."""
        data = self.coordinator.data or {}
        # Upstream signal: stations that carry real dock metadata always
        # include ``capacity``. Systems that omit capacity also report
        # 0 for num_docks_available regardless of the true state — so
        # we return None ("unknown") rather than a misleading zero.
        if "capacity" not in data:
            return None
        value = data.get("num_docks_available")
        # `bool` is a subclass of `int`, so a stray GBFS boolean would
        # otherwise coerce to 0/1 — reject it explicitly.
        if isinstance(value, bool) or not isinstance(value, int):
            return None
        return int(value)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Virtual-station flag + capacity if known."""
        data = self.coordinator.data or {}
        return {
            "is_virtual_station": data.get("is_virtual_station"),
            "capacity": data.get("capacity"),
        }


class _EbikesAvailableSensor(_BaseStationSensor):
    """E-bikes available at the station.

    Counts by resolving each ``vehicle_types_available`` entry against the
    shared client's e-bike type id set, which was populated from
    ``vehicle_types.json`` on first fetch. Returns 0 when the system has
    no e-bikes or when vehicle_types hasn't loaded yet.
    """

    _translation_key = "ebikes_available"
    _unique_key = "ebikes"

    @property
    def native_value(self) -> int:
        """Sum counts for vehicle types flagged as e-bike in this system."""
        data = self.coordinator.data or {}
        breakdown = data.get("vehicle_types_available") or []
        total = 0
        client = self.coordinator.client
        for row in breakdown:
            if not isinstance(row, dict):
                continue
            tid = str(row.get("vehicle_type_id") or "")
            count = row.get("count")
            if tid and isinstance(count, int) and client.is_ebike_type(tid):
                total += count
        return total

    # No extra_state_attributes — `_attr_attribution` from the base
    # carries the attribution string; richer per-station detail lives
    # on the bikes sensor so dashboards can pull the full fingerprint
    # from a single entity.
