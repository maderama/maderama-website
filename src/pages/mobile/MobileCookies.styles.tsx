import styled from "styled-components";
import { motion } from "framer-motion";

export const CookiesScreen = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #f8f8f8;
  background-size: 30px 30px;
  background-image: linear-gradient(to right, rgba(192, 57, 43, 0.22) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(46, 125, 50, 0.22) 1px, transparent 1px);
`;

export const CookiesHeader = styled.header`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 24px 18px 8px;
  flex: none;

  h1 {
    font-family: "Instrument Serif", serif;
    font-size: clamp(28px, 7vw, 36px);
    margin: 0;
    color: #222;
  }
`;

export const HomeLink = styled.button`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  font-size: 20px;
  cursor: pointer;
  flex: none;
`;

// The circle's size is derived (via --circle-cap below) from whatever's
// actually left over after the two arrows, their gaps and the padding — so
// the arrows can never get pushed off-screen by a too-large circle, on any
// viewport width.
export const CarouselArea = styled.div`
  --arrow-w: clamp(36px, 11vw, 60px);
  --gap: clamp(4px, 1.5vw, 10px);
  --pad: clamp(8px, 2vw, 16px);
  --circle-cap: min(
    calc(100vw - 2 * var(--arrow-w) - 2 * var(--gap) - 2 * var(--pad)),
    46vh,
    360px
  );

  flex: 1;
  display: flex;
  align-items: center;
  // space-between (not center) so once the cookie hits its max-width cap,
  // the leftover width lands in the gaps next to it instead of outside the
  // arrows — pins the arrows to the container's edges.
  justify-content: space-between;
  gap: var(--gap);
  padding: var(--pad);
  min-height: 0;
`;

export const ArrowButton = styled.button`
  width: var(--arrow-w);
  height: var(--arrow-w);
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18);
  font-size: calc(var(--arrow-w) * 0.55);
  line-height: 1;
  color: #333;
  cursor: pointer;
  flex: none;
  // Above ChristmasLights' z-index:1 — its own background covers whatever
  // bulb/wire would otherwise sit right behind it, instead of the lights
  // needing to know to leave a gap there.
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const BigCookie = styled(motion.button)`
  flex: 1;
  max-width: var(--circle-cap);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(12px, 3vh, 22px);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
`;

export const BigCookieCircle = styled.div`
  width: var(--circle-cap);
  height: var(--circle-cap);
  border-radius: 50%;
  background: radial-gradient(circle at 40% 35%, #e8b07a, #c4784a);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: calc(var(--circle-cap) * 0.44);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.22);
  overflow: hidden;
`;

export const BigCookieLabel = styled.span`
  font-family: "Caveat", cursive;
  font-size: clamp(28px, 8vw, 42px);
  color: #3d2314;
  text-align: center;
  line-height: 1.1;
`;

export const TapHint = styled.span`
  font-family: "Instrument Serif", serif;
  font-size: 15px;
  color: #777;
`;
