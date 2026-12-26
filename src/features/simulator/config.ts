export type Point3 = readonly [number, number, number];
export type Block = { id: string; size: Point3; position: Point3; color: number };
export type EnvironmentConfig = {
  id: string; title: string; source: "original";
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
  if (!record(value) || typeof value.id !== "string" || typeof value.title !== "string" || value.source !== "original" ||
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
  return value as EnvironmentConfig;
}

export const AVATARS = [
  { id: "engineer", name: "Engineer", color: 0x13b8b0, description: "Teal training suit" },
  { id: "technician", name: "Technician", color: 0xf0ad49, description: "Amber training suit" },
] as const;
export type AvatarId = (typeof AVATARS)[number]["id"];
