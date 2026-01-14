import { atom } from "jotai";

interface RegisterSession {
  sessionId: string;
  sessionToken: string;
  email: string;
  ref: string;
  url?: string;
}

// Function to get initial state from localStorage
const getInitialSession = (): RegisterSession | null => {
  if (typeof window !== "undefined") {
    const savedSession = localStorage.getItem("registerSession");
    return savedSession ? JSON.parse(savedSession) : null;
  }
  return null;
};

// Atom with initial state from localStorage
export const registerSessionAtom = atom<RegisterSession | null>(getInitialSession());
