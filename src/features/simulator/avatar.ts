import {
  AnimationClip, AnimationMixer, Color, CylinderGeometry, Group,
  Mesh, MeshStandardMaterial, NumberKeyframeTrack, SphereGeometry,
  type AnimationAction,
} from "three";
import { AVATARS, type AvatarId } from "./config";

// Original articulated mannequins; no third-party character or animation data.
export function createAvatar(id: AvatarId) {
  const definition = AVATARS.find((avatar) => avatar.id === id) ?? AVATARS[0];
  const root = new Group();
  const suit = new MeshStandardMaterial({ color: definition.color, roughness: 0.8 });
  const dark = new MeshStandardMaterial({ color: 0x183741, roughness: 0.75 });
  const visor = new MeshStandardMaterial({ color: new Color(0xd3f7fa), metalness: 0.4, roughness: 0.2 });
  const body = new Group(); body.name = "Body"; body.position.y = 0.9; root.add(body);
  const torso = new Mesh(new CylinderGeometry(0.22, 0.19, 0.5, 10), suit);
  torso.position.y = 0.3; body.add(torso);
  const head = new Mesh(new SphereGeometry(0.19, 12, 8), visor);
  head.position.y = 0.72; body.add(head);
  const limbs: Record<string, Group> = {};
  for (const side of [-1, 1]) {
    for (const kind of ["Arm", "Leg"]) {
      const name = (side < 0 ? "Left" : "Right") + kind;
      const pivot = new Group(); pivot.name = name;
      pivot.position.set(side * (kind === "Arm" ? 0.3 : 0.12), kind === "Arm" ? 0.5 : 0.04, 0);
      const limb = new Mesh(new CylinderGeometry(0.075, 0.065, kind === "Arm" ? 0.52 : 0.78, 8), kind === "Arm" ? suit : dark);
      limb.position.y = kind === "Arm" ? -0.23 : -0.37;
      pivot.add(limb); body.add(pivot); limbs[name] = pivot;
    }
  }
  const clips = [
    new AnimationClip("Idle", 2, [new NumberKeyframeTrack("Body.position[y]", [0, 1, 2], [0.9, 0.915, 0.9])]),
    ...([{ name: "Walking", duration: 0.85, angle: 0.48 }, { name: "Running", duration: 0.52, angle: 0.85 }]).map(({ name, duration, angle }) =>
      new AnimationClip(name, duration, Object.keys(limbs).map((limb) => {
        const sign = limb === "LeftArm" || limb === "RightLeg" ? 1 : -1;
        return new NumberKeyframeTrack(limb + ".rotation[x]", [0, duration / 2, duration], [angle * sign, -angle * sign, angle * sign]);
      })),
    ),
  ];
  const mixer = new AnimationMixer(root);
  const actions = new Map<string, AnimationAction>(clips.map((clip) => [clip.name, mixer.clipAction(clip)]));
  let current = actions.get("Idle")!;
  current.play();
  return {
    root, mixer,
    animate(name: "Idle" | "Walking" | "Running", speedRatio = 1) {
      const next = actions.get(name)!;
      next.timeScale = speedRatio;
      if (next !== current) { next.reset().play().crossFadeFrom(current, 0.18, false); current = next; }
    },
    dispose() { mixer.stopAllAction(); mixer.uncacheRoot(root); },
  };
}
