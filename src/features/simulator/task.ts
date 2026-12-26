export type TaskState = "find" | "inspecting" | "complete";
export type TaskAction =
  | { type: "inspect"; eligible: boolean; source: "scene" | "text" }
  | { type: "complete" }
  | { type: "close" }
  | { type: "reset" };

export function canInspect(distance: number, lineOfSight: boolean, range: number): boolean {
  return Number.isFinite(distance) && distance >= 0 && distance <= range && lineOfSight;
}

export function transitionTask(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case "reset": return "find";
    case "inspect":
      return state === "find" && (action.eligible || action.source === "text")
        ? "inspecting" : state;
    case "complete": return state === "inspecting" ? "complete" : state;
    case "close": return state === "inspecting" ? "find" : state;
  }
}
