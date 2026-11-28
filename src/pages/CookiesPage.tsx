import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { GlobalStyles } from "../__styles__/GlobalStyles";
import MacDock from "../components/Dock/MacDock";
import CookieCard, { Cookie } from "../components/CookieCard/CookieCard";
import NotesModal from "../components/Modal/NotesModal";
import SparkleCursor from "../components/SparkleCursor/SparkleCursor";
import DesktopStage from "../components/Stage/DesktopStage";
import MobileCookies from "./mobile/MobileCookies";
import { useIsTouch } from "../hooks/useMediaQuery";
import { cookies } from "../data/cookies";
import { BackButton } from "./NavStyles";

// Subtle plaid: the same 30px red/green grid, but every 4th line (120px) is
// drawn a bit thicker so the lines oscillate thin/thick like tartan while the
// spacing stays identical to the regular grid. Fills the whole viewport
// (including the letterboxed margins around the scaled stage).
const GridBackground = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-color: #f8f8f8;
  background-image:
    /* thicker accent lines every 120px (down = red, across = green) */
    linear-gradient(to right, rgba(192, 57, 43, 0.35) 2.5px, transparent 2.5px),
    linear-gradient(to bottom, rgba(46, 125, 50, 0.35) 2.5px, transparent 2.5px),
    /* regular thin grid every 30px */
    linear-gradient(to right, rgba(192, 57, 43, 0.22) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(46, 125, 50, 0.22) 1px, transparent 1px);
  background-size: 120px 120px, 120px 120px, 30px 30px, 30px 30px;
`;

function CookiesDesktop() {
  const navigate = useNavigate();
  const [activeCookie, setActiveCookie] = useState<Cookie | null>(null);

  return (
    <>
      <GlobalStyles />
      <GridBackground />
      <SparkleCursor colors={["#e63946", "#2e7d32", "#ffd700"]} />
      <BackButton onClick={() => navigate("/")}>←</BackButton>

      <DesktopStage>
        {cookies.map((cookie) => (
          <CookieCard key={cookie.id} cookie={cookie} onClick={setActiveCookie} />
        ))}
      </DesktopStage>

      {/* Rendered outside DesktopStage (fixed to the real viewport, like MacDock)
          so it can be dragged/resized/maximized using real screen coordinates
          instead of the zoomed 1440x900 design canvas. */}
      {activeCookie && (
        <NotesModal cookie={activeCookie} onClose={() => setActiveCookie(null)} />
      )}
      <MacDock />
    </>
  );
}

export default function CookiesPage() {
  const isTouch = useIsTouch();
  return isTouch ? <MobileCookies /> : <CookiesDesktop />;
}
