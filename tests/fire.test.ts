import test from "node:test";
import assert from "node:assert/strict";
import { advance, devices, nextAction, start, trigger, type Action } from "../src/features/fire/scenario.ts";

test("two independent signals, deterministic replay and restart", () => {
  const commands = devices.flatMap(d =>
    ([trigger(d), "Acknowledge", "Clear input", "Reset panel"] as Action[]).map(action => ({ id: d.id, action })));
  const initial = start();
  const result = commands.reduce(advance, initial);
  assert.deepEqual(result.stages, { "MCP-01": "Restored", "SD-02": "Restored" });
  assert.equal(result.events.length, 8);
  assert.ok(result.events.every(e => e.accepted));
  assert.deepEqual(result, commands.reduce(advance, start()));
  assert.deepEqual(initial, start());
  assert.equal(nextAction(devices[0], "Restored"), null);
});

test("a premature reset leaves both active signals intact and explains recovery", () => {
  const active = devices.reduce((s,d) => advance(s,{ id:d.id, action:trigger(d) }), start());
  const attempt = advance(active, { id:"SD-02", action:"Reset panel" });
  assert.deepEqual(attempt.stages, { "MCP-01":"Active", "SD-02":"Active" });
  assert.equal(attempt.events[2].accepted, false);
  assert.match(attempt.events[2].message, /Acknowledge/);
});

test("only the expected action changes each stage, including after completion", () => {
  const actions: Action[] = ["Trigger alarm", "Inject fault", "Acknowledge", "Clear input", "Reset panel"];
  for (const d of devices) {
    let state = start();
    for (const expected of [trigger(d), "Acknowledge", "Clear input", "Reset panel", null] as const) {
      for (const action of actions) {
        const result = advance(state, { id:d.id, action });
        assert.equal(result.events.at(-1)?.accepted, action === expected);
        if (action !== expected) assert.deepEqual(result.stages, state.stages);
      }
      if (expected) state = advance(state, { id:d.id, action:expected });
    }
  }
});
