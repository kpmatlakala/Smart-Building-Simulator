// Fictional training devices. Coordinates refer to Study 01 room labels only.
export const devices = [
  { id: "MCP-01", zone: "Z01", room: "Reception", kind: "Manual call point", point: [-2.925, 1.35, 2.76], signal: "Alarm" },
  { id: "SD-02", zone: "Z02", room: "Server room", kind: "Smoke detector", point: [-3.3, 1.35, -7.155], signal: "Fault" },
] as const;
export type Device = typeof devices[number];
type Id = Device["id"];
export type Action = "Trigger alarm" | "Inject fault" | "Acknowledge" | "Clear input" | "Reset panel";
type Stage = "Normal" | "Active" | "Acknowledged" | "Cleared" | "Restored";
type Event = { id: Id; action: Action; accepted: boolean; message: string };
export type State = { stages: Record<Id, Stage>; events: Event[] };

export function start(): State {
  return { stages: { "MCP-01": "Normal", "SD-02": "Normal" }, events: [] };
}

export function trigger(device: Device) {
  return device.signal === "Alarm" ? "Trigger alarm" : "Inject fault";
}

export function nextAction(device: Device, stage: Stage): Action | null {
  switch (stage) {
    case "Normal": return trigger(device);
    case "Active": return "Acknowledge";
    case "Acknowledged": return "Clear input";
    case "Cleared": return "Reset panel";
    case "Restored": return null;
  }
}

const nextStage = {
  Normal: "Active", Active: "Acknowledged", Acknowledged: "Cleared", Cleared: "Restored",
} as const;

export function advance(state: State, command: { id: Id; action: Action }): State {
  const { id, action } = command;
  const device = devices.find(d => d.id === id)!;
  const stage = state.stages[id];
  const expected = nextAction(device, stage);
  const accepted = action === expected && stage !== "Restored";
  const result = accepted ? nextStage[stage] : stage;
  const message = accepted ? device.signal + " · " + result :
    expected ? "No change. Next step for " + id + " is “" + expected + "”." :
    "Already restored. Restart the exercise to repeat.";
  return {
    stages: { ...state.stages, [id]: result },
    events: [...state.events, { id, action, accepted, message }],
  };
}
