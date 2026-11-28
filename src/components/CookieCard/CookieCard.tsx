import { CardWrapper, CookieImageWrapper, CookiePlaceholder, CookieLabelSvg } from "./CookieCard.styles";

export type IngredientGroup = {
  label?: string;
  items: string[];
};

export type Cookie = {
  id: string;
  name: string;
  emoji: string;
  image?: string;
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

// Circle has radius 130 (the 260px cookie); the label curves outside it.
const LABEL_RADIUS = 165;
const LABEL_SPAN = 150;
const LABEL_CENTER = 190; // viewBox is 380x380

function arcPoint(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: LABEL_CENTER + radius * Math.sin(rad),
    y: LABEL_CENTER - radius * Math.cos(rad),
  };
}

// Builds a curved path for the name to sit on. Labels placed on the top half
// of the circle read left-to-right normally; labels on the bottom half have
// their direction reversed so the text stays upright instead of rendering
// upside down (the standard trick for text-on-a-circle).
function buildLabelPath(centerAngle: number) {
  const half = LABEL_SPAN / 2;
  const onTopHalf = Math.cos((centerAngle * Math.PI) / 180) >= 0;
  const startAngle = onTopHalf ? centerAngle - half : centerAngle + half;
  const endAngle = onTopHalf ? centerAngle + half : centerAngle - half;
  const sweepFlag = onTopHalf ? 1 : 0;
  const start = arcPoint(startAngle, LABEL_RADIUS);
  const end = arcPoint(endAngle, LABEL_RADIUS);
  return `M ${start.x.toFixed(1)},${start.y.toFixed(1)} A ${LABEL_RADIUS},${LABEL_RADIUS} 0 0 ${sweepFlag} ${end.x.toFixed(1)},${end.y.toFixed(1)}`;
}

export default function CookieCard({ cookie, onClick }: CookieCardProps) {
  return (
    <CardWrapper
      whileHover={{ scale: 1.08 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={() => onClick(cookie)}
    >
      <CookieImageWrapper>
        {cookie.image ? (
          <img
            src={cookie.image}
            alt={cookie.name}
            style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
          />
        ) : (
          <CookiePlaceholder>{cookie.emoji}</CookiePlaceholder>
        )}
        {/* Name curves around the circle, clear of its rim; position varies per cookie */}
        <CookieLabelSvg
          viewBox="0 0 380 380"
          style={{ transform: `rotate(${cookie.rotate ?? 0}deg)` }}
        >
          <defs>
            <path id={`curve-${cookie.id}`} d={buildLabelPath(cookie.labelAngle ?? 0)} fill="none" />
          </defs>
          <text fill="#3d2314" fontFamily="'Caveat', cursive" fontSize="34" fontWeight={600}>
            <textPath
              href={`#curve-${cookie.id}`}
              xlinkHref={`#curve-${cookie.id}`}
              startOffset="50%"
              textAnchor="middle"
            >
              {cookie.name}
            </textPath>
          </text>
        </CookieLabelSvg>
      </CookieImageWrapper>
    </CardWrapper>
  );
}
