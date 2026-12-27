import assert from "node:assert/strict";
import test from "node:test";
import { canInspect, transitionTask } from "../src/features/simulator/task.ts";

test("inspection requires a finite in-range distance and line of sight", () => {
  assert.equal(canInspect(2.7, true, 2.7), true);
  for (const distance of [2.71, -1, NaN, Infinity]) assert.equal(canInspect(distance, true, 2.7), false);
  assert.equal(canInspect(1, false, 2.7), false);
});
test("scene cannot complete before an eligible inspection", () => {
  assert.equal(transitionTask("find", { type: "complete" }), "find");
  assert.equal(transitionTask("find", { type: "inspect", eligible: false, source: "scene" }), "find");
  const inspecting = transitionTask("find", { type: "inspect", eligible: true, source: "scene" });
  assert.equal(transitionTask(inspecting, { type: "complete" }), "complete");
});
test("text alternative has the same completion outcome without spatial access", () => {
  const inspecting = transitionTask("find", { type: "inspect", eligible: false, source: "text" });
  assert.equal(inspecting, "inspecting");
  assert.equal(transitionTask(inspecting, { type: "close" }), "find");
  assert.equal(transitionTask(inspecting, { type: "complete" }), "complete");
});
test("completion is stable until reset and reset works in every state", () => {
  assert.equal(transitionTask("complete", { type: "inspect", eligible: true, source: "scene" }), "complete");
  for (const state of ["find", "inspecting", "complete"] as const) assert.equal(transitionTask(state, { type: "reset" }), "find");
});
