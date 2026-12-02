// Story flows: the different ways a video in one style can be told.
// A style keeps its own look and voice, but each video is told in one of several flows, so two
// videos in a row never have the same shape with only the topic swapped.
// (Town Gossip has its own list of shapes in town.ts.)
import type { StoryStyle } from "./story";

export type Flow = {
  id: string;
  name: string;
  /** One sentence on how the story is told. */
  plan: string;
  /** The steps of the story, in order. Each step is one or more beats. */
  beats: string[];
  /** What If only: how the on-screen counter moves ("none" means no counter at all). */
  counter?: "up" | "down" | "none";
};

const WHATIF: Flow[] = [
  {
    id: "climb",
    name: "The climb",
    plan: "One number climbs the whole video, and every step is bigger and stranger than the last.",
    counter: "up",
    beats: [
      "Start at the beginning (the counter's starting value, usually 0) in an everyday place.",
      "Climb: each step is a bigger value and one real fact about what happens to you there. Make the jumps grow (1, 10, 100, 1,000...).",
      "Halfway, a step where you think you've seen the worst. You haven't.",
      "Keep climbing, each fact more surprising or worse than the last.",
      "The LAST beat is the most extreme step, with a funny closing line.",
    ],
  },
  {
    id: "countdown",
    name: "The countdown",
    plan: "A clock counts DOWN to a moment, and things change at each mark until it hits zero.",
    counter: "down",
    beats: [
      "Set the clock: how long until it happens (minutes, hours, days or years left). Everything still looks normal.",
      "The first small, real sign that something is different.",
      "Count down in big jumps: at each mark, one true fact about what has changed for you and the world around you.",
      "Near zero, everything speeds up: short, punchy beats.",
      "Zero: the moment itself, told in a few beats.",
      "The LAST beat is what is left afterwards, with a calm, funny closing line.",
    ],
  },
  {
    id: "chain",
    name: "The chain reaction",
    plan: "One small change knocks over the next thing, which knocks over the next, like dominoes, with no counter on screen.",
    counter: "none",
    beats: [
      "The one change happens to you on a normal morning. It seems harmless, even fun.",
      "First knock-on effect, close to home: start the beat with 'Which means...'.",
      "Each new link is caused by the one before and reaches further: your street, your town, the country, the planet. Say why each one leads to the next, with a real fact.",
      "A surprising link nobody would guess, that turns out to be true.",
      "The LAST beat is the final domino, and it loops back to the first thing in a funny way.",
    ],
  },
  {
    id: "two-roads",
    name: "Two roads",
    plan: "You try it two different ways, back and forth, and the facts decide which way wins, with no counter on screen.",
    counter: "none",
    beats: [
      "Two versions of you take the same wild question two different ways. Give each version a quick nickname.",
      "Back and forth: one beat for road A, one for road B, each with a real fact.",
      "Road A seems to be winning, clearly.",
      "The twist: a real fact turns it around and road B pulls ahead.",
      "The LAST beat is the verdict, with a funny closing line from the losing version of you.",
    ],
  },
  {
    id: "movie-vs-real",
    name: "Movies vs. real life",
    plan: "What the movies say would happen, then what would really happen, step by step, with no counter on screen.",
    counter: "none",
    beats: [
      "How it goes in the movies: a dramatic, heroic version in two or three beats.",
      "Record scratch: 'In real life?' Start over at the same moment.",
      "Step by step, the real version: one true fact per beat, each more awkward, gross or surprising than the movie said.",
      "One thing the movies got RIGHT, which is the strangest fact of all.",
      "The LAST beat compares the movie ending to the real one, in one funny line.",
    ],
  },
  {
    id: "how-long",
    name: "How long would you last?",
    plan: "A survival timer climbs as you try to last, and each stage brings a new real problem you must solve.",
    counter: "up",
    beats: [
      "The timer starts at 0. You are confident and have a plan.",
      "First problem hits early, with a real fact about why.",
      "You solve it in a clever, true way, and the timer jumps ahead.",
      "A bigger problem, then a fix, then a bigger one, each with real facts.",
      "The LAST beat is when (or whether) you finally give up, with a funny closing line.",
    ],
  },
];

const POV: Flow[] = [
  {
    id: "three-clues",
    name: "Three clues",
    plan: "I start asking why, collect three clues from three places, and the clues add up to the real reason.",
    beats: [
      "Beat 1 states the rule as a plain fact of life, 6 to 14 words.",
      "How the town lives with it: two or three quick, funny specifics.",
      "Why it matters to me: the rule gets in MY way, or I'm the only one who asks why.",
      "Three clues, each from a different neighbor or place. Start them 'First clue:', 'Second clue:', 'Last clue:'.",
      "The scary theory everyone believes, and for a moment it looks true.",
      "The real reason, starting with 'The real reason?', surprising, funny or kind, and it explains every clue.",
      "What changes after, and a last beat that is a small joke calling back to the rule.",
    ],
  },
  {
    id: "rule-breaker-diary",
    name: "Rule-breaker diary",
    plan: "I break the rule on purpose and keep a diary, day by day, as stranger and stranger things happen.",
    beats: [
      "Beat 1: 'Day one of breaking the rule nobody explains.' Say the rule.",
      "Why I decided to break it (something small and personal).",
      "Day one, day two, day three... each day starts with the day, and something odder happens each time.",
      "The day it gets serious: the whole town notices.",
      "Someone finally sits me down. 'The real reason?' and the truth, in two or three beats.",
      "The last diary entry: what I do now, as a small joke calling back to day one.",
    ],
  },
  {
    id: "new-kid",
    name: "The new kid",
    plan: "I just moved in and a neighbor walks me through the town's rules, each one stranger, until one rule makes no sense at all.",
    beats: [
      "Beat 1: 'My first day in Brickbury, I got a list of rules.'",
      "Rule one and rule two: odd but harmless, each with a quick funny reason.",
      "The last rule: nobody will explain it. Say it plainly.",
      "I ask around. Every answer is different and worse.",
      "I end up breaking it by accident, and the street goes silent.",
      "'The real reason?' told by the oldest person in town, in two or three beats.",
      "The last beat: I'm the one handing the rule list to the next new kid.",
    ],
  },
  {
    id: "rewind",
    name: "Rewind",
    plan: "Open on the chaos at the end, then rewind to the morning and show how one rule led there.",
    beats: [
      "Beat 1 drops into the funniest, messiest moment from near the end, with no explanation.",
      "'Let me rewind.' Back to that morning, and the rule, stated plainly.",
      "The small choice I made that started it.",
      "Things get worse step by step, each step caused by the one before.",
      "We catch up to the opening moment, and now it makes sense.",
      "'The real reason?' the rule exists, revealed right after, and it is exactly what just happened.",
      "The last beat: a small joke about the rule I now follow very carefully.",
    ],
  },
  {
    id: "experiment",
    name: "The experiment",
    plan: "I treat the rule like a science project: a question, a guess, three tests, and a result nobody expected.",
    beats: [
      "Beat 1: the rule, then 'So I tested it.'",
      "My guess about why the rule exists (wrong, but sensible).",
      "Test one, test two, test three: each one changes one thing, and each result is a surprise.",
      "The test that goes too far, and what I see.",
      "'The real reason?' and how it explains all three results.",
      "My final result, written like a science report, as a funny last line.",
    ],
  },
];

const COUNTRY: Flow[] = [
  {
    id: "mix-up",
    name: "The mix-up",
    plan: "I do what I'd do at home, it goes wrong because of the fact, and a local explains.",
    beats: [
      "Beat 1 is the PASSPORT card: a hook of 8 to 14 words that teases the strange thing that happened.",
      "The plan: why I came and what I expected.",
      "I meet a local (character 1): one funny detail about them.",
      "The mix-up: I do what I'd do at home, and it goes wrong because of the fact. Build it over several beats.",
      "My two wrong guesses about why, each sillier than the last.",
      "The reveal: a 'fact' card that starts with 'The real reason?' and states the fact with a real number, date or name.",
      "Why it's true, in two or three plain beats a kid understands.",
      "I try again the local way, and it works.",
      "One more TRUE bonus fact that connects to the first.",
      "The LAST beat is the 'postcard' card home, starting 'Dear Brickbury,'.",
    ],
  },
  {
    id: "packing-list",
    name: "The packing list",
    plan: "I packed a suitcase for the country I imagined, and one by one every item turns out wrong, until one item turns out perfect for a reason I didn't know.",
    beats: [
      "Beat 1 is the PASSPORT card: a hook about my suitcase, 8 to 14 words.",
      "What I packed and why, as a quick list of three or four items.",
      "Item by item: each one is useless here, and each failure shows one real thing about the country.",
      "A local (character 1) laughs and asks what's left in the bag.",
      "The one item that turns out to be perfect, for a reason that surprises me.",
      "The reveal: a 'fact' card that starts with 'The real reason?' and explains the main fact with a real number, date or name.",
      "Why it's true, in two or three plain beats.",
      "One more TRUE bonus fact.",
      "The LAST beat is the 'postcard' card home, starting 'Dear Brickbury,', telling them what to pack.",
    ],
  },
  {
    id: "local-challenge",
    name: "The local challenge",
    plan: "A local bets I can't do one everyday thing the way people here do it, and I try, fail and try again.",
    beats: [
      "Beat 1 is the PASSPORT card: a hook about the bet, 8 to 14 words.",
      "The local (character 1) and the bet, in one or two beats. What's at stake is silly.",
      "Try one: I do it my way and fail in a funny way.",
      "Try two: I copy what I see, and fail differently.",
      "The local finally shows me, and I ask why it's done this way.",
      "The reveal: a 'fact' card that starts with 'The real reason?' with a real number, date or name.",
      "Why it's true, in two or three plain beats.",
      "Try three: I do it right, and win (or lose) the bet in a funny way.",
      "One more TRUE bonus fact.",
      "The LAST beat is the 'postcard' card home, starting 'Dear Brickbury,'.",
    ],
  },
  {
    id: "clock",
    name: "One day, hour by hour",
    plan: "One day in the country told by the clock, from morning to night, and the fact sneaks into every hour until I finally notice.",
    beats: [
      "Beat 1 is the PASSPORT card: a hook about my first full day, 8 to 14 words.",
      "Each step starts with a time ('7 a.m.', 'Noon', '6 p.m.'...) and one small, odd thing I see, all caused by the same fact.",
      "By the afternoon I'm sure something strange is going on.",
      "A local (character 1) notices me staring and asks what's wrong.",
      "The reveal: a 'fact' card that starts with 'The real reason?' with a real number, date or name, and it explains every odd hour.",
      "Why it's true, in two or three plain beats.",
      "The last hours of the day, now that I understand, and they look completely different.",
      "One more TRUE bonus fact.",
      "The LAST beat is the 'postcard' card home, starting 'Dear Brickbury,'.",
    ],
  },
  {
    id: "true-or-false",
    name: "Two lies and a truth",
    plan: "Before the trip, people back home told me three things about the country. I check each one, and the true one is the strangest.",
    beats: [
      "Beat 1 is the PASSPORT card: a hook about three things I was told, 8 to 14 words.",
      "The three things, said quickly, each by a different friend from home.",
      "The first one, checked: false, and what's actually there.",
      "The second one, checked: also false, and I start to relax.",
      "A local (character 1) hears the third one and doesn't laugh.",
      "The reveal: a 'fact' card that starts with 'The real reason?' because the third one is TRUE, with a real number, date or name.",
      "Why it's true, in two or three plain beats.",
      "I see it with my own eyes.",
      "One more TRUE bonus fact.",
      "The LAST beat is the 'postcard' card home, starting 'Dear Brickbury,', telling my friends who was right.",
    ],
  },
  {
    id: "how-it-began",
    name: "How it began",
    plan: "I find something odd in the country, and a local tells me the true story of how it started long ago, acted out as we go.",
    beats: [
      "Beat 1 is the PASSPORT card: a hook about the odd thing I found, 8 to 14 words.",
      "Where I found it and why it confused me.",
      "A local (character 1) says, 'You want to know how it started?'",
      "The true history, told as a little story: who, when and why, in several beats, with real dates or names.",
      "The reveal: a 'fact' card that starts with 'The real reason?' and sums up the true origin.",
      "Back to today: how it's still there, and what it looks like now.",
      "One more TRUE bonus fact.",
      "The LAST beat is the 'postcard' card home, starting 'Dear Brickbury,'.",
    ],
  },
];

const TWIST: Flow[] = [
  {
    id: "mocked",
    name: "Everyone laughed",
    plan: "Someone does something that looks foolish, everyone laughs, the sensible choice fails, and the strange act wins.",
    beats: [
      "A strange act with NO context: the hero does something that looks foolish (beat 1 only).",
      "Start the next beat with 'You see,' and set up the stakes in 2 or 3 beats.",
      "Everyone mocks the hero: exactly one short quoted mocking line, given as 'line' with the skeptic as 'speaker'.",
      "The rival's sensible choice looks right; the hero is shamed.",
      "A ticking sign: something slowly changes.",
      "The payoff: the rival's choice fails (use an sfx like crash, snap or rumble here).",
      "The mechanism explained correctly in 2 or 3 plain beats, using a 'prop' close-up where an object helps.",
      "The final beat ends on the punch line.",
    ],
  },
  {
    id: "result-first",
    name: "Result first",
    plan: "Open on the amazing result that is still true today, then go back to the day nobody believed it would work.",
    beats: [
      "Beat 1 shows the surprising result as if it's happening now, with no explanation.",
      "'But the day it was made, people thought it would fail.' Go back in time.",
      "Who made it and the odd choice they made, with one doubter's short line.",
      "The test: the moment everyone waits to see if it works.",
      "It works, and nobody understands why.",
      "The mechanism explained in 2 or 3 plain beats, using a 'prop' close-up where an object helps.",
      "Back to today: the final beat is a punch line that links then and now.",
    ],
  },
  {
    id: "detective",
    name: "The detective",
    plan: "A puzzled outsider investigates why a strange thing keeps working, ruling out wrong answers one by one.",
    beats: [
      "Beat 1: the mystery in one line, a thing that should fail but doesn't.",
      "The investigator arrives, sure they'll solve it fast.",
      "Wrong answer one, ruled out with a test.",
      "Wrong answer two, ruled out too. The locals smile.",
      "The clue they missed, shown in a close-up ('prop' where it helps).",
      "The mechanism explained in 2 or 3 plain beats.",
      "The final beat: the investigator tries it themselves, as a punch line.",
    ],
  },
  {
    id: "race",
    name: "The race",
    plan: "Two people race to solve the same problem two ways, and the slow, odd way wins.",
    beats: [
      "Beat 1: the problem and the deadline, in one line.",
      "Racer one picks the fast, obvious way. Racer two picks a strange, slow way.",
      "Back and forth: one beat each, racer one far ahead.",
      "Halfway, racer one's way starts to go wrong (use an sfx).",
      "Racer two's strange way pays off.",
      "The mechanism explained in 2 or 3 plain beats, using a 'prop' close-up where it helps.",
      "The final beat ends on the punch line.",
    ],
  },
  {
    id: "apprentice",
    name: "The apprentice",
    plan: "A young apprentice thinks their old teacher's habit is silly, until the day the teacher isn't there and they finally understand.",
    beats: [
      "Beat 1: the old teacher's odd habit, with no context.",
      "The apprentice rolls their eyes and does it the 'modern' way.",
      "The teacher shrugs and says one short line.",
      "The day the teacher is away, and things start to go wrong.",
      "The apprentice remembers the habit and tries it, and it works.",
      "The mechanism explained in 2 or 3 plain beats, using a 'prop' close-up where it helps.",
      "The final beat: the apprentice teaching it to someone new, as a punch line.",
    ],
  },
];

export const FLOWS: Partial<Record<StoryStyle, Flow[]>> = {
  whatif: WHATIF,
  pov: POV,
  country: COUNTRY,
  twist: TWIST,
};

export function flowsFor(style: StoryStyle): Flow[] {
  return FLOWS[style] ?? [];
}

export function flowById(style: StoryStyle, id: string | null | undefined): Flow | undefined {
  const key = (id ?? "").trim().toLowerCase();
  return flowsFor(style).find((f) => f.id === key);
}

/** The flow to use when a pitch or story didn't say (the style's original one). */
export function defaultFlow(style: StoryStyle): Flow | undefined {
  return flowsFor(style)[0];
}

/**
 * One flow for each of `count` pitches: all different from each other, and from the recent videos
 * when there are enough flows to go round.
 */
export function planFlows(style: StoryStyle, count: number, recent: string[] = [], rand: () => number = Math.random): Flow[] {
  const all = flowsFor(style);
  if (!all.length) return [];
  const fresh = all.filter((f) => !recent.includes(f.id));
  const pool = shuffle(fresh.length >= Math.min(count, all.length) ? fresh : all, rand);
  const rest = shuffle(all.filter((f) => !pool.includes(f)), rand);
  const order = [...pool, ...rest];
  return Array.from({ length: count }, (_, i) => order[i % order.length]);
}

function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
