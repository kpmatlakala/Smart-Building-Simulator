import { BoxGeometry, Group, Mesh, MeshStandardMaterial } from "three";
import type { EnvironmentConfig } from "./config.ts";

// This shared geometry is both the visible world and the collision source.
export function createSolids(config: EnvironmentConfig) {
  const root = new Group();
  for (const block of config.blocks) {
    const mesh = new Mesh(new BoxGeometry(...block.size), new MeshStandardMaterial({ color: block.color, roughness: 0.9 }));
    mesh.name = block.id; mesh.position.set(...block.position); root.add(mesh);
  }
  const station = new Mesh(new BoxGeometry(1.2, 1.6, 0.6), new MeshStandardMaterial({ color: 0x153e48, roughness: 0.6 }));
  station.position.set(config.station.position[0], config.station.position[1] + 0.8, config.station.position[2]); if(config.source==="original")root.add(station);
  root.updateMatrixWorld(true);
  return { root, station };
}
