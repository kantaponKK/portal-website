import { atom } from "recoil";

export const isLoadingPriority = atom<number>({
  key: 'customisLoadingPriority',
  default: 10,
})