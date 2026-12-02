# Reelhouse

A web app that looks like a **cutaway cartoon office building**. Each room has a little AI worker who does one real step of making a **short vertical animated story video** (1080×1920, 30 fps) for TikTok, Reels and Shorts, in a **2.5D look**: 2D cartoon characters in scenes with depth, lighting and moving cameras.

Click any room to see what its worker is doing. Make videos by hand, or switch on **autopilot** and the studio makes stories by itself every day from a short channel brief.

Everything runs **free on your own computer**: stories by Ollama, voices by Kokoro (Piper as a backup), music composed in code. Claude is an optional upgrade for better stories.

**New here? Read [SETUP.md](SETUP.md).** It's written for non-technical people.

## The rooms

A story moves through the building in this order.

| Room | Worker | What it does |
| --- | --- | --- |
| **Trend Lookout** (rooftop) | Juno | Reads the week's top posts from r/aivideo, r/animation, r/WritingPrompts and r/shortstories plus Google Trends (no accounts or keys), and the AI groups them into story themes with a "why it's trending" note. Checks at most every 12 hours; keeps the last report when offline. |
| **Niche Scout** | Kit | Watches story channels like ours (you add them by link; free public feeds, plus optional YouTube search with an API key), ranks their recent videos by views per day, and passes the topics and hook styles that are working to the Research Desk. Inspiration only, never copied. |
| **Producer's Office** | Bea | The boss. Autopilot switch, channel brief, stories per day, story style (Twist Tale, Hook, Cozy, Town Gossip, What If, POV Story or Country Story), video length (Long with TikTok clips, or Short), look (2.5D or Flat 2D), story writer, a Studio setup checklist and the activity log. Picks the strongest waiting pitch. |
| **Research Desk** | Pip | Turns a theme plus trends into 3 to 5 pitches (title, logline, genre, twist) on the idea board. Skips titles already used. Each pitch has a Produce button. |
| **Script Room** | Quill | Writes the story as checked JSON: up to 3 characters (name, color, accessory) and beats with setting, time of day, narration, who's on screen with mood and action, and an optional spoken line. |
| **QA Lab** | Vera | Rule checks always (beat count, lengths, valid characters, no real brands or people), then an AI edit pass. Verdict: approved, fixed or rejected. |
| **Sound Booth** | Echo | Records the narrator and each character with Kokoro (pick the narrator voice in the Sound Booth; each character gets a different voice), then picks a mood and composes the music. Music gets quieter whenever someone speaks. |
| **Art Studio** | Dot | Stages each scene: length from the recorded audio, camera move (push, pan, close-up, still), who stands where, and the depth layers. |
| **Edit Bay** | Splice | Animates everything with Remotion and renders the MP4, with a live progress bar. |
| **Shipping Dock** | Hatch | Saves `output/<date>_<id>_<title>/` with `video.mp4`, `caption.txt` and `story.json`, offers a download, cuts long videos into 2 or 3 TikTok clips in a `clips` folder, and can optionally post to TikTok ([TIKTOK.md](TIKTOK.md)) and upload YouTube Shorts ([YOUTUBE.md](YOUTUBE.md)). |

Stories go through one at a time: script, QA, voice, art, edit, ship. A failed story is retried once, then marked **Skipped**.

## Posting schedule

In the Shipping Dock, set **When a video is finished** to **Wait for my posting times** and pick daily times (Philippines time). Finished videos wait in the **Posting queue** and go out one per time, oldest first. Each one has **Post now** and **Don't post** buttons.

- **TikTok** has no way for apps to book a time, so Reelhouse sends each video itself. Your computer must be on with Reelhouse running at those times. If it was off, the missed video goes out when Reelhouse starts again and the rest move to the next times.
- **YouTube** (public uploads only): Hatch uploads right away and YouTube publishes the video at its time, even if your computer is off. Until Google verifies your project, uploads stay private anyway.

## Story styles

- **Twist Tale** (default): about 60 seconds, 18 to 24 fast beats. A hero does something that looks foolish, everyone laughs, the sensible choice fails, and a real, checkable trick or fact explains why the hero was right. One-word captions, close-ups of gears, levers and jars when explaining, sound effects on the payoff, and no outro so it loops. Ideas come from Wikipedia's "Did you know", r/todayilearned, r/explainlikeimfive and r/AskHistorians. The story is original; only the trick is real, and Vera rejects any story whose fact she isn't sure of.
- **Hook**: 60 to 90 seconds, 12 to 18 quick beats, told in first person by an overlooked underdog. The first line states the world's rule; the big day; a reveal far beyond everyone; shocked reactions; a cliffhanger and a **Part 2?** card. Big Anton captions a few words at a time with one key word in yellow. Epic music.
- **Town Gossip**: about 60 seconds of small-town comedy in Brickbury, a paper-cutout storybook town. Every episode opens with a headline in the town paper (*The Brickbury Bugle*), is told by Mabel, a nosy pigeon in reading glasses who sits in the corner and gossips to the viewer, and ends on the paper's "Correction:", which delivers the twist and loops back to the headline. Characters are paper puppets with brass-pinned arms that move in stop-motion steps; captions are short phrases on torn paper strips. Pip is in every episode; 2 to 4 neighbors rotate in from a pool of 12 and wear new colors each time. Each episode is told in a different story flow, not just a different topic: what if...?, whodunit, rewind ("how did we get here?"), plan vs. what happened, two sides, nature documentary, heist, one week, top five, training montage, theories, or new neighbor. The producer avoids the flows used most recently.
- **What If**: about 60 seconds answering one wild "What if you...?" question, step by step, in the second person. It opens on a big paper question card, Pip plays "you", and, depending on the story flow, a paper counter at the top climbs, counts down, or is left out. Every step is a real fact, and the QA Lab fact-checks the numbers. It ends on the most extreme step with a funny line and loops. Same paper-cutout look as Town Gossip, but no pigeon and no newspaper.
- **POV Story**: a first-person mystery told by Pip. It opens on one strange Brickbury rule that everyone follows without knowing why ("nobody whistles after dark"); Pip is the one kid who asks, follows three clues, hears the scary theory everyone believes, then finds "the real reason", which explains every clue, and it ends on a small joke about the rule. Same paper-cutout look, with two rotating neighbors.
- **Country Story**: a true fun fact about one real country, told as a story of Pip's trip there. It opens on Pip's passport getting stamped with a one-line hook, then follows the plan, a local Pip meets, a funny tourist mix-up caused by the fact, two wrong guesses, and the reveal on the back of a postcard ("The real reason?", with a TRUE STORY postmark). Pip tries again the local way, learns one more true bonus fact, and it closes on a "Greetings from..." postcard home. It has its own travel-journal look: each scene is a snapshot with photo corners, a swinging luggage tag says where in the country we are, and captions are printed on train tickets. Vera fact-checks every fact and rejects the story if the main fact is wrong. A new country every time.

**Video length.** *Long* (the default) makes a story of about 2.5 minutes for YouTube (it still counts as a Short there, since Shorts can run up to 3 minutes). The writer also marks the 2 or 3 best moments, and the studio cuts each into a TikTok clip of 1 to 1.5 minutes (never under a minute) with a fresh spoken first line, so it makes sense on its own, and a "Full story on YouTube" end card. With posting switched on, YouTube gets the long video and TikTok gets the clips. *Short* makes one video of about a minute that goes everywhere.
- **Cozy**: 30 to 45 seconds, 5 to 8 beats, narrator box, speech bubbles, a title card and **The End**.

**No two videos in a row are told the same way.** Every style except Hook and Cozy has several story flows, and each pitch is planned with its own flow, avoiding the last few videos' flows (the Idea board shows it as "Told as: ..."). The story writer is also told what the last videos were about, so it changes the setting, jokes and ending.

| Style | Story flows |
|---|---|
| What If | The climb (counter goes up), The countdown (counter goes down to zero), The chain reaction (no counter), Two roads (no counter), Movies vs. real life (no counter), How long would you last? (survival timer) |
| POV Story | Three clues, Rule-breaker diary, The new kid, Rewind, The experiment |
| Country Story | The mix-up, The packing list, The local challenge, One day hour by hour, Two lies and a truth, How it began |
| Twist Tale | Everyone laughed, Result first, The detective, The race, The apprentice |
| Town Gossip | 12 episode shapes (see above) |

Each video also gets its own weather (rain, snow, falling leaves, petals, fireflies or a breeze, only on outdoor scenes, and only when it fits the story) and its own color grade, so the same sets look like a different day.

The built-in sample stories are only used when no AI writer is set up at all. If Ollama or Claude is set up but fails, the job fails and retries instead of quietly making an old sample story with a new title.

## The 2.5D look

All drawn in code (SVG and React), no image AI or 3D models, so it renders on a normal processor:

- **Depth layers**: far background, characters, close foreground, moving at different speeds when the camera moves (parallax).
- **Camera**: push-ins, pans and close-ups with a slight 3D tilt and a soft haze on far layers.
- **Lighting**: color grade for day, sunset or night, light rays, floating dust and a vignette.
- **Characters**: rounded shading, rim light and soft ground shadows. 8 colors, 6 accessories, 7 expressions, 5 actions.
- 10 backgrounds (forest, city, bedroom, space, beach, castle, cafe, classroom, palace, arena), each in day, sunset or night.

**Flat 2D** is a switch in the Producer's Office (and renders faster).

## Music

Echo composes an original tune per story in one of six moods (playful, tender, mystery, adventure, dreamy, epic) with chords, bass, melody and light drums. Or drop your own MP3s in `music/` or `music/<mood>/`. `REELHOUSE_MUSIC=0` turns music off.

## For developers

| Part | Tool |
| --- | --- |
| Web app | Next.js 16 (App Router), React 19, TypeScript |
| Database | SQLite via better-sqlite3 (`data/reelhouse.db`) |
| Story writer | Ollama (`qwen2.5:7b`, JSON `format` + one correction retry), Claude structured outputs (optional), demo templates as fallback. All answers checked with Zod. |
| Voices | Kokoro and Piper TTS in `.venv`, voice files in `voices/` (Kokoro in `voices/kokoro/`) |
| Music | Composed to WAV in TypeScript (`src/lib/audio/compose.ts`) |
| Video | Remotion 4 (`src/remotion`), fonts Anton and Fredoka bundled from Fontsource |
| Scheduler | Starts with the server from `src/instrumentation.ts` |
| Password | HTTP Basic auth in `src/proxy.ts` when `REELHOUSE_PASSWORD` is set |

```bash
npm install
npm run setup:voice     # Kokoro + Piper voices (needs Python 3)
npm run setup:ollama    # ollama pull qwen2.5:7b
npm run dev             # http://localhost:3000
npm run typecheck
npm run render:sample   # renders a demo story without the app: npm run render:sample -- cozy flat (or gossip)
npm run studio          # Remotion Studio to preview the video component
```

Settings live in `.env.local`; see `.env.example` for every option.

Layout: `src/lib/agents/` has one file per room's job, `src/lib/writers/` the three story writers, `src/lib/pipeline.ts` the production line and autopilot, `src/components/` the building and room panels, `src/remotion/` the video.

**Licenses:** Remotion is free for individuals and companies of up to three people; larger companies need a [Remotion license](https://www.remotion.dev/license). Everything else used here is open source.

## Not built yet

- Posting to Instagram Reels (TikTok and YouTube Shorts are supported, see [TIKTOK.md](TIKTOK.md) and [YOUTUBE.md](YOUTUBE.md)).
