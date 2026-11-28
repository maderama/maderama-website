import { useState } from "react";
import { ModalHeader, Dot, ModalTitle } from "./DesktopModal.styles";
import { NotesWindowFrame, NotesWindowInner, NotesBody, ResizeHandle } from "./NotesModal.styles";
import NotesContent from "./NotesContent";
import type { Cookie } from "../CookieCard/CookieCard";

type NotesModalProps = {
  cookie: Cookie;
  onClose: () => void;
};

type Rect = { top: number; left: number; width: number; height: number };

const MIN_WIDTH = 320;
const MIN_HEIGHT = 360;
// MacDock's own footprint: 32px bottom offset + 16px padding + 56px icon height,
// plus a little breathing room. Reserved so maximizing/centering don't sit the
// window underneath (or needlessly far above) the dock. Also reused by
// CookiesPage so the cookie grid centers against the same usable band.
export const DOCK_RESERVE = 120;

type HandleDir = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

const HANDLE_SIZE = 10;
const CORNER_SIZE = 16;

const HANDLES: { dir: HandleDir; cursor: string; style: React.CSSProperties }[] = [
  { dir: "n", cursor: "ns-resize", style: { top: -HANDLE_SIZE / 2, left: 14, right: 14, height: HANDLE_SIZE } },
  { dir: "s", cursor: "ns-resize", style: { bottom: -HANDLE_SIZE / 2, left: 14, right: 14, height: HANDLE_SIZE } },
  { dir: "e", cursor: "ew-resize", style: { right: -HANDLE_SIZE / 2, top: 14, bottom: 14, width: HANDLE_SIZE } },
  { dir: "w", cursor: "ew-resize", style: { left: -HANDLE_SIZE / 2, top: 14, bottom: 14, width: HANDLE_SIZE } },
  { dir: "ne", cursor: "nesw-resize", style: { top: -CORNER_SIZE / 2, right: -CORNER_SIZE / 2, width: CORNER_SIZE, height: CORNER_SIZE } },
  { dir: "nw", cursor: "nwse-resize", style: { top: -CORNER_SIZE / 2, left: -CORNER_SIZE / 2, width: CORNER_SIZE, height: CORNER_SIZE } },
  { dir: "se", cursor: "nwse-resize", style: { bottom: -CORNER_SIZE / 2, right: -CORNER_SIZE / 2, width: CORNER_SIZE, height: CORNER_SIZE } },
  { dir: "sw", cursor: "nesw-resize", style: { bottom: -CORNER_SIZE / 2, left: -CORNER_SIZE / 2, width: CORNER_SIZE, height: CORNER_SIZE } },
];

function computeDefaultRect(): Rect {
  const vw = window.innerWidth;
  // Centre within the usable band above the dock, not the full viewport —
  // otherwise the window sits visibly low, closer to the dock than the top.
  const usableHeight = window.innerHeight - DOCK_RESERVE;
  const width = Math.max(Math.round(vw / 2), MIN_WIDTH);
  const height = Math.max(Math.round(usableHeight * 0.82), MIN_HEIGHT);
  return {
    width,
    height,
    left: Math.round((vw - width) / 2),
    top: Math.round((usableHeight - height) / 2),
  };
}

// Tracks a drag/resize gesture with plain pointer events (rather than
// framer-motion's transform-based drag) so resizing can move the top/left
// edges, not just grow from the bottom-right corner.
function trackPointer(
  startEvent: React.PointerEvent,
  onMove: (dx: number, dy: number) => void,
  cursor: string
) {
  startEvent.preventDefault();
  const startX = startEvent.clientX;
  const startY = startEvent.clientY;
  const prevUserSelect = document.body.style.userSelect;
  const prevCursor = document.body.style.cursor;
  document.body.style.userSelect = "none";
  document.body.style.cursor = cursor;

  const handleMove = (e: PointerEvent) => {
    onMove(e.clientX - startX, e.clientY - startY);
  };
  const handleUp = () => {
    document.body.style.userSelect = prevUserSelect;
    document.body.style.cursor = prevCursor;
    document.removeEventListener("pointermove", handleMove);
    document.removeEventListener("pointerup", handleUp);
  };
  document.addEventListener("pointermove", handleMove);
  document.addEventListener("pointerup", handleUp);
}

export default function NotesModal({ cookie, onClose }: NotesModalProps) {
  const [defaultRect] = useState<Rect>(computeDefaultRect);
  const [rect, setRect] = useState<Rect>(defaultRect);
  const [isMaximized, setIsMaximized] = useState(false);

  const toggleMaximized = () => {
    if (isMaximized) {
      setRect(defaultRect);
      setIsMaximized(false);
    } else {
      setRect({
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight - DOCK_RESERVE,
      });
      setIsMaximized(true);
    }
  };

  const startMove = (e: React.PointerEvent) => {
    if (isMaximized) return;
    const startRect = rect;
    trackPointer(
      e,
      (dx, dy) => {
        const left = Math.min(Math.max(startRect.left + dx, 0), window.innerWidth - startRect.width);
        const top = Math.min(Math.max(startRect.top + dy, 0), window.innerHeight - startRect.height);
        setRect({ ...startRect, left, top });
      },
      "grabbing"
    );
  };

  const startResize = (dir: HandleDir, cursor: string) => (e: React.PointerEvent) => {
    const startRect = rect;
    const rightEdge = startRect.left + startRect.width;
    const bottomEdge = startRect.top + startRect.height;

    trackPointer(
      e,
      (dx, dy) => {
        let { top, left, width, height } = startRect;

        if (dir.includes("e")) {
          width = Math.min(Math.max(startRect.width + dx, MIN_WIDTH), window.innerWidth - startRect.left);
        }
        if (dir.includes("s")) {
          height = Math.min(Math.max(startRect.height + dy, MIN_HEIGHT), window.innerHeight - startRect.top);
        }
        if (dir.includes("w")) {
          width = Math.min(Math.max(startRect.width - dx, MIN_WIDTH), rightEdge);
          left = rightEdge - width;
        }
        if (dir.includes("n")) {
          height = Math.min(Math.max(startRect.height - dy, MIN_HEIGHT), bottomEdge);
          top = bottomEdge - height;
        }

        setRect({ top, left, width, height });
      },
      cursor
    );
  };

  return (
    <NotesWindowFrame style={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height }}>
      {!isMaximized &&
        HANDLES.map(({ dir, cursor, style }) => (
          <ResizeHandle
            key={dir}
            style={{ ...style, cursor }}
            onPointerDown={startResize(dir, cursor)}
          />
        ))}
      <NotesWindowInner>
        <ModalHeader onPointerDown={startMove} style={{ cursor: isMaximized ? "default" : "grab" }}>
          <Dot onClick={onClose} />
          <Dot />
          <Dot onClick={toggleMaximized} />
          <ModalTitle>notes</ModalTitle>
        </ModalHeader>
        <NotesBody>
          <NotesContent cookie={cookie} />
        </NotesBody>
      </NotesWindowInner>
    </NotesWindowFrame>
  );
}
