import {
  DirectionalLight, HemisphereLight, Mesh, OrthographicCamera,
  Scene, Vector3, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { devices } from "./scenario";

export function mountStudy(canvas: HTMLCanvasElement, pins: HTMLButtonElement[], ready: () => void, fail: () => void) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  const scene = new Scene();
  const camera = new OrthographicCamera(-12, 12, 12, -12, 0.1, 100);
  camera.position.set(10, 32, 20);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.maxPolarAngle = Math.PI / 3;
  controls.minZoom = 0.8;
  controls.maxZoom = 3;
  controls.update();
  controls.saveState();
  const sun = new DirectionalLight(0xfff6df, 2);
  sun.position.set(6, 15, 8);
  scene.add(new HemisphereLight(0xffffff, 0xb7cfc9, 1.9), sun);
  const points = devices.map(d => new Vector3(...d.point));
  const projected = new Vector3();
  let disposed = false;
  function draw() {
    if (disposed) return;
    renderer.render(scene, camera);
    points.forEach((point, index) => {
      projected.copy(point).project(camera);
      pins[index].style.left = (1 + projected.x) * 50 + "%";
      pins[index].style.top = (1 - projected.y) * 50 + "%";
      pins[index].hidden = Math.max(Math.abs(projected.x), Math.abs(projected.y)) > 1;
    });
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    const span = 12 / Math.min(w, h);
    camera.left = -w * span;
    camera.right = w * span;
    camera.top = h * span;
    camera.bottom = -h * span;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    draw();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  controls.addEventListener("change", draw);
  canvas.addEventListener("webglcontextlost", fail);
  const abort = new AbortController();
  function release() {
    scene.traverse(item => {
      if (item instanceof Mesh) {
        item.geometry.dispose();
        for (const material of [item.material].flat()) material.dispose();
      }
    });
    scene.clear();
  }
  fetch("/TDSA_FloorPlan_v0.3/TDSA_Study_01.glb", { signal: abort.signal })
    .then(response => {
      if (!response.ok) throw new Error("Study unavailable");
      return response.arrayBuffer();
    })
    .then(data => new GLTFLoader().parseAsync(data, ""))
    .then(model => {
      scene.add(model.scene);
      if (disposed) return release();
      resize();
      ready();
    }).catch(() => { if (!disposed) fail(); });
  return {
    reset() { controls.reset(); draw(); },
    dispose() {
      disposed = true;
      abort.abort();
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", fail);
      controls.removeEventListener("change", draw);
      controls.dispose();
      release();
      renderer.dispose();
    },
  };
}
