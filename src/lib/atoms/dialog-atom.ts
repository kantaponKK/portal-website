import { atom } from "jotai";
import { ReactNode } from "react";
import { DialogProps } from "@mui/material";

interface CustomDialogState {
  open: boolean;
  // title?: string;
  content?: ReactNode;
  maxWidth?: DialogProps["maxWidth"]; // Allow xs | sm | md | lg | xl
  // action?: string;
  // onConfirm?: () => void; // Action for confirm button
  // onReject?: () => void;  // Action for reject button
  // disabled?: boolean;     // Disable confirm button
}

export const dialogAtom = atom<CustomDialogState>({
  open: false,
  maxWidth: "md", // Default size
});

// export const openDialogAtom = atom(
//   null,
//   (_get, set, { title, content, maxWidth, action, onConfirm, onReject, disabled }: Omit<CustomDialogState, "open">) => {
//     set(dialogAtom, { open: true, title, content, maxWidth, action, onConfirm, onReject, disabled });
//   }
// );
export const openDialogAtom = atom(
  null,
  (_get, set, { content, maxWidth }: Omit<CustomDialogState, "open">) => {
    set(dialogAtom, { open: true, content, maxWidth });
  }
);

export const closeDialogAtom = atom(null, (_get, set) => {
  set(dialogAtom, { open: false });
});

// Separate atom to control disabled state
export const disabledAtom = atom(false);

// Action to set disabled state directly (true or false)
export const setDialogActionButtonDisabledAtom = atom(
  null,
  (_get, set, disabled: boolean) => {
    set(disabledAtom, (prev) => {
      // Force state update even if it's the same value
      if (prev !== disabled) {
        return disabled;
      }
      return !prev; // Force toggle if the value is the same
    });
    set(dialogAtom, (prev) => ({ ...prev, disabled }));
  }
);