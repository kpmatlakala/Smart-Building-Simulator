export type LessonQuestion = "source" | "meaning" | "boundary";

export type LessonAnswer = {
  question: LessonQuestion;
  answer: string;
};

export type LessonState = {
  correct: Record<LessonQuestion, boolean>;
  feedback: Record<LessonQuestion, string>;
  correctCount: number;
};

const expected = {
  source: ["reception", "mcp 01", "fire alarm"],
  meaning: ["alarm", "activated", "fault", "attention"],
  boundary: ["bms", "reports", "fire panel", "controls"],
} satisfies Record<LessonQuestion, string[]>;

export function createLessonState(): LessonState {
  return {
    correct: { source: false, meaning: false, boundary: false },
    feedback: {
      source: "",
      meaning: "",
      boundary: "",
    },
    correctCount: 0,
  };
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function isAnswerCorrect(question: LessonQuestion, answer: string): boolean {
  const normalized = normalize(answer);
  if (question === "source") {
    return expected.source.every((term) => normalized.includes(term));
  }
  if (question === "meaning") {
    return ["alarm", "activated"].every((term) => normalized.includes(term))
      && ["fault", "attention"].every((term) => normalized.includes(term));
  }
  return ["bms", "reports"].every((term) => normalized.includes(term))
    && ["fire panel", "controls"].every((term) => normalized.includes(term));
}

export function answerLesson(state: LessonState, lessonAnswer: LessonAnswer): LessonState {
  const correct = isAnswerCorrect(lessonAnswer.question, lessonAnswer.answer);
  const feedback = {
    source: "Identify the room and device, then name the system that originated the event.",
    meaning: "Explain that an alarm indicates activation and a fault indicates a detector or circuit needs attention.",
    boundary: "Explain that the BMS reports the event, while the local fire panel controls the fire system.",
  }[lessonAnswer.question];

  const wasCorrect = state.correct[lessonAnswer.question];
  return {
    correct: { ...state.correct, [lessonAnswer.question]: correct },
    feedback: {
      ...state.feedback,
      [lessonAnswer.question]: correct
        ? "Correct. " + feedback
        : "Not yet correct. " + feedback,
    },
    correctCount: state.correctCount - (wasCorrect ? 1 : 0) + (correct ? 1 : 0),
  };
}

export function lessonIsComplete(state: LessonState): boolean {
  return state.correctCount === 3
    && Object.values(state.correct).every(Boolean);
}
