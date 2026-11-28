import { ReactNode } from "react";
import { SheetBackdrop, SheetPanel } from "./MobileSheet.styles";
import {
  NoteNavBar,
  NoteNavGroup,
  NoteNavButton,
  NoteToolbar,
  NoteToolbarGroup,
  NoteToolbarButton,
  NoteSheetBody,
} from "./NotesSheet.styles";

type NotesSheetProps = {
  onClose: () => void;
  children: ReactNode;
};

// Full-screen sheet styled after the iOS Notes app's single-note view: just a
// back chevron + share/ellipsis in the nav bar (no title bar — the note's
// title is the first bold line of the content itself, not separate chrome),
// plus the decorative bottom editing toolbar Notes shows.
export default function NotesSheet({ onClose, children }: NotesSheetProps) {
  return (
    <SheetBackdrop
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <SheetPanel
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 32 }}
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
      >
        <NoteNavBar>
          <NoteNavButton onClick={onClose} aria-label="Back">
            ‹
          </NoteNavButton>
          <NoteNavGroup>
            <NoteNavButton aria-label="Share">↑</NoteNavButton>
            <NoteNavButton aria-label="More">⋯</NoteNavButton>
          </NoteNavGroup>
        </NoteNavBar>
        <NoteSheetBody>{children}</NoteSheetBody>
        <NoteToolbar>
          <NoteToolbarGroup>
            <NoteToolbarButton aria-label="Checklist">☑</NoteToolbarButton>
            <NoteToolbarButton aria-label="Attach">📎</NoteToolbarButton>
            <NoteToolbarButton aria-label="Markup">✎</NoteToolbarButton>
          </NoteToolbarGroup>
          <NoteToolbarButton aria-label="New note">🖉</NoteToolbarButton>
        </NoteToolbar>
      </SheetPanel>
    </SheetBackdrop>
  );
}
