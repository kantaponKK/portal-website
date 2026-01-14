import { atom } from "jotai";

interface SnackbarState {
  open: boolean;
  message: string;
  severity?: "success" | "error" | "warning" | "info";
}

export const snackbarAtom = atom<SnackbarState>({
  open: false,
  message: "",
  severity: "info",
});

// export const showSnackbarAtom = atom(
//   null,
//   (_get, set, { message, severity = "info" }: Omit<SnackbarState, "open">) => {
//     set(snackbarAtom, { open: true, message, severity });
//   }
// );
export const showSnackbarAtom = atom(
  null,
  async (_get, set, { message, severity = "info" }: Omit<SnackbarState, "open">) => {
    // Close snackbar first
    set(snackbarAtom, (prev) => ({ ...prev, open: false }));

    // Small delay to trigger re-render
    await new Promise((resolve) => setTimeout(resolve, 50));

    // Show snackbar with new message
    set(snackbarAtom, { open: true, message, severity });
  }
);

export const closeSnackbarAtom = atom(null, (_get, set) => {
  set(snackbarAtom, (prev) => ({ ...prev, open: false }));
});