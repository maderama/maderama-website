import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { GlobalStyles } from "../__styles__/GlobalStyles";
import MacDock from "../components/Dock/MacDock";
import CookieCard, { Cookie } from "../components/CookieCard/CookieCard";
import NotesModal, { DOCK_RESERVE } from "../components/Modal/NotesModal";
import SparkleCursor from "../components/SparkleCursor/SparkleCursor";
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
// so 4-across still fits at HONEYCOMB_MIN_WIDTH (circle * 4.96 + wrap
// padding <= 1024px — see the width math on Honeycomb below).
const HONEYCOMB_FLOOR_PX = 180;

// Spans the real viewport, minus the dock's reserved strip, so whichever
// layout is active below centres against the space actually available above
// it. overflow:auto is a safety net — if a layout is ever still taller than
// the available height, it scrolls instead of clipping off-screen.
const CookieGridWrap = styled.div`
  --circle-size: clamp(${HONEYCOMB_FLOOR_PX}px, 27vmin, 380px);
  position: fixed;
  inset: 0 0 ${DOCK_RESERVE}px 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: auto;
  padding: 24px;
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
// Width is (circle-size * 4.96) at minimum (circle-size floors at
// HONEYCOMB_FLOOR_PX), i.e. ~893px — comfortably inside HONEYCOMB_MIN_WIDTH
// once the wrap's own padding is accounted for. CookiesPage only ever
// mounts this below that width via the mobile carousel instead, so no
// internal display toggle is needed here.
const ROW_SPACING = 1.32;
const Honeycomb = styled.div`
  position: relative;
  width: calc(var(--circle-size) * ${ROW_SPACING * 3 + 1});
  height: calc(var(--circle-size) * ${ROW_SPACING + 1});
`;

const HoneycombItem = styled.div<{ $x: number; $y: number; $z: number }>`
  position: absolute;
  top: calc(var(--circle-size) * ${(p) => p.$y});
  left: calc(var(--circle-size) * ${(p) => p.$x});
  z-index: ${(p) => p.$z};
`;

// Nested row sits higher (y=0); base row sits lower (y=ROW_SPACING) and in
// front. Nested-row items are offset by half the base row's spacing so each
// sits centred above the gap between two base circles.
const NESTED_X = [ROW_SPACING * 0.5, ROW_SPACING * 1.5, ROW_SPACING * 2.5];
const BASE_X = [0, ROW_SPACING, ROW_SPACING * 2, ROW_SPACING * 3];

function CookiesDesktop() {
  const navigate = useNavigate();
  const [activeCookie, setActiveCookie] = useState<Cookie | null>(null);
  const nestedRow = cookies.slice(0, 3);
  const baseRow = cookies.slice(3);

  return (
    <>
      <GlobalStyles />
      <GridBackground />
      <SparkleCursor colors={["#e63946", "#2e7d32", "#ffd700"]} />
      <BackButton onClick={() => navigate("/")}>←</BackButton>

      <CookieGridWrap>
        <Honeycomb>
          {nestedRow.map((cookie, i) => (
            <HoneycombItem key={cookie.id} $x={NESTED_X[i]} $y={0} $z={1}>
              <CookieCard cookie={cookie} onClick={setActiveCookie} />
            </HoneycombItem>
          ))}
          {baseRow.map((cookie, i) => (
            <HoneycombItem key={cookie.id} $x={BASE_X[i]} $y={ROW_SPACING} $z={2}>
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
