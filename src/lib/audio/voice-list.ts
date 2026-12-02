// The narrator voices (safe to import in the browser: no Node code here).
export type VoiceOption = { id: string; label: string };

/** Narrator voices you can pick in the Sound Booth. The first four are the ones Louie liked. */
export const VOICES: VoiceOption[] = [
  { id: "am_adam", label: "Adam, casual guy (default)" },
  { id: "am_fenrir", label: "Fenrir, deeper guy" },
  { id: "am_michael", label: "Michael, warm guy" },
  { id: "bm_george", label: "George, British guy" },
  { id: "am_puck", label: "Puck, upbeat guy" },
  { id: "bm_fable", label: "Fable, British storyteller" },
  { id: "af_heart", label: "Heart, bright woman" },
  { id: "af_bella", label: "Bella, lively woman" },
  { id: "bf_emma", label: "Emma, British woman" },
  { id: "piper", label: "Old voice (Piper Lessac)" },
  { id: "mix", label: "Mix it up: Adam, Fenrir, Michael or George, a different one each video" },
];
export const VOICE_IDS = VOICES.map((v) => v.id);
export const DEFAULT_VOICE = "am_adam";
