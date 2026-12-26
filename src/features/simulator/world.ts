import {
  BoxGeometry, CanvasTexture, DoubleSide, Group, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PlaneGeometry, RingGeometry, SRGBColorSpace,
} from "three";
import { Octree } from "three/addons/math/Octree.js";
import type { EnvironmentConfig } from "./config";
import { createSolids } from "./solids";

function sign(text: string, width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024; canvas.height = 256;
  const context = canvas.getContext("2d")!;
  context.fillStyle = "#123941"; context.fillRect(0, 0, 1024, 256);
  context.fillStyle = "#79e4d8"; context.font = "bold 52px Arial";
  context.textAlign = "center"; context.textBaseline = "middle";
  context.fillText(text, 512, 128, 960);
  const texture = new CanvasTexture(canvas); texture.colorSpace = SRGBColorSpace;
  return new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ map: texture, side: DoubleSide }));
}

export function createWorld(config: EnvironmentConfig) {
  const root = new Group();
  const { root: solids, station } = createSolids(config);
  root.add(solids);
  const screen = sign("01 / BMS PRACTICE", 1.06, 0.29);
  screen.position.copy(station.position); screen.position.y = 1.24; screen.position.z += 0.31; root.add(screen);
  const display = new Mesh(new PlaneGeometry(0.8, 0.55), new MeshBasicMaterial({ color: 0x37c8b2 }));
  display.position.set(station.position.x, 0.74, station.position.z + 0.311); root.add(display);
  const ring = new Mesh(new RingGeometry(0.85, 1, 48), new MeshBasicMaterial({ color: 0x0da497, side: DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(station.position.x, 0.015, station.position.z); root.add(ring);
  const stationLabel = sign("PRACTICE STATION  /  SIMULATED", 3.4, 0.65);
  stationLabel.position.set(-2.5, 1.8, -5.8); root.add(stationLabel);
  const header = sign("TDSA  /  BUILDING SYSTEMS LAB", 8, 1);
  header.position.set(0, 2.7, -9.8); root.add(header);
  const lab = sign("TECHNICAL LAB", 3.2, 0.65);
  lab.rotation.y = -Math.PI / 2; lab.position.set(3.85, 2.4, -4); root.add(lab);
  // Wall panels sit inside solid walls, rather than pretending to be open windows.
  for (const z of [-6, -1, 4]) {
    const window = new Mesh(new PlaneGeometry(3.7, 1.7), new MeshStandardMaterial({ color: 0x79bec8, emissive: 0x20424b, roughness: 0.35 }));
    window.rotation.y = Math.PI / 2; window.position.set(-11.83, 2.1, z); root.add(window);
    const border = new Mesh(new BoxGeometry(0.04, 0.1, 3.9), new MeshStandardMaterial({ color: 0x194650 }));
    border.position.set(-11.8, 1.2, z); root.add(border);
  }
  for (let z = 5; z >= -3; z -= 2) {
    const stripe = new Mesh(new PlaneGeometry(0.08, 0.6), new MeshBasicMaterial({ color: 0x2c9d94 }));
    stripe.rotation.x = -Math.PI / 2; stripe.position.set(0, 0.012, z); root.add(stripe);
  }
  root.updateMatrixWorld(true);
  const octree = new Octree().fromGraphNode(solids);
  return { root, octree };
}
