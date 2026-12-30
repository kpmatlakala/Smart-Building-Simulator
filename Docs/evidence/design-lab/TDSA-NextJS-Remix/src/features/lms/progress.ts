"use client";

import { useSyncExternalStore } from "react";
import { createLessonState, type LessonState } from "./lesson-00-01";

const key = "tdsa.lesson.00.01";
const initial = createLessonState();
const questions = ["source", "meaning", "boundary"] as const;
let memory: LessonState | undefined;

function read(): LessonState {
  if (memory) return memory;
  try {
    const stored = JSON.parse(sessionStorage.getItem(key) || "null");
    if (
      questions.every(
        (q) =>
          typeof stored?.correct?.[q] === "boolean" &&
          typeof stored?.feedback?.[q] === "string",
      )
    ) {
      memory = {
        correct: stored.correct,
        feedback: stored.feedback,
        correctCount: questions.filter((q) => stored.correct[q]).length,
      };
    }
  } catch {
    /* Missing or blocked storage still allows practice. */
  }
  return memory ?? initial;
}

function subscribe(update: () => void) {
  window.addEventListener(key, update);
  return () => window.removeEventListener(key, update);
}

export function useProgress() {
  return useSyncExternalStore(subscribe, read, () => initial);
}

export function saveProgress(state: LessonState) {
  memory = state;
  try {
    sessionStorage.setItem(key, JSON.stringify(state));
  } catch {
    /* Keep the in-memory copy for client-side navigation. */
  }
  window.dispatchEvent(new Event(key));
}
