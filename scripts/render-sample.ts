// npm run render:sample [twist|hook|cozy|gossip|whatif|pov|country] [2.5d|flat] [long]
// "long" also cuts the TikTok clips into the clips folder.
// npm run render:sample -- --story my-story.json renders a story saved as {"style": "...", "story": {...}}.
// Renders a demo story end to end without the web app, to prove the video pipeline works.
import fs from "node:fs";
import path from "node:path";

try {
  process.loadEnvFile?.(".env.local");
} catch {
  /* no .env.local, that's fine */
}

async function main() {
  const { demoPitches, demoStory } = await import("../src/lib/writers/demo");
  const { ruleCheck } = await import("../src/lib/agents/qa");
  const { recordVoices, pickMood, makeMusic, makeSfx } = await import("../src/lib/agents/sound");
  const { stageStory } = await import("../src/lib/agents/art");
  const { renderVideo } = await import("../src/lib/agents/edit");
  const { shipStory, outputFolder } = await import("../src/lib/agents/ship");
  const { config } = await import("../src/lib/config");
  const { FPS } = await import("../src/lib/story");
  const { renderClips } = await import("../src/lib/agents/clips");

  const { STYLES } = await import("../src/lib/story");
  type Style = (typeof STYLES)[number];
  const storyAt = process.argv.indexOf("--story");
  const file = storyAt > 0 ? JSON.parse(fs.readFileSync(process.argv[storyAt + 1], "utf8")) : null;
  const arg = file ? file.style : process.argv[2];
  const style: Style = (STYLES as readonly string[]).includes(arg) && arg !== "twist" ? (arg as Style) : "twist";
  const length = process.argv.includes("long") ? "long" : "short";
  const look = process.argv.includes("flat") ? "flat" : "2.5d";
  let story;
  if (file) {
    story = file.story;
    console.log(`Script Room: using "${story.title}" (${style}, ${look})`);
  } else {
    const pitch = demoPitches(style, [])[0];
    console.log(`Script Room: writing "${pitch.title}" (${style}, ${look})`);
    story = demoStory(pitch, style, length);
  }
  const checked = ruleCheck(story, style, length);
  if (checked.fatal.length) throw new Error(`QA rejected the demo story: ${checked.fatal.join("; ")}`);
  console.log(`QA Lab: ${checked.issues.length ? checked.issues.join("; ") : "approved"}`);

  const jobDir = path.join(config.dataDir, "jobs", `sample-${style}-${look}`);
  fs.rmSync(jobDir, { recursive: true, force: true });
  fs.mkdirSync(jobDir, { recursive: true });

  const voices = await recordVoices(checked.story, jobDir, (d, t) => process.stdout.write(`\rSound Booth: recording ${d}/${t}`), style);
  console.log(voices.voiced ? "\nSound Booth: voices recorded" : `Sound Booth: no voices. ${voices.problem}`);

  const plan = stageStory(checked.story, style, voices.audio);
  const seconds = plan.totalFrames / FPS;
  console.log(`Art Studio: ${plan.beats.length} scenes, ${seconds.toFixed(1)} seconds`);

  const mood = pickMood(checked.story, style);
  const music = makeMusic({ mood, seconds, seed: checked.story.title, jobDir });
  const sfxFile = makeSfx(plan, jobDir);
  console.log(`Sound Booth: music is ${music.source}${sfxFile ? ", with sound effects" : ""}`);

  const rendered = path.join(jobDir, "render.mp4");
  const started = Date.now();
  await renderVideo({
    jobDir,
    story: checked.story,
    style,
    look,
    plan,
    musicFile: music.file,
    sfxFile,
    musicMood: mood,
    outFile: rendered,
    onProgress: (p) => process.stdout.write(`\rEdit Bay: rendering ${Math.round(p * 100)}%   `),
  });
  console.log(`\nEdit Bay: rendered in ${Math.round((Date.now() - started) / 1000)}s`);
  const folder = shipStory({ renderedFile: rendered, story: checked.story, folder: outputFolder("sample", `${checked.story.title}-${style}-${look}`), extra: { style, look, mood } });
  console.log(`Shipping Dock: saved to ${folder}`);
  if (length === "long") {
    const clips = await renderClips({
      story: checked.story,
      style,
      look,
      jobDir,
      folder,
      audio: voices.audio,
      onProgress: (p) => process.stdout.write(`\rClip Room: ${Math.round(p * 100)}%   `),
      log: (m) => console.log(`\nClip Room: ${m}`),
    });
    console.log(`\nClip Room: ${clips.length} TikTok clips in ${path.join(folder, "clips")}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
