import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { Octree } from "three/addons/math/Octree.js";
import { Vector3 } from "three";
import { parseEnvironment } from "../src/features/simulator/config.ts";
import { createSolids } from "../src/features/simulator/solids.ts";
import { cameraDistance, CharacterController, hasLineOfSight } from "../src/features/simulator/physics.ts";

const config = parseEnvironment(JSON.parse(readFileSync(new URL("../public/simulator/hall.json", import.meta.url), "utf8")));
const world = new Octree().fromGraphNode(createSolids(config).root);
function advance(player: CharacterController, x: number, z: number, seconds: number, run = false) {
  for (let i = 0; i < seconds * 120; i++) player.step(x, z, run, 1 / 120);
}
test("spawn settles on the floor and remains grounded", () => {
  const player = new CharacterController(world, config);
  advance(player, 0, 0, 2);
  assert.ok(Math.abs(player.feet.y) < 0.001); assert.equal(player.grounded, true);
});
test("wall stops a running capsule and the doorway permits passage", () => {
  const player = new CharacterController(world, config);
  advance(player, 1, 0, 3, true);
  assert.ok(player.feet.x <= 3.59 && player.feet.x > 3.5);
  player.reset();
  advance(player, 0, -1, 2.5);
  advance(player, 1, 0, 2.2);
  assert.ok(player.feet.x > 4.5, "capsule clears the 2.2 m doorway");
});
test("there is an unobstructed spawn-to-station route and the station is solid", () => {
  const player = new CharacterController(world, config);
  advance(player, 0, -1, 4.1);
  const eye = player.feet.clone().add(new Vector3(0, 1.25, 0));
  assert.ok(hasLineOfSight(world, eye, new Vector3(0, 1.2, -5.44)));
  advance(player, 0, -1, 5, true);
  assert.ok(player.feet.z >= -5.201 && player.feet.z < -5.19);
});
test("line of sight and camera arm respect the lab wall", () => {
  assert.equal(hasLineOfSight(world, new Vector3(0, 1.25, 6), new Vector3(8, 1.25, 6)), false);
  assert.ok(cameraDistance(world, new Vector3(3, 1.25, 6), new Vector3(1, 0, 0), 4) < 1);
});
test("run is faster; huge frame deltas are capped; out-of-bounds returns to spawn", () => {
  const walker = new CharacterController(world, config), runner = new CharacterController(world, config);
  advance(walker, 0, -1, 1); advance(runner, 0, -1, 1, true);
  assert.ok(runner.feet.z < walker.feet.z - 1.5);
  walker.step(0, -1, true, 1000); assert.ok(walker.feet.z > 2.5);
  walker.capsule.translate(new Vector3(0, -50, 0)); walker.step(0, 0, false, 1 / 60);
  assert.ok(walker.feet.distanceTo(new Vector3(...config.spawn)) < 0.001);
});
test("environment parsing rejects malformed collision data", () => {
  assert.throws(() => parseEnvironment({ ...config, spawn: [1, 2] }));
  assert.throws(() => parseEnvironment({ ...config, blocks: [{ id: "bad", size: [-1, 1, 1], position: [0, 0, 0], color: 1 }] }));
});
