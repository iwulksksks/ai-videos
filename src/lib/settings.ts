// App settings chosen in the Producer's Office, stored in SQLite.
import { getDb } from "./db";
import { config } from "./config";
import type { Engine, Look, StoryStyle, VideoLength } from "./story";

export type Settings = {
  autopilot: boolean;
  brief: string;
  storiesPerDay: number;
  style: StoryStyle;
  look: Look;
  length: VideoLength;
  engine: Engine;
  /** Narrator voice: a Kokoro voice id, or "piper" for the old voice. */
  voice: string;
};

const DEFAULTS: Settings = {
  autopilot: false,
  brief: "Surprising true facts about science, the world and everyday life, told as fun stories.",
  storiesPerDay: 1,
  style: "whatif",
  look: "2.5d",
  length: "long",
  engine: "auto",
  voice: "am_adam",
};

export function getSettings(): Settings {
  const rows = getDb().prepare("SELECT key, value FROM settings").all() as { key: string; value: string }[];
  const stored: Partial<Settings> = {};
  for (const r of rows) {
    try {
      (stored as Record<string, unknown>)[r.key] = JSON.parse(r.value);
    } catch {
      /* ignore bad rows */
    }
  }
  const s = { ...DEFAULTS, ...stored };
  // Twist Tale was taken out of the style picker (Dec 2026); studios that had it make What If videos.
  if (s.style === "twist") s.style = "whatif";
  if (config.forcedStyle) s.style = config.forcedStyle;
  if (config.forcedEngine) s.engine = config.forcedEngine;
  s.storiesPerDay = Math.max(1, Math.min(24, Math.round(s.storiesPerDay)));
  return s;
}

export function saveSettings(patch: Partial<Settings>): Settings {
  const d = getDb();
  const stmt = d.prepare(
    "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
  );
  const allowed: (keyof Settings)[] = ["autopilot", "brief", "storiesPerDay", "style", "look", "length", "engine", "voice"];
  for (const k of allowed) {
    if (patch[k] !== undefined) stmt.run(k, JSON.stringify(patch[k]));
  }
  return getSettings();
}

export function getMeta(key: string): string | null {
  const row = getDb().prepare("SELECT value FROM settings WHERE key = ?").get(`meta:${key}`) as
    | { value: string }
    | undefined;
  return row ? row.value : null;
}

export function setMeta(key: string, value: string) {
  getDb()
    .prepare(
      "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    )
    .run(`meta:${key}`, value);
}
