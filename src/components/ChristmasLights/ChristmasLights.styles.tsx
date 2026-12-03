import styled, { keyframes } from "styled-components";

export const LightsLayer = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
`;

export const WireSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
`;

const twinkle = keyframes`
  50% {
    opacity: 0.45;
    box-shadow: none;
  }
`;

// Points "down" by default (top edge); $rotate turns it to hang off the
// side edges instead. Position is plain px from ChristmasLights' own resize
// math, not CSS — recalculated on resize so a bulb is never cut in half at
// an edge or left floating in an awkward gap.
export const Bulb = styled.span<{
  $left: number;
  $top: number;
  $rotate: number;
  $color: string;
  $delay: string;
}>`
  position: absolute;
  left: ${(p) => p.$left}px;
  top: ${(p) => p.$top}px;
  width: 10px;
  height: 15px;
  border-radius: 45% 45% 50% 50% / 35% 35% 65% 65%;
  background: ${(p) => p.$color};
  box-shadow: 0 0 10px 3px ${(p) => p.$color}99;
  transform: translate(-50%, -50%) rotate(${(p) => p.$rotate}deg);
  animation: ${twinkle} 2.6s ease-in-out infinite;
  animation-delay: ${(p) => p.$delay};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
