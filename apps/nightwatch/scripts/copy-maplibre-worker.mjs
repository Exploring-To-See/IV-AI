// Serve MapLibre's self-contained worker from /maplibre/ (the bundler can't resolve it inside node_modules).
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("public/maplibre", { recursive: true });
copyFileSync("node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs", "public/maplibre/maplibre-gl-worker.mjs");
copyFileSync("node_modules/maplibre-gl/LICENSE.txt", "public/maplibre/LICENSE.txt");
