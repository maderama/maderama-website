import { useLayoutEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { GlobalStyles } from "../__styles__/GlobalStyles";
import MacDock from "../components/Dock/MacDock";
import CookieCard, { Cookie } from "../components/CookieCard/CookieCard";
import NotesModal, { DOCK_RESERVE } from "../components/Modal/NotesModal";
import SparkleCursor from "../components/SparkleCursor/SparkleCursor";
import ChristmasLights from "../components/ChristmasLights/ChristmasLights";
import MobileCookies from "./mobile/MobileCookies";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { cookies } from "../data/cookies";
import { BackButton } from "./NavStyles";

// Same uniform 30px grid as the home page's gridBackground, just recoloured
// red/green instead of grey. Fills the whole real viewport.
const GridBackground = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-color: #f8f8f8;
  background-size: 30px 30px;
  background-image:
    linear-gradient(to right, rgba(192, 57, 43, 0.22) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(46, 125, 50, 0.22) 1px, transparent 1px);
`;

// Standard tablet-landscape breakpoint (iPad landscape / Tailwind's `lg`).
// Honeycomb shrinks gradually (via HONEYCOMB_FLOOR_PX below) all the way
// down to this width; below it, CookiesPage hands off to the single-cookie
// mobile carousel instead of a cramped in-between grid.
const HONEYCOMB_MIN_WIDTH = 1024;

// The smallest the honeycomb's circles are ever allowed to shrink to. Chosen
// so 4-across still fits at HONEYCOMB_MIN_WIDTH (circle * ~5.42 + wrap
// padding <= 1024px — see the width math on Honeycomb below).
const HONEYCOMB_FLOOR_PX = 170;

// Fraction of circle-size that a cookie's label SVG extends past the
// circle's own box (mirrors CookieLabelSvg's -0.2308/1.4615 box in
// CookieCircle.tsx). Used below for the honeycomb's own left/right/bottom
// margin, wherever a label (or a card's own small rotate() tilt) genuinely
// spills past the cluster's unrotated rectangle.
const LABEL_OVERFLOW = 0.2308;

// Spacing between honeycomb circles, as a multiple of circle diameter (see
// the full rationale on Honeycomb below). Declared up here, ahead of
// Honeycomb itself, because HONEYCOMB_WIDTH_RATIO/HONEYCOMB_HEIGHT_RATIO and
// CookiesDesktop's height-cap math (below) both need it too.
const ROW_SPACING = 1.32;

// Honeycomb's own width/height as a multiple of --circle-size, factored out
// of its width/height calc below so CookiesDesktop's height-cap measurement
// (which needs the same ratios, to know how big a circle can be before the
// honeycomb overflows the space actually available below the header) can't
// silently drift out of sync with it.
const HONEYCOMB_WIDTH_RATIO = ROW_SPACING * 3 + 1 + LABEL_OVERFLOW * 2;
const HONEYCOMB_HEIGHT_RATIO = ROW_SPACING + 1 + LABEL_OVERFLOW;

// Fallback top reserve for the very first paint, before CookiesDesktop has
// measured PageHeader's real height below. PageHeader's h1 is sized off
// vmin, so its true height varies with viewport and can't be hardcoded
// accurately — HEADER_HOVER_CLEARANCE (further down) covers the rest.
const HEADER_RESERVE_FALLBACK = DOCK_RESERVE;

// Extra clearance added on top of PageHeader's measured height, so a
// hovered top-row card (whileHover in CookieCard: scale 1.08, y: -6) has
// room to grow upward without its top edge reaching PageHeader's strip —
// CookieGridWrap's stacking context is capped below PageHeader's z-index
// (see PageHeader below), so no z-index on the card itself can rescue it
// once it's actually underneath that strip.
const HEADER_HOVER_CLEARANCE = 40;

// CookieGridWrap's own padding, in px (see CookieGridWrap below). Pulled out
// as a constant because CookiesDesktop's height-cap math (below) needs to
// subtract the same amount it's styled with.
const WRAP_PADDING = 24;

// Never let the height-based cap (below) shrink circles past this, even on
// an absurdly short window — past this point overflow:auto scrolling (now
// actually reachable top-to-bottom, see CookieGridWrap's margin:auto note)
// takes over instead of the design collapsing to illegible dots.
const HEIGHT_CAP_MIN_PX = 60;

// Spans the real viewport, minus the header and dock's reserved strips, so
// whichever layout is active below centres against the space actually
// available between them. overflow:auto is a safety net — if a layout is
// ever still taller than the available height, it scrolls instead of
// clipping off-screen; margin:auto on Honeycomb (rather than align/justify-
// content: center here) is what makes that scrolling actually reach the
// clipped edge — centering overflowing content via align-items/justify-
// content leaves the "before" side unreachable by scroll in every browser.
// Top inset comes from the --top-reserve custom property (set inline by
// CookiesDesktop off PageHeader's measured height) rather than a hardcoded
// guess, so it tracks the header's real rendered size instead of drifting
// out of sync with it. --circle-size is additionally capped by --height-cap
// (also set inline by CookiesDesktop, off the real space left between the
// header and the dock reserve) so on a short viewport — e.g. a 13" laptop
// screen with the real macOS Dock visible, which can shrink the browser's
// usable height well below what 23.5vmin assumes — circles shrink enough
// that the honeycomb actually fits, rather than overflowing upward past
// PageHeader.
const CookieGridWrap = styled.div`
  --circle-size: min(clamp(${HONEYCOMB_FLOOR_PX}px, 23.5vmin, 335px), var(--height-cap, 335px));
  position: fixed;
  inset: var(--top-reserve, ${HEADER_RESERVE_FALLBACK}px) 0 ${DOCK_RESERVE}px 0;
  z-index: 1;
  display: flex;
  overflow: auto;
  padding: ${WRAP_PADDING}px;
`;

// Handwritten-feeling header, centred above the honeycomb. pointer-events:
// none so it never blocks clicks on whatever cookie ends up underneath it.
const PageHeader = styled.div`
  position: fixed;
  top: 60px;
  left: 0;
  right: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  pointer-events: none;
  text-align: center;

  h1 {
    font-family: "Caveat", cursive;
    font-size: clamp(38px, 5.5vmin, 56px);
    font-weight: 600;
    line-height: 1;
    color: #3d2314;
    margin: 0;
    transform: rotate(-2deg);
  }
`;

const PageHint = styled.p`
  font-family: "Instrument Serif", serif;
  font-size: 14px;
  line-height: 1;
  color: #888;
  margin: 4px 0 0 0;
`;

// A packed honeycomb cluster: 4 circles as the base row, 3 circles nested
// in the gaps above them, like a stack of oranges — sized and spaced purely
// off --circle-size so it scales as one cohesive block instead of spreading
// to the screen edges.
//
// Spacing is 1.32x the circle diameter (not touching/overlapping) because
// each cookie's curved name-label sits OUTSIDE its circle's rim (per an
// earlier fix) and extends up to ~0.135x past the edge at its widest point
// (straight down, or straight sideways) — anything tighter than ~1.15x and a
// neighbouring circle clips straight through the label text.
//
// LABEL_OVERFLOW (declared above, by HEADER_RESERVE) is reused here:
// Interior circles have a neighbour's gap to spill into, but the
// honeycomb's two outer edges don't — without this margin, a long label on
// the leftmost/rightmost circle runs past the viewport edge and gets
// clipped instead of just scrolling. The same margin is added below too,
// for the base row's downward-curving labels (every cookie's labelAngle
// puts the label on the bottom half of its circle, so only the bottom
// edge needs it — the top edge has no label to make room for).
//
// No overflow: hidden here on purpose — a hovered card needs to scale up
// and lift its shadow past this box without getting clipped. The slack
// CookieGridWrap already has from HEADER_RESERVE/DOCK_RESERVE/padding is
// what keeps it from scrolling (each card's rotate() tilt only grows its
// bounding box by a few px, well inside that slack) — see CookieGridWrap's
// own comment.
//
// Width is (circle-size * (4.96 + 2*LABEL_OVERFLOW)) at minimum (circle-size
// floors at HONEYCOMB_FLOOR_PX) — comfortably inside HONEYCOMB_MIN_WIDTH once
// the wrap's own padding is accounted for. CookiesPage only ever mounts this
// below that width via the mobile carousel instead, so no internal display
// toggle is needed here.
//
// margin: auto (rather than centering via CookieGridWrap's flex alignment)
// is what keeps this scrollable all the way to its top edge if it ever does
// overflow CookieGridWrap — see CookieGridWrap's own comment.
const Honeycomb = styled.div`
  position: relative;
  margin: auto;
  width: calc(var(--circle-size) * ${HONEYCOMB_WIDTH_RATIO});
  height: calc(var(--circle-size) * ${HONEYCOMB_HEIGHT_RATIO});
`;

const HoneycombItem = styled.div<{
  $x: number;
  $y: number;
  $z: number;
  $offsetX?: number;
  $offsetY?: number;
}>`
  position: absolute;
  top: calc(var(--circle-size) * ${(p) => p.$y} + ${(p) => p.$offsetY ?? 0}px);
  left: calc(var(--circle-size) * ${(p) => p.$x} + ${(p) => p.$offsetX ?? 0}px);
  z-index: ${(p) => p.$z};
`;

// Nested row sits higher (y=0); base row sits lower (y=ROW_SPACING) and in
// front. Nested-row items are offset by half the base row's spacing so each
// sits centred above the gap between two base circles. All shifted right by
// LABEL_OVERFLOW so that margin lands equally on both sides of the wider
// Honeycomb box above.
const NESTED_X = [
  ROW_SPACING * 0.5 + LABEL_OVERFLOW,
  ROW_SPACING * 1.5 + LABEL_OVERFLOW,
  ROW_SPACING * 2.5 + LABEL_OVERFLOW,
];
const BASE_X = [
  LABEL_OVERFLOW,
  ROW_SPACING + LABEL_OVERFLOW,
  ROW_SPACING * 2 + LABEL_OVERFLOW,
  ROW_SPACING * 3 + LABEL_OVERFLOW,
];

// Small hand-placed nudges (px) so the cluster doesn't read as a perfect
// grid — a few circles sit slightly off their exact slot, like they were set
// down by hand rather than laid out by a ruler.
const NESTED_OFFSET = [
  { x: -8, y: 5 },
  { x: 0, y: 0 },
  { x: 7, y: -6 },
];
const BASE_OFFSET = [
  { x: 5, y: 7 },
  { x: -7, y: -4 },
  { x: 0, y: 0 },
  { x: 6, y: 4 },
];

function CookiesDesktop() {
  const navigate = useNavigate();
  const [activeCookie, setActiveCookie] = useState<Cookie | null>(null);
  const nestedRow = cookies.slice(0, 3);
  const baseRow = cookies.slice(3);

  const headerRef = useRef<HTMLDivElement>(null);
  const [topReserve, setTopReserve] = useState(HEADER_RESERVE_FALLBACK + HEADER_HOVER_CLEARANCE);
  // Upper bound (335px, Honeycomb's own max) until the first real measurement
  // lands, so initial paint matches 23.5vmin exactly — same as --top-reserve's
  // fallback above, this never visibly shrinks anything on first paint.
  const [heightCap, setHeightCap] = useState(335);

  // PageHeader's height isn't fixed — its h1 is sized off vmin — so it's
  // measured for real rather than guessed, and re-measured whenever that
  // changes (window resize, or a font swap/load shifting its layout).
  //
  // Also derives --height-cap here, off the same measurement: the vertical
  // space actually left for Honeycomb is window.innerHeight minus this
  // header reserve, minus DOCK_RESERVE, minus CookieGridWrap's own padding
  // on both edges — divided by HONEYCOMB_HEIGHT_RATIO to get the largest
  // --circle-size that still fits that space without overflowing. This is
  // what keeps the honeycomb from overflowing past PageHeader on a short
  // viewport (e.g. a 13" laptop with the real macOS Dock visible shrinking
  // the browser's usable height) — 23.5vmin alone has no idea how much of
  // the viewport those fixed strips reserve.
  //
  // window's own resize listener is needed alongside the ResizeObserver:
  // once PageHeader's h1 bottoms out at its vmin clamp's 38px floor, further
  // height changes stop moving header's rect at all, so the ResizeObserver
  // alone would stop firing even though window.innerHeight (and therefore
  // the space left for Honeycomb) keeps changing.
  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const measure = () => {
      const reserve = header.getBoundingClientRect().bottom + HEADER_HOVER_CLEARANCE;
      setTopReserve(reserve);
      const availableHeight = window.innerHeight - reserve - DOCK_RESERVE - WRAP_PADDING * 2;
      setHeightCap(Math.max(availableHeight / HONEYCOMB_HEIGHT_RATIO, HEIGHT_CAP_MIN_PX));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <>
      <GlobalStyles />
      <GridBackground />
      <ChristmasLights />
      <SparkleCursor colors={["#e63946", "#2e7d32", "#ffd700"]} />
      <BackButton onClick={() => navigate("/")}>←</BackButton>

      <PageHeader ref={headerRef}>
        <h1>christmas bake box &apos;26</h1>
        <PageHint>tap a cookie for the recipe →</PageHint>
      </PageHeader>

      <CookieGridWrap
        style={
          {
            "--top-reserve": `${topReserve}px`,
            "--height-cap": `${heightCap}px`,
          } as React.CSSProperties
        }
      >
        <Honeycomb>
          {nestedRow.map((cookie, i) => (
            <HoneycombItem
              key={cookie.id}
              $x={NESTED_X[i]}
              $y={0}
              $z={1}
              $offsetX={NESTED_OFFSET[i]?.x}
              $offsetY={NESTED_OFFSET[i]?.y}
            >
              <CookieCard cookie={cookie} onClick={setActiveCookie} />
            </HoneycombItem>
          ))}
          {baseRow.map((cookie, i) => (
            <HoneycombItem
              key={cookie.id}
              $x={BASE_X[i]}
              $y={ROW_SPACING}
              $z={2}
              $offsetX={BASE_OFFSET[i]?.x}
              $offsetY={BASE_OFFSET[i]?.y}
            >
              <CookieCard cookie={cookie} onClick={setActiveCookie} />
            </HoneycombItem>
          ))}
        </Honeycomb>
      </CookieGridWrap>

      {activeCookie && (
        <NotesModal cookie={activeCookie} onClose={() => setActiveCookie(null)} />
      )}
      <MacDock />
    </>
  );
}

export default function CookiesPage() {
  // Local to this page rather than the shared useIsTouch breakpoint — the
  // honeycomb needs the full range down to HONEYCOMB_MIN_WIDTH, with no
  // in-between grid, so it hands off straight to the single-cookie carousel.
  const belowHoneycomb = useMediaQuery(`(max-width: ${HONEYCOMB_MIN_WIDTH - 1}px)`);
  return belowHoneycomb ? <MobileCookies /> : <CookiesDesktop />;
}
