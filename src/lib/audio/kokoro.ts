// Kokoro voices: free, local, and far livelier than Piper. A small Python worker keeps the model
// loaded so each line takes a moment instead of reloading 300 MB every time.
import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { config } from "../config";

export const KOKORO_DIR = () => path.join(config.voicesDir, "kokoro");
const IDLE_MS = 3 * 60 * 1000;

function venvPython(): string | null {
  const isWin = process.platform === "win32";
  const p = path.join(config.root, ".venv", isWin ? "Scripts" : "bin", isWin ? "python.exe" : "python");
  return fs.existsSync(p) ? p : null;
}

/** True when the Kokoro model files and the Python package are in place. */
export function kokoroInstalled(): boolean {
  const dir = KOKORO_DIR();
  if (!fs.existsSync(path.join(dir, "kokoro-v1.0.onnx")) || !fs.existsSync(path.join(dir, "voices-v1.0.bin"))) return false;
  if (!venvPython()) return false;
  // setup-voice writes this marker once `pip install kokoro-onnx` worked.
  return fs.existsSync(path.join(dir, "installed.ok"));
}

type Pending = { resolve: () => void; reject: (e: Error) => void };

let worker: {
  child: ChildProcessWithoutNullStreams;
  ready: Promise<void>;
  pending: Map<number, Pending>;
} | null = null;
let nextId = 1;
let idleTimer: NodeJS.Timeout | null = null;

function stopWorker() {
  if (!worker) return;
  try {
    worker.child.stdin.end();
    worker.child.kill();
  } catch {
    /* already gone */
  }
  worker = null;
}

function startWorker() {
  const py = venvPython();
  if (!py) throw new Error("The voice engine is not installed (run: npm run setup:voice)");
  const script = path.join(config.root, "scripts", "kokoro_worker.py");
  const child = spawn(py, ["-I", script, KOKORO_DIR()], {
    stdio: ["pipe", "pipe", "pipe"],
    env: { ...process.env, PYTHONIOENCODING: "utf-8" },
    windowsHide: true,
  });
  const pending = new Map<number, Pending>();
  let err = "";
  let buf = "";
  let markReady: () => void = () => {};
  let failReady: (e: Error) => void = () => {};
  const ready = new Promise<void>((res, rej) => {
    markReady = res;
    failReady = rej;
  });
  child.stderr.on("data", (d) => (err = (err + d.toString()).slice(-2000)));
  child.stdout.on("data", (d) => {
    buf += d.toString();
    let nl: number;
    while ((nl = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line.startsWith("{")) continue;
      try {
        const msg = JSON.parse(line) as { ready?: boolean; id?: number; ok?: boolean; error?: string };
        if (msg.ready) markReady();
        else if (msg.id != null && pending.has(msg.id)) {
          const p = pending.get(msg.id)!;
          pending.delete(msg.id);
          if (msg.ok) p.resolve();
          else p.reject(new Error(`Kokoro could not read a line: ${msg.error ?? "unknown error"}`));
        }
      } catch {
        /* not ours */
      }
    }
  });
  const onGone = (why: string) => {
    const e = new Error(`The Kokoro voice engine stopped (${why}): ${err.slice(-400)}`);
    failReady(e);
    for (const p of pending.values()) p.reject(e);
    pending.clear();
    if (worker?.child === child) worker = null;
  };
  child.on("error", (e) => onGone(e.message));
  child.on("close", (code) => onGone(`code ${code}`));
  worker = { child, ready, pending };
}

function touchIdle() {
  if (idleTimer) clearTimeout(idleTimer);
  idleTimer = setTimeout(stopWorker, IDLE_MS);
  idleTimer.unref?.();
}

/** Read `text` aloud with Kokoro voice `voice` into the WAV file `outFile`. */
export async function kokoroSpeak(text: string, outFile: string, voice: string, speed: number): Promise<void> {
  if (!worker) startWorker();
  const w = worker!;
  touchIdle();
  await w.ready;
  const id = nextId++;
  const done = new Promise<void>((resolve, reject) => w.pending.set(id, { resolve, reject }));
  const clean = text.replace(/\s+/g, " ").trim() || "...";
  w.child.stdin.write(JSON.stringify({ id, text: clean, voice, speed, out: path.resolve(outFile) }) + "\n");
  await done;
  touchIdle();
  if (!fs.existsSync(outFile)) throw new Error("Kokoro finished but no sound file was written.");
}
