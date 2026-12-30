import {
  ACESFilmicToneMapping, Color, DirectionalLight, HemisphereLight,
  PerspectiveCamera, Scene, Vector3, WebGLRenderer,
} from "three";
import { loadCharacter, type Character } from "../characters/character";
import { loadTdsaWorld } from "../environment/tdsa-world";
import { roomAt } from "../environment/rooms";
import { interactionsFor, nearestInteraction } from "../interactions/registry";
import { disposeObject } from "../characters/assets";
import { createWorld } from "./world";
import { cameraDistance, CharacterController, hasLineOfSight } from "./physics";
import { canInspect } from "./task";
import { AVATARS, parseEnvironment, type AvatarId, type EnvironmentConfig, type EnvironmentId } from "./config";

export type Snapshot = {
  position: [number, number, number]; animation: string; eligible: boolean;
  distance: number; fps: number; grounded: boolean;
  location?:string;interactionId?:string;interactionLabel?:string;drawCalls?:number;triangles?:number;renderScale?:number;shadows?:boolean;characterSource?:string;
};
type Callbacks = {
  progress: (value: number) => void;
  ready: (seconds: number) => void;
  error: (message: string) => void;
  snapshot: (state: Snapshot) => void;
  inspect: (id?:string) => void;
};
export type Runtime = {
  setFirstPerson: (enabled: boolean) => void;
  setMove: (x: number, y: number) => void;
  setRun: (value: boolean) => void;
  setPaused: (value: boolean) => void;
  reset: () => void; resetView: () => void; dispose: () => void;
};

function disposeScene(scene:Scene){disposeObject(scene);}

export function createRuntime(canvas: HTMLCanvasElement, avatarId: AvatarId, cb: Callbacks, environment:EnvironmentId="tdsa"): Runtime {
  let renderer: WebGLRenderer | undefined, disposed = false, frame = 0;
  let character: CharacterController | undefined;
  let avatar: Character | undefined;
  let paused = false, running = false, moveX = 0, moveY = 0;
  let firstPerson = false;
  // Stable horizon independent of the walking animation. A provisional 11 cm
  // crown-to-eye offset avoids transferring avatar head bob to the learner.
  const eyeHeight = (AVATARS.find(a => a.id === avatarId)?.height ?? 1.72) - 0.11;
  let yaw = 0, pitch = 0.23, lastTime = 0, reportTime = 0;
  let config: EnvironmentConfig;
  let eligible = false;
  let activeInteraction:string|undefined;
  const keys = new Set<string>();
  const abort = new AbortController();
  const scene = new Scene();
  const camera = new PerspectiveCamera(55, 1, 0.08, 100);
  const target = new Vector3(), offset = new Vector3(), previous = new Vector3();
  const direction = new Vector3();
  const startTime = performance.now();
  let look: { id: number; x: number; y: number } | undefined;
  const clear = () => { keys.clear(); moveX = 0; moveY = 0; running = false; look = undefined; };
  const resetView = () => {
    if (!config) return;
    yaw = config.camera.yaw; pitch = firstPerson ? 0 : config.camera.pitch;
    if (character) {
      target.copy(character.feet).add(new Vector3(0, 1.25, 0));
      camera.position.copy(target).add(new Vector3(Math.sin(yaw) * config.camera.distance, 1, Math.cos(yaw) * config.camera.distance));
      camera.lookAt(target);
    }
  };
  const runtime: Runtime = {
    setFirstPerson(enabled) {
      if (enabled === firstPerson) return;
      firstPerson = enabled;
      pitch = firstPerson ? 0 : config?.camera.pitch ?? 0.16;
      camera.near = firstPerson ? 0.035 : 0.08;
      camera.updateProjectionMatrix();
    },
    setMove(x, y) { moveX = x; moveY = y; },
    setRun(value) { running = value; },
    setPaused(value) { paused = value; clear(); character?.velocity.set(0,0,0); lastTime = 0; },
    reset() { clear(); character?.reset(); resetView(); },
    resetView,
    dispose() {
      disposed = true; abort.abort(); cancelAnimationFrame(frame); clear();
      observer.disconnect(); avatar?.dispose(); disposeScene(scene); scene.clear();
      // Next.js Activity can retain this canvas while disconnecting effects.
      // Dispose GPU resources, but leave its reusable context intact.
      renderer?.dispose();
    },
  };
  const on = <K extends keyof WindowEventMap>(name: K, handler: (event: WindowEventMap[K]) => void) =>
    window.addEventListener(name, handler, { signal: abort.signal });
  on("keydown", (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey || document.activeElement?.closest("button, a, input, textarea, select, summary, [role=dialog]")) return;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(event.code)) event.preventDefault();
    if (event.code === "KeyE" && !event.repeat && !paused) cb.inspect(activeInteraction);
    keys.add(event.code);
  });
  on("keyup", (event) => keys.delete(event.code));
  on("blur", clear);
  document.addEventListener("visibilitychange", () => { clear(); lastTime = 0; }, { signal: abort.signal });
  canvas.addEventListener("pointerdown", (event) => {
    if (paused || look || (event.pointerType === "mouse" && event.button !== 0)) return;
    canvas.focus({ preventScroll: true }); canvas.setPointerCapture(event.pointerId);
    look = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }, { signal: abort.signal });
  canvas.addEventListener("pointermove", (event) => {
    if (!look || event.pointerId !== look.id) return;
    yaw -= (event.clientX - look.x) * 0.006;
    const vertical = pitch + (event.clientY - look.y) * 0.004;
    pitch = firstPerson ? Math.max(-1.38, Math.min(1.38, vertical)) : Math.max(-0.12, Math.min(0.9, vertical));
    look.x = event.clientX; look.y = event.clientY;
  }, { signal: abort.signal });
  const release = (event: PointerEvent) => { if (look?.id === event.pointerId) look = undefined; };
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"] as const) {
    canvas.addEventListener(name, release, { signal: abort.signal });
  }
  canvas.addEventListener("webglcontextlost", (event) => {
    if (disposed) return;
    event.preventDefault(); paused = true; clear();
    cb.error("The graphics context was interrupted. Retry to rebuild the scene, or use the text orientation.");
  }, { signal: abort.signal });
  const observer = new ResizeObserver(() => {
    if (!renderer) return;
    const rect = canvas.getBoundingClientRect();
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / Math.max(rect.height, 1); camera.updateProjectionMatrix();
  });
  observer.observe(canvas);

  async function initialise() {
    try {
      cb.progress(8);
      renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, matchMedia("(pointer: coarse)").matches ? 1.5 : 2));
      renderer.toneMapping = ACESFilmicToneMapping;
      const response = await fetch("/simulator/"+environment+".json", { signal: abort.signal, cache: "no-cache" });
      if (!response.ok) throw new Error("The training hall could not be loaded (" + response.status + ").");
      config = parseEnvironment(await response.json());
      camera.fov=config.source==="tdsa"?68:55;camera.updateProjectionMatrix();

      if (disposed) return;
      cb.progress(35);
      const world = environment==="tdsa" ? await loadTdsaWorld(config,abort.signal,n=>cb.progress(20+n*30)) : createWorld(config);
      if(disposed){disposeObject(world.root);return;}
      scene.add(world.root);
      character = new CharacterController(world.octree, config);
      cb.progress(65);
      avatar = await loadCharacter(avatarId,abort.signal,n=>cb.progress(55+n*35));
      if(disposed){avatar.dispose();const detached=new Scene();detached.add(avatar.root);disposeScene(detached);return;}
      avatar.root.rotation.y=Math.PI;
      scene.add(avatar.root);
      scene.background = new Color(0xc2dbdf);
      scene.add(new HemisphereLight(0xe8f7ff, 0x657071, 2.4));
      const sun = new DirectionalLight(0xffefdc, 3); sun.position.set(-5, 12, 8); scene.add(sun);
      renderer.shadowMap.enabled=!matchMedia("(pointer: coarse)").matches;sun.castShadow=true;
      sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-10,right:10,top:12,bottom:-12,near:.1,far:40});sun.shadow.bias=-.0005;
      resetView();
      const rect = canvas.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / Math.max(rect.height, 1); camera.updateProjectionMatrix();
      cb.progress(100); cb.ready((performance.now() - startTime) / 1000);
      const interactions=interactionsFor(config);
      let qualityTime=0,qualityFrames=0;
      const desiredFPS=matchMedia("(pointer: coarse)").matches?30:60;

      const tick = (now: number) => {
        if (disposed) return;
        const elapsed = lastTime ? (now - lastTime) / 1000 : 0;
        const dt = Math.min(elapsed, 0.05);
        lastTime = now;
        if (!character || !avatar || !renderer) return;
        const active = !paused && !document.hidden;
        let x = active ? moveX + Number(keys.has("KeyD") || keys.has("ArrowRight")) - Number(keys.has("KeyA") || keys.has("ArrowLeft")) : 0;
        let z = active ? moveY + Number(keys.has("KeyS") || keys.has("ArrowDown")) - Number(keys.has("KeyW") || keys.has("ArrowUp")) : 0;
        const magnitude = Math.hypot(x, z);
        if (magnitude > 1) { x /= magnitude; z /= magnitude; }
        const run = running || keys.has("ShiftLeft") || keys.has("ShiftRight");
        direction.set(x * Math.cos(yaw) + z * Math.sin(yaw), 0, -x * Math.sin(yaw) + z * Math.cos(yaw));
        previous.copy(character.feet);
        if (active) character.step(direction.x, direction.z, run, dt);
        const actualSpeed = dt > 0 ? Math.hypot(character.feet.x - previous.x, character.feet.z - previous.z) / dt : 0;
        const animation = active && actualSpeed > 0.12 ? run ? "Running" : "Walking" : "Idle";
        avatar.animate(animation, animation === "Idle" ? 1 : Math.min(1.5, actualSpeed / (config.movement?(run?config.movement.runSpeed:config.movement.walkSpeed):(run ? 4.5 : 2.4))));
        if (active) avatar.mixer.update(dt);
        avatar.root.position.copy(character.feet);
        if (actualSpeed > 0.12) {
          const angle = Math.atan2(direction.x, direction.z);
          let difference = angle - avatar.root.rotation.y;
          difference = Math.atan2(Math.sin(difference), Math.cos(difference));
          avatar.root.rotation.y += difference * (1 - Math.exp(-14 * dt));
        }
        target.copy(character.feet).add(new Vector3(0, 1.25, 0));
        offset.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
        if (firstPerson) {
          camera.position.copy(character.feet);
          camera.position.y += eyeHeight;
          camera.rotation.set(-pitch, yaw, 0, "YXZ");
          avatar.root.visible = false;
        } else {
          const safeDistance = cameraDistance(world.octree, target, offset, config.camera.distance);
          const desired = target.clone().addScaledVector(offset, safeDistance);
          // Smooth following, but immediately shorten an obstructed camera arm.
          if (safeDistance < camera.position.distanceTo(target)) camera.position.copy(desired);
          else camera.position.lerp(desired, 1 - Math.exp(-10 * dt));
          camera.lookAt(target);
          avatar.root.visible = camera.position.distanceTo(target) > 0.7;
        }
        // Retain the same interaction origin and eligibility in both views.
        const distanceTo=(item:typeof interactions[number])=>Math.hypot(character!.feet.x-item.point[0],character!.feet.z-item.point[2]);
        const nearby=nearestInteraction(interactions,distanceTo,item=>hasLineOfSight(world.octree,target,new Vector3(...item.point)));
        const nearest=nearby??interactions.slice().sort((a,b)=>distanceTo(a)-distanceTo(b))[0];
        const distance=distanceTo(nearest);
        const nextEligible=canInspect(distance,Boolean(nearby),nearest.range);activeInteraction=nearby?.id;
        if (now - reportTime > 150 || eligible !== nextEligible) {
          eligible = nextEligible; reportTime = now;
          cb.snapshot({ position: character.feet.toArray() as [number, number, number], animation, eligible, distance, fps: elapsed ? Math.round(1 / elapsed) : 0, grounded: character.grounded, location:config.source==="tdsa"?(roomAt(character.feet.x,character.feet.z)?.label??(character.feet.z>8.4?"Main entrance":"TDSA grounds")):"Training hall",interactionId:nearby?.id,interactionLabel:nearest.label,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,renderScale:renderer.getPixelRatio(),shadows:renderer.shadowMap.enabled,characterSource:avatar.provenance });
        }
        qualityTime+=elapsed;qualityFrames++;
        if(qualityTime>3){if(qualityFrames/qualityTime<desiredFPS*.7){renderer.setPixelRatio(Math.max(.75,renderer.getPixelRatio()*.8));if(renderer.shadowMap.enabled){renderer.shadowMap.enabled=false;scene.traverse(item=>{if("material" in item)for(const material of [(item as import("three").Mesh).material].flat())material.needsUpdate=true;});}}qualityTime=0;qualityFrames=0;}
        renderer.render(scene, camera);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    } catch (error) {
      if (disposed) return;
      cb.error(error instanceof Error && !/context|WebGL/i.test(error.message)
        ? error.message + " Check your connection and retry."
        : "3D graphics are unavailable. Enable WebGL 2 or try another browser. You can still complete the text orientation.");
    }
  }
  void initialise();
  return runtime;
}
