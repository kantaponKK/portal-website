import { atom } from "recoil";

export const isLoading = atom<boolean>({
  key: 'customisLoading',
  default: false,
})