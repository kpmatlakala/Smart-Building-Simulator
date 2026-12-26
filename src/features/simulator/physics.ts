import { Ray, Vector3 } from "three";
import { Capsule } from "three/addons/math/Capsule.js";
import type { Octree } from "three/addons/math/Octree.js";
import type { EnvironmentConfig } from "./config";

export class CharacterController {
  readonly capsule = new Capsule();
  readonly feet = new Vector3();
  readonly velocity = new Vector3();
  grounded = false;
  private readonly delta = new Vector3();
  private world: Octree;
  private config: EnvironmentConfig;
  constructor(world: Octree, config: EnvironmentConfig) { this.world = world; this.config = config; this.reset(); }
  reset() {
    this.feet.set(...this.config.spawn);
    this.capsule.set(this.feet.clone().add(new Vector3(0, 0.3, 0)), this.feet.clone().add(new Vector3(0, 1.4, 0)), 0.3);
    this.velocity.set(0, 0, 0); this.grounded = false;
  }
  step(x: number, z: number, running: boolean, elapsed: number) {
    const dt = Math.min(Math.max(elapsed, 0), 0.05);
    const count = Math.max(1, Math.ceil(dt / (1 / 120)));
    const speed = running ? 4.5 : 2.4;
    this.velocity.x = x * speed; this.velocity.z = z * speed;
    for (let i = 0; i < count; i++) {
      const sub = dt / count;
      this.velocity.y -= 28 * sub;
      this.delta.copy(this.velocity).multiplyScalar(sub);
      this.capsule.translate(this.delta);
      this.grounded = false;
      // Iterate to settle corners / floor and wall contacts in the same step.
      for (let j = 0; j < 4; j++) {
        const hit = this.world.capsuleIntersect(this.capsule);
        if (!hit) break;
        this.grounded ||= hit.normal.y > 0.5;
        const inward = this.velocity.dot(hit.normal);
        if (inward < 0) this.velocity.addScaledVector(hit.normal, -inward);
        this.capsule.translate(hit.normal.multiplyScalar(hit.depth + 0.00001));
      }
    }
    this.feet.copy(this.capsule.start); this.feet.y -= this.capsule.radius;
    const bounds = this.config.bounds;
    if (!Number.isFinite(this.feet.lengthSq()) || this.feet.y < bounds.minY || Math.abs(this.feet.x) > bounds.x || Math.abs(this.feet.z) > bounds.z) this.reset();
  }
}

export function hasLineOfSight(world: Octree, origin: Vector3, target: Vector3) {
  const direction = target.clone().sub(origin);
  const distance = direction.length();
  const hit = world.rayIntersect(new Ray(origin, direction.normalize()));
  return !hit || hit.distance >= distance - 0.08;
}

export function cameraDistance(world: Octree, target: Vector3, direction: Vector3, desired: number) {
  let distance = desired;
  // Five rays approximate the camera near-plane clearance, not only its centre.
  for (const [x, y] of [[0, 0], [-0.16, 0], [0.16, 0], [0, -0.16], [0, 0.16]]) {
    const origin = target.clone().add(new Vector3(x, y, 0));
    const hit = world.rayIntersect(new Ray(origin, direction));
    if (hit) distance = Math.min(distance, Math.max(0.25, hit.distance - 0.22));
  }
  return distance;
}
