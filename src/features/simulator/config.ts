export type Point3 = readonly [number, number, number];
export type Block = { id: string; size: Point3; position: Point3; color: number };
export type EnvironmentId = "tdsa" | "hall";
export type EnvironmentConfig = {
  id: string; title: string; source: "original" | "tdsa";
  model?: string; sourceSHA256?: string;
  runtimeCorrections?: {node:string;translation:Point3;reason:string}[];
  movement?: {acceleration:number;deceleration:number;walkSpeed:number;runSpeed:number};
  spawn: Point3;
  bounds: { x: number; z: number; minY: number };
  camera: { distance: number; pitch: number; yaw: number };
  station: { id: string; position: Point3; range: number };
  blocks: Block[];
};

function record(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function finite(value: unknown): value is number { return typeof value === "number" && Number.isFinite(value); }
function point(value: unknown): value is Point3 { return Array.isArray(value) && value.length === 3 && value.every(finite); }
export function parseEnvironment(value: unknown): EnvironmentConfig {
  if (!record(value) || typeof value.id !== "string" || typeof value.title !== "string" || (value.source !== "original" && value.source !== "tdsa") ||
    !point(value.spawn) || !record(value.bounds) || !finite(value.bounds.x) || value.bounds.x <= 0 ||
    !finite(value.bounds.z) || value.bounds.z <= 0 || !finite(value.bounds.minY) ||
    !record(value.camera) || !finite(value.camera.distance) || value.camera.distance <= 0 ||
    !finite(value.camera.pitch) || !finite(value.camera.yaw) ||
    !record(value.station) || typeof value.station.id !== "string" || !point(value.station.position) ||
    !finite(value.station.range) || value.station.range <= 0 ||
    !Array.isArray(value.blocks) || !value.blocks.length ||
    !value.blocks.every((block: unknown) => record(block) && typeof block.id === "string" && point(block.size) &&
      block.size.every((size) => size > 0) && point(block.position) && finite(block.color))) {
    throw new Error("The training hall configuration is invalid.");
  }
  if(value.source==="tdsa" && (typeof value.model!=="string" || !value.model.startsWith("/") || value.model.startsWith("//")))throw new Error("Invalid local building model path.");
  const movement=value.movement;
  if(movement!==undefined && (!record(movement) || !["acceleration","deceleration","walkSpeed","runSpeed"].every(key=>finite(movement[key]) && Number(movement[key])>0)))throw new Error("Invalid movement settings.");
  if(value.runtimeCorrections!==undefined && (!Array.isArray(value.runtimeCorrections) || !value.runtimeCorrections.every(item=>record(item)&&typeof item.node==="string"&&point(item.translation)&&typeof item.reason==="string")))throw new Error("Invalid runtime corrections.");
  return value as EnvironmentConfig;
}

export { CHARACTERS as AVATARS } from "../characters/registry.ts";
export type { CharacterId as AvatarId } from "../characters/registry.ts";
