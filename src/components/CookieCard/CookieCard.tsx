import { CardWrapper } from "./CookieCard.styles";
import CookieCircle from "./CookieCircle";

export type IngredientGroup = {
  label?: string;
  items: string[];
};

export type Cookie = {
  id: string;
  name: string;
  emoji: string;
  image?: string;
  // Zoom factor applied to the photo inside its circle (1 = fit, 1.3 = 30% closer in).
  imageZoom?: number;
  // CSS object-position for the photo, e.g. "50% 30%" to shift focus upward.
  imagePosition?: string;
  rotate?: number;
  // Where the curved name sits around the circle, in degrees (0 = top,
  // clockwise). Varies per cookie so the labels don't all line up the same way.
  labelAngle?: number;
  yield?: string;
  ingredients?: IngredientGroup[];
  method?: string[];
  // Source attribution, shown as a small closing note at the bottom.
  credit?: string;
};

type CookieCardProps = {
  cookie: Cookie;
  onClick: (cookie: Cookie) => void;
};

export default function CookieCard({ cookie, onClick }: CookieCardProps) {
  return (
    <CardWrapper
      style={{ rotate: cookie.rotate ?? 0 }}
      whileHover={{ scale: 1.08, y: -6, rotate: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={() => onClick(cookie)}
    >
      <CookieCircle cookie={cookie} />
    </CardWrapper>
  );
}
