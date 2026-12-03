import { useEffect, useState } from "react";
import { LightsLayer, WireSvg, Bulb } from "./ChristmasLights.styles";

const COLORS = ["#e63946", "#2e7d32", "#ffd700", "#f5efe0"];
const WIRE_COLOR = "#2f5233";
const SPACING = 48;
const INSET = 16;
// Keeps the top-left run clear of the back button (top:24/left:24, 40x40).
const TOP_LEFT_CLEARANCE = 90;
// Below this width, drop the top run — the side runs stay. A narrow phone
// screen has more vertical room to spare than horizontal, so the top edge
// (which also has to clear the back button) is the one that gets cramped.
const TOP_EDGE_MIN_WIDTH = 600;
// How far each wire sags toward the page's interior between two bulbs.
const WIRE_DIP = 9;

type Edge = {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  rotate: number;
  // Inward normal — which way the wire sags between bulbs on this edge.
  nx: number;
  ny: number;
};

type BulbData = {
  key: string;
  left: number;
  top: number;
  rotate: number;
  color: string;
  delay: string;
};

type WireData = { key: string; d: string };

function buildLayout(width: number, height: number): { bulbs: BulbData[]; wires: WireData[] } {
  const edges: Edge[] = [];
  if (width >= TOP_EDGE_MIN_WIDTH) {
    edges.push({
      key: "top",
      x1: TOP_LEFT_CLEARANCE,
      y1: INSET,
      x2: width - INSET,
      y2: INSET,
      rotate: 0,
      nx: 0,
      ny: 1,
    });
  }
  edges.push(
    { key: "right", x1: width - INSET, y1: INSET, x2: width - INSET, y2: height - INSET, rotate: 90, nx: -1, ny: 0 },
    { key: "bottom", x1: width - INSET, y1: height - INSET, x2: INSET, y2: height - INSET, rotate: 180, nx: 0, ny: -1 },
    { key: "left", x1: INSET, y1: height - INSET, x2: INSET, y2: INSET, rotate: -90, nx: 1, ny: 0 },
  );

  const bulbs: BulbData[] = [];
  const wires: WireData[] = [];
  let i = 0;
  for (const e of edges) {
    const len = Math.hypot(e.x2 - e.x1, e.y2 - e.y1);
    const n = Math.max(1, Math.round(len / SPACING));
    const points: { x: number; y: number }[] = [];
    for (let k = 0; k < n; k++, i++) {
      const t = (k + 0.5) / n;
      const x = e.x1 + (e.x2 - e.x1) * t;
      const y = e.y1 + (e.y2 - e.y1) * t;
      points.push({ x, y });
      bulbs.push({
        key: `bulb-${i}`,
        left: x,
        top: y,
        rotate: e.rotate,
        color: COLORS[i % COLORS.length],
        delay: `${-((i * 0.37) % 2.6)}s`,
      });
    }
    if (points.length > 1) {
      let d = `M ${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
      for (let p = 1; p < points.length; p++) {
        const a = points[p - 1];
        const b = points[p];
        const midX = (a.x + b.x) / 2 + e.nx * WIRE_DIP;
        const midY = (a.y + b.y) / 2 + e.ny * WIRE_DIP;
        d += ` Q ${midX.toFixed(1)},${midY.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
      }
      wires.push({ key: e.key, d });
    }
  }
  return { bulbs, wires };
}

// Fixed string-of-lights overlay running all the way around the viewport,
// with a thin wire sagging between each pair of bulbs. Sits at a low z-index
// deliberately — anything that needs to sit "in front" of a light (the dock,
// a carousel arrow) just needs its own higher z-index, and it'll naturally
// cover whatever's behind it rather than the lights needing to know to leave
// a gap. Recalculated on resize so the spacing stays even instead of a bulb
// ever getting clipped at a corner.
export default function ChristmasLights() {
  const [layout, setLayout] = useState(() => buildLayout(window.innerWidth, window.innerHeight));

  useEffect(() => {
    let raf = 0;
    const recompute = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setLayout(buildLayout(window.innerWidth, window.innerHeight)));
    };
    window.addEventListener("resize", recompute);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", recompute);
    };
  }, []);

  return (
    <LightsLayer aria-hidden="true">
      <WireSvg>
        {layout.wires.map((w) => (
          <path key={w.key} d={w.d} stroke={WIRE_COLOR} strokeWidth={1} strokeLinecap="round" fill="none" opacity={0.8} />
        ))}
      </WireSvg>
      {layout.bulbs.map((b) => (
        <Bulb key={b.key} $left={b.left} $top={b.top} $rotate={b.rotate} $color={b.color} $delay={b.delay} />
      ))}
    </LightsLayer>
  );
}
