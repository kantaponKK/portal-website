"use client";

import { useAtom } from "jotai";
import { Dialog, Fade } from "@mui/material";
import { closeDialogAtom, dialogAtom } from "@/lib/atoms/dialog-atom";

export default function CustomDialog() {
  const [dialog] = useAtom(dialogAtom);
  const [, closeDialog] = useAtom(closeDialogAtom);

  return (
    <Dialog
      open={dialog.open}
      onClose={closeDialog}
      fullWidth
      maxWidth={dialog.maxWidth}
      PaperProps={{
        style: {
          backgroundColor: "#080740",
          borderRadius: "16px", // Set border-radius here
        },
      }}
    >
      {dialog.content}
    </Dialog>
  );
}
