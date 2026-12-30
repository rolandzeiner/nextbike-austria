import "./card";
import { DOMAIN } from "./const";
import type { HomeAssistant, WindowWithCustomCards } from "./types";
import { stationSensor } from "./utils";

// Card class registers itself via @customElement. Just import for side effect.

const win = window as unknown as WindowWithCustomCards;
win.customCards ??= [];
win.customCards.push({
  type: "nextbike-austria-card",
  name: "Nextbike Austria Card",
  description:
    "Station dashboard for nextbike-operated bike-sharing in Austria — bikes, docks, e-bikes, rental deep-link.",
  preview: true,
  documentationURL: "https://github.com/rolandzeiner/nextbike-austria",
  // HA 2026.6 entity-first card picker: suggest this card for any of a
  // station's three sensors, set up with the one it draws. Additive key
  // older HA ignores.
  getEntitySuggestion: (hass: HomeAssistant, entityId: string) => {
    if (!entityId.startsWith("sensor.")) return null;
    if (hass?.entities?.[entityId]?.platform !== DOMAIN) return null;
    return {
      config: {
        type: "custom:nextbike-austria-card",
        entities: [{ entity: stationSensor(hass, entityId) }],
      },
    };
  },
});
