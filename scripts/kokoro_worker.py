# Reelhouse voice worker: keeps the Kokoro voice model loaded and reads lines to WAV files.
# The app starts this with the private Python in .venv. One JSON request per line on stdin:
#   {"id": 1, "text": "...", "voice": "am_puck", "speed": 1.1, "out": "C:/.../beat-01.wav"}
# and it answers one JSON line per request on stdout: {"id": 1, "ok": true} or {"id": 1, "ok": false, "error": "..."}.
import json
import os
import sys
import wave

import numpy as np
from kokoro_onnx import Kokoro

sys.stdin.reconfigure(encoding="utf-8")
sys.stdout.reconfigure(encoding="utf-8")
model_dir = sys.argv[1]
kokoro = Kokoro(os.path.join(model_dir, "kokoro-v1.0.onnx"), os.path.join(model_dir, "voices-v1.0.bin"))
print(json.dumps({"ready": True}), flush=True)

for raw in sys.stdin:
    raw = raw.strip()
    if not raw:
        continue
    req = {}
    try:
        req = json.loads(raw)
        voice = req["voice"]
        lang = "en-gb" if voice.startswith("b") else "en-us"
        samples, rate = kokoro.create(req["text"], voice=voice, speed=float(req.get("speed", 1.0)), lang=lang)
        pcm = (np.clip(samples, -1.0, 1.0) * 32767).astype("<i2").tobytes()
        tmp = req["out"] + ".part"
        with wave.open(tmp, "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(rate)
            w.writeframes(pcm)
        os.replace(tmp, req["out"])
        print(json.dumps({"id": req.get("id"), "ok": True}), flush=True)
    except Exception as e:  # report and keep going
        print(json.dumps({"id": req.get("id"), "ok": False, "error": str(e)[:400]}), flush=True)
