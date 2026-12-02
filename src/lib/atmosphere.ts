// Each video gets its own weather and color grade, so two videos on the same sets still look
// different. Picked from the story itself (its title, flow, settings and times), so a re-render
// of the same story looks the same. Kept free of Node-only imports: the renderer uses it too.
import type { Setting, Story } from "./story";

export const WEATHERS = ["clear", "rain", "snow", "leaves", "petals", "fireflies", "breeze"] as const;
export const GRADES = ["none", "warm", "cool", "pastel", "vivid", "dusk", "sepia"] as const;
export type Weather = (typeof WEATHERS)[number];
export type Grade = (typeof GRADES)[number];
export const CAPTION_LOOKS = ["torn", "ticket", "sticky", "pill", "poster"] as const;
export type CaptionLook = (typeof CAPTION_LOOKS)[number];
/** weather and grade: the day's mood. captions: how the words look. sets: reshuffles the backgrounds. */
export type Atmosphere = { weather: Weather; grade: Grade; captions?: CaptionLook; sets?: number };

/** Sets with a roof (or no air): no weather falls there. */
export const INDOOR: readonly Setting[] = ["bedroom", "cafe", "classroom", "lab", "mine", "prison", "workshop", "space"];
const HOT: readonly Setting[] = ["beach", "canyon"];

function hash(text: string): number {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

export function pickAtmosphere(story: Pick<Story, "title" | "flow" | "beats" | "mechanism" | "country">, style?: string): Atmosphere {
  const text = `${story.title} ${story.mechanism ?? ""} ${story.beats.map((b) => b.narration).join(" ")}`.toLowerCase();
  const settings = new Set(story.beats.map((b) => b.setting));
  const outdoor = story.beats.filter((b) => !INDOOR.includes(b.setting)).length;
  const nights = story.beats.filter((b) => b.time === "night").length;
  const hot = [...settings].some((s) => HOT.includes(s)) || /\b(desert|heatwave|tropic\w*|sahara|sweat\w*|summer)\b/.test(text);
  const cold = /\b(snow\w*|ice|icy|cold|freez\w*|winter|arctic|antarctic|glacier\w*|frost\w*)\b/.test(text);
  const wet = /\b(rain\w*|storm\w*|flood\w*|wet|umbrella|monsoon|puddle)\b/.test(text);

  // Weather that fits the story; nothing that contradicts it (no snow in a desert story).
  let weathers: Weather[] = ["clear", "breeze", "leaves", "petals"];
  if (!hot) weathers.push("rain");
  if (nights >= 3) weathers.push("fireflies");
  if (cold && !hot) weathers = ["snow", "snow", "clear", "breeze"];
  else if (wet && !hot) weathers = ["rain", "rain", "breeze", "clear"];
  if (outdoor < 3) weathers = ["clear"];

  const grades: Grade[] = hot ? ["warm", "vivid", "sepia", "none"] : cold ? ["cool", "pastel", "none"] : ["none", "warm", "cool", "pastel", "vivid", "dusk", "sepia"];
  const h = hash(`${story.title}|${story.flow ?? ""}`);
  // Each style keeps its home caption look as one of the options, so it still feels like itself.
  const home: CaptionLook = style === "country" ? "ticket" : "torn";
  const looks: CaptionLook[] = [home, home, "sticky", "pill", "poster"];
  return {
    weather: weathers[h % weathers.length],
    grade: grades[(h >>> 8) % grades.length],
    captions: looks[(h >>> 16) % looks.length],
    sets: 1 + ((h >>> 4) % 400),
  };
}
