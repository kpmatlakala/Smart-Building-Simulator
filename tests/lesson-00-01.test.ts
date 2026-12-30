import assert from "node:assert/strict";
import test from "node:test";
import {
  answerLesson,
  createLessonState,
  lessonIsComplete,
  type LessonAnswer,
} from "../src/features/lms/lesson-00-01.ts";

test("Lesson 00.01 requires the source room, alarm/fault distinction and monitoring boundary", () => {
  const answers: Record<LessonAnswer["question"], string> = {
    source: "Reception · MCP-01 · fire alarm",
    meaning: "Alarm means the call point was activated; fault means the detector needs attention",
    boundary: "The BMS reports the event, while the local fire panel controls the fire system",
  };

  let state = createLessonState();
  for (const question of ["source", "meaning", "boundary"] as const) {
    state = answerLesson(state, { question, answer: answers[question] });
  }

  assert.equal(lessonIsComplete(state), true);
  assert.equal(state.correctCount, 3);
});

test("incorrect answers explain feedback and allow retry without granting completion", () => {
  let state = createLessonState();
  state = answerLesson(state, { question: "source", answer: "Server room · SD-02 · BMS" });
  assert.equal(state.correctCount, 0);
  assert.match(state.feedback.source, /identify the room/i);
  assert.equal(lessonIsComplete(state), false);

  state = answerLesson(state, { question: "source", answer: "Reception · MCP-01 · fire alarm" });
  assert.equal(state.correctCount, 1);
  assert.match(state.feedback.source, /correct/i);
  assert.equal(lessonIsComplete(state), false);
});

test("lesson completion is only derived from all three correct answers", () => {
  const state = createLessonState();
  assert.equal(lessonIsComplete(state), false);
  assert.deepEqual(state.correct, { source: false, meaning: false, boundary: false });
});
