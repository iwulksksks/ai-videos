// Echo's voice picker: one place that decides which engine reads each line.
// Kokoro (lively, the default) when it is installed, otherwise the older Piper voice.
import { config } from "../config";
import { getSettings } from "../settings";
import { kokoroInstalled, kokoroSpeak } from "./kokoro";
import { speak as piperSpeak, voiceStatus as piperStatus } from "./piper";

import { DEFAULT_VOICE, VOICE_IDS } from "./voice-list";
export { DEFAULT_VOICE, VOICES, VOICE_IDS, type VoiceOption } from "./voice-list";

// Townsfolk speak in other Kokoro voices, never the narrator's.
const CHARACTER_POOL = ["af_bella", "am_michael", "bm_george", "af_heart", "am_fenrir", "bf_emma", "am_adam", "af_nicole", "bm_lewis", "af_sarah"];

function chosenVoice(): string {
  try {
    const v = getSettings().voice;
    return VOICE_IDS.includes(v) ? v : DEFAULT_VOICE;
  } catch {
    return DEFAULT_VOICE;
  }
}

/** Which engine will really be used right now ("kokoro" or "piper"), given what is installed. */
export function activeEngine(voice = chosenVoice()): "kokoro" | "piper" | null {
  if (voice !== "piper" && kokoroInstalled()) return "kokoro";
  const p = piperStatus();
  if (p.piper && p.narrator) return "piper";
  return kokoroInstalled() ? "kokoro" : null;
}

export type VoiceStatus = {
  enabled: boolean;
  piper: boolean;
  narrator: boolean;
  characters: boolean;
  kokoro: boolean;
  voice: string;
  engine: "kokoro" | "piper" | null;
};

export function voiceStatus(): VoiceStatus {
  const p = piperStatus();
  const voice = chosenVoice();
  return { ...p, kokoro: kokoroInstalled(), voice, engine: activeEngine(voice) };
}

export function voiceReady(): boolean {
  return config.voiceOn && activeEngine() !== null;
}

/**
 * Speak `text` into `outFile`. `lengthScale` below 1 means faster (Piper's way of saying it).
 * `voice` overrides the Sound Booth choice (used for the preview button).
 */
export async function speak(
  text: string,
  outFile: string,
  who: "narrator" | { character: number },
  opts: { lengthScale?: number; voice?: string } = {},
): Promise<void> {
  const picked = opts.voice ?? chosenVoice();
  // "Mix it up" without a story to pick from (like a preview) reads with the default voice.
  const voice = picked === "mix" ? DEFAULT_VOICE : picked;
  const engine = activeEngine(voice);
  if (engine === "kokoro") {
    const narrator = voice === "piper" ? DEFAULT_VOICE : voice;
    let k = narrator;
    if (who !== "narrator") {
      const pool = CHARACTER_POOL.filter((v) => v !== narrator);
      k = pool[who.character % pool.length];
    }
    const speed = Math.max(0.6, Math.min(1.6, 1 / (opts.lengthScale ?? 1)));
    return kokoroSpeak(text, outFile, k, speed);
  }
  if (engine === "piper") return piperSpeak(text, outFile, who, { lengthScale: opts.lengthScale });
  throw new Error("No voices are installed yet (run: npm run setup:voice)");
}
