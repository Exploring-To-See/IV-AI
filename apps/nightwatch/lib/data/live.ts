/**
 * Live listings from `data/live/events.json` (real nights, each with its source link).
 * Cities with live rows show only live rows; other cities keep the sample data.
 */
import file from "@/data/live/events.json";
import { readLive, type LiveFile } from "../live";
import { PALETTES } from "./catalog";

const live = readLive(file as LiveFile, PALETTES);

export const LIVE_EVENTS = live.events;
export const LIVE_CITIES = new Set(live.cities);
