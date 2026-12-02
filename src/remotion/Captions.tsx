// Extra caption looks. Each video picks one (see lib/atmosphere.ts), so captions don't look the
// same in every video of a style.
import React from "react";
import { AbsoluteFill, spring, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/fonts";
import fredokaUrl from "@fontsource/fredoka/files/fredoka-latin-600-normal.woff2";
import antonUrl from "@fontsource/anton/files/anton-latin-400-normal.woff2";
import type { CaptionChunk } from "../lib/story";
import { seeded } from "./art/palette";

const FREDOKA = "Fredoka";
const ANTON = "Anton";
loadFont({ family: FREDOKA, url: fredokaUrl, weight: "600" });
loadFont({ family: ANTON, url: antonUrl, weight: "400" });

function Marked({ text, highlight, mark, color }: { text: string; highlight: string | null; mark: string; color?: string }) {
  let used = false;
  return (
    <>
      {text.split(/\s+/).map((w, i) => {
        const hit = !used && !!highlight && w.replace(/[^\p{L}\p{N}'-]/gu, "") === highlight;
        if (hit) used = true;
        return (
          <span key={i} style={hit ? { background: mark, color: color ?? "inherit", padding: "0 8px", borderRadius: 6 } : undefined}>
            {w}{" "}
          </span>
        );
      })}
    </>
  );
}

/** A square sticky note, slapped on at an angle with a strip of tape. */
export const StickyCaption: React.FC<{ chunk: CaptionChunk; frame: number; index: number; top?: number }> = ({ chunk, frame, index, top = 260 }) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 10, stiffness: 260, mass: 0.5 } });
  const r = seeded(index * 71 + chunk.text.length);
  const colors = ["#fff07a", "#ffc2dc", "#b8f0c8", "#bfe3ff"];
  const bg = colors[index % colors.length];
  const rot = (r() - 0.5) * 7;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: top }}>
      <div style={{ position: "relative", transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * s})`, filter: "drop-shadow(10px 14px 0 rgba(40,20,10,0.28))" }}>
        <div style={{ background: bg, padding: "46px 54px 50px", maxWidth: 820, minWidth: 420, fontFamily: FREDOKA, fontSize: 88, lineHeight: 1.05, color: "#2a2018", textAlign: "center" }}>
          <Marked text={chunk.text} highlight={chunk.highlight} mark="#ffffff" />
        </div>
        <div style={{ position: "absolute", top: -26, left: "50%", width: 190, height: 52, marginLeft: -95, background: "rgba(255,255,255,0.6)", transform: `rotate(${-rot * 0.8 - 3}deg)` }} />
      </div>
    </AbsoluteFill>
  );
};

/** A chunky rounded pill low on the screen, like a comic sound-off. */
export const PillCaption: React.FC<{ chunk: CaptionChunk; frame: number; index: number }> = ({ chunk, frame, index }) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 300, mass: 0.5 } });
  const fills = ["#1f2a44", "#3b1f44", "#1f4430", "#442a1f"];
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 1380 }}>
      <div
        style={{
          transform: `translateY(${(1 - s) * 60}px)`,
          opacity: Math.min(1, s * 1.4),
          background: fills[Math.floor(index / 10) % fills.length],
          color: "#fffaf0",
          borderRadius: 999,
          padding: "26px 60px 32px",
          maxWidth: 940,
          textAlign: "center",
          fontFamily: FREDOKA,
          fontSize: 84,
          lineHeight: 1.05,
          boxShadow: "0 0 0 8px #fffaf0, 12px 14px 0 8px rgba(0,0,0,0.25)",
        }}
      >
        <Marked text={chunk.text} highlight={chunk.highlight} mark="#ffd24d" color="#1f1a14" />
      </div>
    </AbsoluteFill>
  );
};

/** Big outlined poster letters across the middle, a word stamp feel. */
export const PosterCaption: React.FC<{ chunk: CaptionChunk; frame: number }> = ({ chunk, frame }) => {
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 240, mass: 0.6 } });
  let used = false;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 300 }}>
      <div
        style={{
          fontFamily: ANTON,
          fontSize: 116,
          lineHeight: 1.08,
          letterSpacing: 3,
          textAlign: "center",
          textTransform: "uppercase",
          padding: "0 70px",
          color: "#fffaf0",
          transform: `scale(${0.7 + 0.3 * pop}) rotate(-2deg)`,
          WebkitTextStroke: "9px #231a14",
          paintOrder: "stroke fill",
          textShadow: "10px 12px 0 rgba(35,26,20,0.35)",
        }}
      >
        {chunk.text.split(/\s+/).map((w, i) => {
          const hit = !used && !!chunk.highlight && w.replace(/[^\p{L}\p{N}'-]/gu, "") === chunk.highlight;
          if (hit) used = true;
          return (
            <span key={i} style={{ color: hit ? "#ff8a2a" : undefined }}>
              {w}{" "}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
