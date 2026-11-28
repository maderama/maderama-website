import styled from "styled-components";
import { SheetBody } from "./MobileSheet.styles";

export const NoteSheetBody = styled(SheetBody)`
  text-align: left;
`;

export const NoteNavBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px 0;
  flex: none;
`;

export const NoteNavGroup = styled.div`
  display: flex;
  gap: 10px;
`;

export const NoteNavButton = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: #f2f2f2;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  color: #1c1c1e;
  cursor: pointer;
`;

export const NoteToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px calc(10px + env(safe-area-inset-bottom));
  border-top: 1px solid #eee;
  flex: none;
`;

export const NoteToolbarGroup = styled.div`
  display: flex;
  gap: 10px;
`;

export const NoteToolbarButton = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: #f2f2f2;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  color: #1c1c1e;
  cursor: pointer;
`;
