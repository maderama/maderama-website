import { motion } from "framer-motion";
import styled from "styled-components";

export const CardWrapper = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  user-select: none;
  filter: drop-shadow(0 8px 12px rgba(60, 40, 20, 0.25));
  transition: filter 0.2s ease;

  &:hover {
    filter: drop-shadow(0 16px 20px rgba(60, 40, 20, 0.35));
  }
`;

// Sized off the --circle-size custom property set by the honeycomb layout
// (CookiesPage), so every circle, the label curving around it, and the
// cluster's own spacing all scale together from one value.
export const CookieImageWrapper = styled.div`
  position: relative;
  width: var(--circle-size);
  height: var(--circle-size);
`;

// Clips the photo to the circle at a fixed size, independent of the
// CookieImageWrapper (which must stay unclipped so the label can curve
// outside the rim). Any zoom/scale on the <img> inside is contained here
// instead of growing the visible circle.
export const CookieImageClip = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
`;

export const CookiePlaceholder = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle at 40% 35%, #e8b07a, #c4784a);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: calc(var(--circle-size) * 0.415);
`;

// Sized proportionally beyond the circle (radius 130 of a 260px reference
// circle) since the label curves along a radius of 165 (outside the rim)
// plus room for ascenders/descenders — same ratio, just scaled to whatever
// --circle-size resolves to.
export const CookieLabelSvg = styled.svg`
  position: absolute;
  top: calc(var(--circle-size) * -0.2308);
  left: calc(var(--circle-size) * -0.2308);
  width: calc(var(--circle-size) * 1.4615);
  height: calc(var(--circle-size) * 1.4615);
  pointer-events: none;
  overflow: visible;
`;
