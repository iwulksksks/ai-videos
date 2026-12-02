// The weather and color grade that make each video look like its own day in town.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HEIGHT, WIDTH, type Setting } from "../../lib/story";
import { INDOOR, type Atmosphere, type Grade } from "../../lib/atmosphere";
import { seeded } from "./palette";

// A see-through wash over the whole picture; "soft-light" keeps the paper texture readable.
const GRADE: Record<Grade, { color: string; blend: React.CSSProperties["mixBlendMode"]; opacity: number } | null> = {
  none: null,
  warm: { color: "#ff9a3c", blend: "soft-light", opacity: 0.45 },
  cool: { color: "#4f8dff", blend: "soft-light", opacity: 0.45 },
  pastel: { color: "#ffe3f1", blend: "screen", opacity: 0.22 },
  vivid: { color: "#ff3d7f", blend: "overlay", opacity: 0.16 },
  dusk: { color: "#7a4cff", blend: "soft-light", opacity: 0.5 },
  sepia: { color: "#b07a3a", blend: "color", opacity: 0.28 },
};

export const GradeWash: React.FC<{ grade: Grade }> = ({ grade }) => {
  const g = GRADE[grade];
  if (!g) return null;
  return <AbsoluteFill style={{ background: g.color, mixBlendMode: g.blend, opacity: g.opacity, pointerEvents: "none" }} />;
};

type Bit = { x: number; y: number; s: number; sp: number; ph: number; c: number };

/** Falling or floating bits, drawn as one SVG so it stays quick to render. */
export const Weather: React.FC<{ atmosphere: Atmosphere; setting: Setting; frame: number; seed: number }> = ({ atmosphere, setting, frame, seed }) => {
  const w = atmosphere.weather;
  if (w === "clear" || INDOOR.includes(setting)) return null;
  const r = seeded(seed * 7 + 3);
  const count = w === "rain" ? 70 : w === "snow" ? 60 : w === "fireflies" ? 26 : w === "breeze" ? 14 : 22;
  const bits: Bit[] = Array.from({ length: count }, () => ({ x: r() * WIDTH, y: r() * HEIGHT, s: 0.6 + r() * 0.8, sp: 0.6 + r() * 0.8, ph: r() * 6.28, c: r() }));
  const wrapY = (y: number) => ((y % (HEIGHT + 200)) + HEIGHT + 200) % (HEIGHT + 200) - 100;
  const wrapX = (x: number) => ((x % (WIDTH + 200)) + WIDTH + 200) % (WIDTH + 200) - 100;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {w === "rain" && <AbsoluteFill style={{ background: "#5a6b85", mixBlendMode: "multiply", opacity: 0.22 }} />}
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width={WIDTH} height={HEIGHT} style={{ position: "absolute" }}>
        {bits.map((b, i) => {
          if (w === "rain") {
            const y = wrapY(b.y + frame * 46 * b.sp);
            const x = wrapX(b.x - frame * 8 * b.sp);
            return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 60 * b.s} stroke="#e8f1ff" strokeWidth={5} strokeLinecap="round" opacity={0.55} />;
          }
          if (w === "snow") {
            const y = wrapY(b.y + frame * 4 * b.sp);
            const x = wrapX(b.x + Math.sin(frame / 22 + b.ph) * 40);
            return <circle key={i} cx={x} cy={y} r={7 + 9 * b.s} fill="#ffffff" stroke="#d9e4f2" strokeWidth={3} opacity={0.92} />;
          }
          if (w === "fireflies") {
            const x = wrapX(b.x + Math.sin(frame / 30 + b.ph) * 60);
            const y = wrapY(b.y * 0.7 + 500 + Math.cos(frame / 26 + b.ph) * 50);
            const on = 0.35 + 0.65 * Math.max(0, Math.sin(frame / 12 + b.ph * 3));
            return (
              <g key={i} opacity={on}>
                <circle cx={x} cy={y} r={22 * b.s} fill="#fff3a0" opacity={0.28} />
                <circle cx={x} cy={y} r={7 * b.s} fill="#fffbd6" />
              </g>
            );
          }
          if (w === "breeze") {
            // Paper wind streaks drifting across.
            const x = wrapX(b.x + frame * 14 * b.sp);
            const y = b.y * 0.8 + Math.sin(frame / 18 + b.ph) * 20;
            return <path key={i} d={`M ${x} ${y} q 60 -26 120 0 t 120 0`} fill="none" stroke="#fffaf0" strokeWidth={9} strokeLinecap="round" opacity={0.6} />;
          }
          // Leaves and petals: paper bits that tumble down and sideways.
          const y = wrapY(b.y + frame * 6 * b.sp);
          const x = wrapX(b.x + frame * 3 + Math.sin(frame / 20 + b.ph) * 70);
          const rot = (frame * 4 * b.sp + b.ph * 57) % 360;
          const leafColors = ["#e2702d", "#c94a2c", "#e8a93a", "#9a5a2b"];
          const petalColors = ["#ffc2db", "#ffe1ec", "#ff9cc4", "#fff4f8"];
          const fill = (w === "leaves" ? leafColors : petalColors)[Math.floor(b.c * 4)];
          const size = (w === "leaves" ? 30 : 20) * (0.7 + b.s * 0.6);
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
              <ellipse rx={size} ry={size * 0.55} fill={fill} stroke="#fffaf0" strokeWidth={4} />
              {w === "leaves" && <line x1={-size} y1={0} x2={size} y2={0} stroke="#7a3d1c" strokeWidth={3} opacity={0.5} />}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
