import styled from "styled-components";

// Outer frame: positioned/sized by NotesModal's own drag/resize logic, fixed
// to the real viewport. Deliberately has no overflow/border-radius so the
// resize handles can sit half-outside its edges and stay clickable.
export const NotesWindowFrame = styled.div`
  position: fixed;
  z-index: 3500;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica,
    Arial, sans-serif;
`;

// Inner box: the actual visible window chrome, clipped to rounded corners.
export const NotesWindowInner = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const ResizeHandle = styled.div`
  position: absolute;
  z-index: 10;
`;

// Fills the scrollable body's full height so NotesFooterGroup's auto margin
// has slack to push into — otherwise short recipes leave the method/credit
// block sitting high up instead of flush with longer recipes' bottom edge.
export const NotesColumn = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
`;

// Method (and credit, if present) stay pinned to the bottom of NotesColumn
// regardless of how little content precedes them, so every recipe's footer
// lands at the same height.
export const NotesFooterGroup = styled.div`
  margin-top: auto;
`;

export const NotesBody = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 4px 20px 20px 20px;
  background-color: #ffffff;
  text-align: left;
`;

export const NotesTimestamp = styled.div`
  font-size: 11px;
  color: #8e8e93;
  text-align: center;
  margin: 0 0 14px 0;
`;

export const NotesCookieName = styled.h2`
  font-size: 21px;
  font-weight: 700;
  color: #1c1c1e;
  margin: 0 0 4px 0;
  line-height: 1.25;
`;

export const NotesYield = styled.div`
  font-size: 12px;
  color: #8e8e93;
  margin: 0 0 16px 0;
`;

export const NotesSection = styled.div`
  margin: 0 0 18px 0;
`;

export const NotesHeading = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: #1c1c1e;
  margin: 0 0 9px 0;
  line-height: 1.3;
`;

export const IngredientGroup = styled.div`
  margin: 0 0 12px 0;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const NotesSubHeading = styled.h4`
  font-size: 12px;
  font-weight: 700;
  color: #8e8e93;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin: 0 0 5px 0;
`;

export const IngredientsList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

export const IngredientItem = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #1c1c1e;
  line-height: 1.5;
  padding: 2px 0;

  &::before {
    content: "";
    flex: none;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    border: 1.5px solid #c7c7cc;
  }
`;

export const MethodList = styled.ol`
  margin: 0;
  padding: 0 0 0 20px;
  font-size: 13px;
  color: #1c1c1e;
  line-height: 1.6;
`;

export const MethodItem = styled.li`
  padding: 2px 0;
`;

export const NotesCredit = styled.div`
  margin: 18px 0 0 0;
  padding-top: 12px;
  border-top: 1px solid #eee;
  font-size: 12px;
  font-style: italic;
  color: #8e8e93;
  line-height: 1.5;
`;
