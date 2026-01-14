import { atom } from "recoil";

export interface SnackBarNotification {
  serverity: "success" | "error" | "warning" | "info",
  message: string,
}
export const snackBarState = atom<SnackBarNotification | null>({
  key: "customsnackBarState",
  default: null,
});
