import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { cookies } from "../../data/cookies";
import NotesSheet from "../../components/mobile/NotesSheet";
import NotesContent from "../../components/Modal/NotesContent";
import ChristmasLights from "../../components/ChristmasLights/ChristmasLights";
import {
  CookieImageWrapper,
  CookieImageClip,
  CookiePlaceholder,
} from "../../components/CookieCard/CookieCard.styles";
import {
  CookiesScreen,
  CookiesHeader,
  HomeLink,
  CarouselArea,
  ArrowButton,
  BigCookie,
  BigCookieLabel,
  TapHint,
} from "./MobileCookies.styles";

// The kitchen-sink card's fade + scale, now used for every cookie.
const CARD_VARIANT = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
  transition: { duration: 0.2 },
};

export default function MobileCookies() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [recipeOpen, setRecipeOpen] = useState(false);
  const cookie = cookies[index];

  const prev = () => setIndex((i) => (i - 1 + cookies.length) % cookies.length);
  const next = () => setIndex((i) => (i + 1) % cookies.length);

  return (
    <CookiesScreen>
      <ChristmasLights />
      <CookiesHeader>
        <HomeLink onClick={() => navigate("/")} aria-label="Home">
          ←
        </HomeLink>
        <h1>christmas bake box</h1>
      </CookiesHeader>

      <CarouselArea>
        <ArrowButton onClick={prev} aria-label="Previous cookie">
          ‹
        </ArrowButton>

        <AnimatePresence mode="wait">
          <BigCookie
            key={cookie.id}
            initial={CARD_VARIANT.initial}
            animate={CARD_VARIANT.animate}
            exit={CARD_VARIANT.exit}
            transition={CARD_VARIANT.transition}
            whileTap={{ scale: 0.95 }}
            onClick={() => setRecipeOpen(true)}
          >
            <CookieImageWrapper>
              {cookie.image ? (
                <CookieImageClip>
                  <img
                    src={cookie.image}
                    alt={cookie.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: cookie.imagePosition ?? "50% 50%",
                      transform: cookie.imageZoom ? `scale(${cookie.imageZoom})` : undefined,
                    }}
                  />
                </CookieImageClip>
              ) : (
                <CookiePlaceholder>{cookie.emoji}</CookiePlaceholder>
              )}
            </CookieImageWrapper>
            <BigCookieLabel>{cookie.name}</BigCookieLabel>
            <TapHint>tap for the recipe</TapHint>
          </BigCookie>
        </AnimatePresence>

        <ArrowButton onClick={next} aria-label="Next cookie">
          ›
        </ArrowButton>
      </CarouselArea>

      <AnimatePresence>
        {recipeOpen && (
          <NotesSheet key="recipe" onClose={() => setRecipeOpen(false)}>
            <NotesContent cookie={cookie} />
          </NotesSheet>
        )}
      </AnimatePresence>
    </CookiesScreen>
  );
}
