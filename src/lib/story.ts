// The shapes every agent agrees on. Shared by the web app, the writers and the video renderer,
// so this file must stay free of Node-only imports.
import { z } from "zod";

export const SETTINGS = [
  "forest",
  "city",
  "bedroom",
  "space",
  "beach",
  "castle",
  "cafe",
  "classroom",
  "palace",
  "arena",
  "workshop",
  "harbor",
  "canyon",
  "prison",
  "mine",
  "market",
  "lab",
  "town", // Brickbury main street (Town Gossip)
  "plaza", // Brickbury town square (Town Gossip)
] as const;
export const TIMES = ["day", "sunset", "night"] as const;
export const COLORS = ["yellow", "pink", "blue", "green", "orange", "purple", "red", "teal"] as const;
export const ACCESSORIES = ["none", "hat", "bow", "glasses", "crown", "scarf"] as const;
export const EXPRESSIONS = ["happy", "sad", "surprised", "angry", "thinking", "excited", "scared"] as const;
export const ACTIONS = ["idle", "enter", "jump", "shake", "walk"] as const;
export const CAMERAS = ["push", "pan-left", "pan-right", "still", "close", "insert"] as const;
// Objects drawn in code that "insert" close-ups can zoom into (Twist Tale explanations).
export const PROPS = ["none", "gear", "lever", "bell", "jar", "rail", "pendulum", "wheel", "rope"] as const;
export const SFX = ["none", "rumble", "snap", "crash", "whoosh", "ding"] as const;
export const MUSIC_MOODS = ["playful", "tender", "mystery", "adventure", "dreamy", "epic", "curious"] as const;
// Town Gossip's newspaper cards: a "Brickbury Bugle" headline opens the episode and a
// "correction" closes it with the twist.
// What If opens on a "question" card instead.
// Country Story: a "passport" stamp opens the trip, a "fact" postcard shows the real fact,
// and a "postcard" home closes it.
export const CARDS = ["none", "headline", "correction", "question", "passport", "fact", "postcard"] as const;
export const STYLES = ["twist", "hook", "cozy", "gossip", "whatif", "pov", "country"] as const;
// "long": about 2.5 minutes for YouTube, with the best moments cut into TikTok clips.
export const LENGTHS = ["short", "long"] as const;
export const LOOKS = ["2.5d", "flat"] as const;
export const ENGINES = ["auto", "ollama", "claude", "demo"] as const;

export type Setting = (typeof SETTINGS)[number];
export type TimeOfDay = (typeof TIMES)[number];
export type CharColor = (typeof COLORS)[number];
export type Accessory = (typeof ACCESSORIES)[number];
export type Expression = (typeof EXPRESSIONS)[number];
export type Action = (typeof ACTIONS)[number];
export type Camera = (typeof CAMERAS)[number];
export type MusicMood = (typeof MUSIC_MOODS)[number];
export type StoryStyle = (typeof STYLES)[number];
export type VideoLength = (typeof LENGTHS)[number];
export type Look = (typeof LOOKS)[number];
export type Engine = (typeof ENGINES)[number];
export type Prop = (typeof PROPS)[number];
export type Sfx = (typeof SFX)[number];
export type Card = (typeof CARDS)[number];

// ---------- What the AI writers return ----------

export const ThemeSchema = z.object({
  theme: z.string().min(3).max(120),
  why: z.string().min(3).max(240),
});
export const ThemesSchema = z.object({ themes: z.array(ThemeSchema).min(1).max(6) });
export type Theme = z.infer<typeof ThemeSchema>;

// Niche Scout: what is working on story channels like ours (inspiration, never copied).
export const ScoutInsightsSchema = z.object({
  topics: z.array(ThemeSchema).min(1).max(6),
  hooks: z.array(z.object({ pattern: z.string().min(3).max(160), why: z.string().max(240) })).min(1).max(6),
});
export type ScoutInsights = z.infer<typeof ScoutInsightsSchema>;

export const PitchSchema = z.object({
  title: z.string().min(2).max(80),
  logline: z.string().min(8).max(240),
  genre: z.string().min(2).max(40),
  twist: z.string().min(4).max(240),
  // Twist Tale only: the real, checkable trick or fact that explains the ending.
  mechanism: z.string().max(300).nullable().optional(),
  era: z.string().max(80).nullable().optional(),
  skeptic: z.string().max(120).nullable().optional(),
  // The story flow this pitch is told in (see flows.ts). Set by the studio, not the writer.
  flow: z.string().max(40).nullable().optional(),
});
export const PitchesSchema = z.object({ pitches: z.array(PitchSchema).min(1).max(5) });
export type Pitch = z.infer<typeof PitchSchema>;

export const CharacterSchema = z.object({
  name: z.string().min(1).max(24),
  color: z.enum(COLORS),
  accessory: z.enum(ACCESSORIES),
});
export type Character = z.infer<typeof CharacterSchema>;

export const CastSchema = z.object({
  who: z.number().int().min(0).max(4),
  mood: z.enum(EXPRESSIONS),
  action: z.enum(ACTIONS),
});
export type CastMember = z.infer<typeof CastSchema>;

export const BeatSchema = z.object({
  setting: z.enum(SETTINGS),
  time: z.enum(TIMES),
  narration: z.string().min(1).max(260),
  cast: z.array(CastSchema).max(3),
  speaker: z.number().int().min(0).max(4).nullable().optional(),
  line: z.string().max(140).nullable().optional(),
  prop: z.enum(PROPS).nullable().optional(), // object to show in close-up
  sfx: z.enum(SFX).nullable().optional(), // sound effect at the start of the beat
  card: z.enum(CARDS).nullable().optional(), // Town Gossip / What If: show this beat as a card
  value: z.number().nullable().optional(), // What If: where the on-screen counter is during this beat
  place: z.string().max(40).nullable().optional(), // Country Story: the town or spot on the luggage tag, kept until it changes
});
export type Beat = z.infer<typeof BeatSchema>;

// Long videos: the stretches of the story that work as stand-alone TikTok clips.
// start and end are beat numbers counted from 1, both included.
export const HighlightSchema = z.object({
  start: z.number().int().min(1),
  end: z.number().int().min(1),
  hook: z.string().min(3).max(160), // a new first line so the clip makes sense on its own
});
export type Highlight = z.infer<typeof HighlightSchema>;

export const StorySchema = z.object({
  title: z.string().min(2).max(80),
  logline: z.string().min(4).max(240),
  characters: z.array(CharacterSchema).min(1).max(5),
  mechanism: z.string().max(300).nullable().optional(),
  // What If: the counter that ticks through the video, like { label: "DEPTH", unit: "m" }
  counter: z.object({ label: z.string().min(1).max(28), unit: z.string().max(12) }).nullable().optional(),
  // Country Story: the real country the story happens in, like "Iceland"
  country: z.string().max(40).nullable().optional(),
  // The story flow it was told in (see flows.ts). Set by the studio, not the writer.
  flow: z.string().max(40).nullable().optional(),
  beats: z.array(BeatSchema).min(3).max(60),
  highlights: z.array(HighlightSchema).max(4).nullable().optional(),
  caption: z.string().min(4).max(400),
  hashtags: z.array(z.string().min(1).max(40)).max(12),
});
export type Story = z.infer<typeof StorySchema>;

export const QaEditSchema = z.object({
  verdict: z.enum(["approved", "fixed", "rejected"]),
  issues: z.array(z.string()).max(12),
  story: StorySchema.nullable(),
});
export type QaEdit = z.infer<typeof QaEditSchema>;

// ---------- What the renderer needs ----------

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export type CaptionChunk = {
  text: string;
  highlight: string | null; // the one yellow word, if it is in this chunk
  from: number; // frame, relative to the beat
  to: number;
};

export type StagedCast = CastMember & {
  x: number; // 0..1 across the screen
  scale: number;
  facing: 1 | -1;
};

export type StagedBeat = Omit<Beat, "cast"> & {
  durationInFrames: number;
  camera: Camera;
  cast: StagedCast[];
  narrationAudio: string | null; // URL
  lineAudio: string | null; // URL
  narrationFrames: number; // how long the narrator speaks
  lineStartFrame: number; // when the character's line starts
  lineFrames: number;
  captions: CaptionChunk[];
  seed: number;
  counterFrom?: number | null; // What If: the counter ticks from this value...
  counterTo?: number | null; // ...to this one during the beat
};

export type VideoProps = {
  title: string;
  style: StoryStyle;
  look: Look;
  characters: Character[];
  beats: StagedBeat[];
  musicSrc: string | null;
  sfxSrc: string | null; // sound effects track (not ducked)
  musicLoop: boolean; // true for your own MP3s, which may be shorter than the video
  musicMood: MusicMood;
  counter?: { label: string; unit: string } | null; // What If
  country?: string | null; // Country Story
  flow?: string | null; // the story flow it was told in
  atmosphere?: { weather: string; grade: string; captions?: string; sets?: number } | null; // this video's weather, color grade, caption look and set variant
  introFrames: number; // title card (cozy) or 0
  outroFrames: number; // "The End" / "Part 2?" card
  endText?: string | null; // TikTok clips: the end card says this instead (e.g. "Full story on YouTube")
};

export function totalFrames(p: Pick<VideoProps, "beats" | "introFrames" | "outroFrames">): number {
  return p.introFrames + p.beats.reduce((s, b) => s + b.durationInFrames, 0) + p.outroFrames;
}

// ---------- Style rules (used by writers, QA and the demo) ----------

export const STYLE_RULES = {
  twist: {
    minBeats: 18,
    maxBeats: 24,
    minWords: 3,
    maxWords: 20,
    maxLineWords: 10,
    seconds: "55 to 65",
  },
  hook: {
    minBeats: 12,
    maxBeats: 18,
    minWords: 4,
    maxWords: 12,
    maxLineWords: 8,
    seconds: "60 to 90",
  },
  gossip: {
    minBeats: 16,
    maxBeats: 26,
    minWords: 2,
    maxWords: 14,
    maxLineWords: 6,
    seconds: "50 to 70",
  },
  whatif: {
    minBeats: 12,
    maxBeats: 24,
    minWords: 3,
    maxWords: 18,
    maxLineWords: 6,
    seconds: "45 to 70",
  },
  // POV Story: first-person rule-world mystery, "the real reason" behind a strange rule.
  pov: {
    minBeats: 18,
    maxBeats: 26,
    minWords: 3,
    maxWords: 16,
    maxLineWords: 8,
    seconds: "55 to 70",
  },
  // Country Story: Pip's trip, a mix-up, and the real fact about the country behind it.
  country: {
    minBeats: 18,
    maxBeats: 26,
    minWords: 3,
    maxWords: 16,
    maxLineWords: 8,
    seconds: "55 to 70",
  },
  cozy: {
    minBeats: 5,
    maxBeats: 8,
    minWords: 4,
    maxWords: 30,
    maxLineWords: 14,
    seconds: "30 to 45",
  },
} as const;

export type StyleRules = { minBeats: number; maxBeats: number; minWords: number; maxWords: number; maxLineWords: number; seconds: string };

/** The rules for a style at a length. Long videos keep the same sentence sizes but have about 2.3 times the beats. */
export function rulesFor(style: StoryStyle, length: VideoLength = "short"): StyleRules {
  const r = STYLE_RULES[style];
  if (length === "short") return r;
  return {
    ...r,
    minBeats: Math.round(r.minBeats * 2.2),
    maxBeats: Math.min(58, Math.round(r.maxBeats * 2.3)),
    seconds: "140 to 165",
  };
}

/** Styles drawn in the paper-cutout Brickbury look. */
export function isPaper(style: StoryStyle): boolean {
  return style === "gossip" || style === "whatif" || style === "pov" || style === "country";
}
