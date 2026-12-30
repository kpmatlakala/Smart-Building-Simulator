"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { advance, devices, nextAction, start, trigger, type Device, type State } from "./scenario";
import type { mountStudy } from "./study";
import s from "./fire.module.css";
import { useFireSession } from "./session";

type Selection = { selected: Device; select: (d: Device) => void; state: State };

function Study({ selected, select, state, retry }: Selection & { retry: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pins = useRef<HTMLDivElement>(null);
  const view = useRef<ReturnType<typeof mountStudy> | null>(null);
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    let active = true;
    function failed() { if (active) setStatus("failed"); }
    import("./study").then(({ mountStudy }) => {
      if (!active || !canvas.current || !pins.current) return;
      view.current = mountStudy(canvas.current, Array.from(pins.current.querySelectorAll("button")),
        () => setStatus("ready"), failed);
    }).catch(failed);
    return () => { active = false; view.current?.dispose(); view.current = null; };
  }, []);
  return <section className={s.map} aria-label="Study 01 building view">
    <canvas ref={canvas} aria-hidden="true" />
    <div ref={pins} hidden={status !== "ready"}>
      {devices.map(d => <button key={d.id} className={s.pin} aria-pressed={selected === d}
        aria-label={"Locate " + d.room} data-signal={state.stages[d.id] === "Active" ? d.signal : ""}
        onClick={() => select(d)}>{d.id}</button>)}
    </div>
    {status === "ready" ? <>
      <button className={s.reset} onClick={() => view.current?.reset()}>Reset view</button>
      <small>Study 01 · Drag to rotate · Pinch or scroll to zoom</small>
    </> : <div className={s.cover} role="status">{status === "loading" ? "Loading Study 01…" :
      <><p>3D view unavailable. Use the device list to continue.</p><button onClick={retry}>Retry model</button></>}</div>}
  </section>;
}

export default function FireLab({ returnTo, returnLabel = "← TDSA / Orientation" }: { returnTo?: string; returnLabel?: string } = {}) {
  const {selected,select,state,update}=useFireSession();
  const [attempt, retry] = useState(0);
  const [showModel, toggle] = useState(true);
  const stage = state.stages[selected.id];
  const next = nextAction(selected, stage);
  const count = devices.filter(d => state.stages[d.id] === "Restored").length;
  const last = state.events.at(-1);
  return <main className={s.lab}>
    <header><Link href={returnTo ?? "/simulator"}>{returnLabel}</Link>
      <button onClick={() => toggle(!showModel)}>{showModel ? "Use text only" : "Show 3D model"}</button>
    </header>
    <div className={s.title}>
      <div><small>BUILDING STUDIO / FIRE DETECTION</small><h1>Fire alarm exercise</h1></div>
      <strong>{count === devices.length ? "Exercise complete" : count + " / 2 restored"}</strong>
    </div>
    <p>Restore both devices in this fictional simulation. Locations and controls are for practice only.</p>
    <div className={showModel ? s.grid : s.single}>
      {showModel && <Study key={attempt} selected={selected} select={select} state={state} retry={() => retry(attempt + 1)} />}
      <section className={s.panel} aria-label="Training panel">
        <small>01 / SELECT A DEVICE</small>
        <div className={s.devices}>{devices.map(d =>
          <button key={d.id} aria-pressed={selected === d} onClick={() => select(d)}>
            <b>{d.room}</b><span>{d.zone} · {d.id}</span><span>{d.signal} · {state.stages[d.id]}</span>
          </button>)}</div>
        <small>02 / {selected.kind.toUpperCase()}</small>
        <h2>{selected.room} · {selected.signal}</h2>
        <p>{next ? "Next step — " + next : count === 2 ? "Both exercises are complete. Review your event log below." : "Restored. Select the other device."}</p>
        <div className={s.actions}>
          {([trigger(selected), "Acknowledge", "Clear input", "Reset panel"] as const).map(action =>
            <button key={action} data-next={next === action} disabled={!next}
              onClick={() => update(previous => advance(previous, { id: selected.id, action }))}>{action}</button>)}
        </div>
        <p role="status" data-warning={last && !last.accepted}>{last ? last.id + " · " + last.message : "Ready for a simulated input."}</p>
      </section>
    </div>
    <section className={s.history}>
      <header><h2>Event log ({state.events.length})</h2>
        <button onClick={() => { update(start()); select(devices[0]); }}>Restart exercise</button></header>
      {!last && <p>Actions appear here for this visit only.</p>}
      <ol reversed>{state.events.slice().reverse().map((event, i) =>
        <li key={state.events.length - i}>{event.id} · {event.action} — {event.message}</li>)}</ol>
    </section>
  </main>;
}
