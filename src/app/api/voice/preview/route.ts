// Sound Booth "Listen" button: a short sample of a narrator voice (made once, then kept).
import fs from "node:fs";
import path from "node:path";
import { config } from "@/lib/config";
import { activeEngine, speak, VOICE_IDS } from "@/lib/audio/voice";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SAMPLE =
  "What if you dug a hole straight down, all the way through the Earth? Most people think you'd pop out in China. You wouldn't. And the real reason is way stranger than you think.";

export async function GET(req: Request) {
  const voice = new URL(req.url).searchParams.get("voice") ?? "";
  if (!VOICE_IDS.includes(voice)) return new Response("Unknown voice", { status: 400 });
  const engine = activeEngine(voice);
  if (!engine) return new Response("Voices are not installed yet (run: npm run setup:voice)", { status: 503 });
  const dir = path.join(config.dataDir, "voice-previews");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${voice}-${engine}.wav`);
  if (!fs.existsSync(file)) {
    try {
      await speak(SAMPLE, file, "narrator", { lengthScale: 0.9, voice });
    } catch (e) {
      return new Response(e instanceof Error ? e.message : String(e), { status: 500 });
    }
  }
  return new Response(fs.readFileSync(file), { headers: { "Content-Type": "audio/wav", "Cache-Control": "no-store" } });
}
