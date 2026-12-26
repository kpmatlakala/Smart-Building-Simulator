"use client";

import Link from "next/link";
import { useEffect, useReducer, useRef, useState, type PointerEvent } from "react";
import { AVATARS, type AvatarId } from "./config";
import { transitionTask } from "./task";
import type { Runtime, Snapshot } from "./runtime";
import styles from "./simulator.module.css";

const initialSnapshot: Snapshot = { position: [0, 0, 6], animation: "Idle", eligible: false, distance: 12, fps: 0, grounded: false };

function Joystick({ runtime, disabled }: { runtime: React.RefObject<Runtime | null>; disabled: boolean }) {
  const [stick, setStick] = useState({ x: 0, y: 0 });
  const pointer = useRef<number | null>(null);
  const update = (event: PointerEvent<HTMLDivElement>) => {
    if (pointer.current !== event.pointerId || disabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    let x = (event.clientX - rect.left - rect.width / 2) / 42;
    let y = (event.clientY - rect.top - rect.height / 2) / 42;
    const length = Math.hypot(x, y);
    if (length > 1) { x /= length; y /= length; }
    if (length < 0.12) { x = 0; y = 0; }
    setStick({ x: x * 34, y: y * 34 }); runtime.current?.setMove(x, y);
  };
  const release = () => { pointer.current = null; setStick({ x: 0, y: 0 }); runtime.current?.setMove(0, 0); };
  return <div className={styles.joystick} role="group" aria-label="Touch movement joystick" data-testid="joystick"
    onPointerDown={(event) => { if (disabled || pointer.current !== null) return; pointer.current = event.pointerId; event.currentTarget.setPointerCapture(event.pointerId); update(event); }}
    onPointerMove={update} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
    <span style={{ transform: "translate(" + stick.x + "px," + stick.y + "px)" }} />
    <small>MOVE</small>
  </div>;
}

export default function Simulator() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const runtime = useRef<Runtime | null>(null);
  const [selected, setSelected] = useState<AvatarId>("engineer");
  const [entered, setEntered] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [loadSeconds, setLoadSeconds] = useState(0);
  const [error, setError] = useState("");
  const [snapshot, setSnapshot] = useState(initialSnapshot);
  const [paused, setPaused] = useState(false);
  const [run, setRun] = useState(false);
  const [task, dispatch] = useReducer(transitionTask, "find");
  const eligible = useRef(false);
  const inspectButton = useRef<HTMLButtonElement>(null);
  const completeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const blocked = paused || task === "inspecting" || !loaded || Boolean(error);
  const blockedRef = useRef(blocked);

  useEffect(() => {
    if (!entered || !canvas.current) return;
    let cancelled = false;
    import("./runtime").then(({ createRuntime }) => {
      if (cancelled || !canvas.current) return;
      runtime.current = createRuntime(canvas.current, selected, {
        progress: setProgress,
        ready: (seconds) => { setLoaded(true); setLoadSeconds(seconds); canvas.current?.focus(); },
        error: setError,
        snapshot: (value) => { eligible.current = value.eligible; setSnapshot(value); },
        inspect: () => {
          if (eligible.current) {
            returnFocus.current = document.activeElement as HTMLElement;
            dispatch({ type: "inspect", eligible: true, source: "scene" });
          }
        },
      });
      runtime.current.setPaused(blockedRef.current);
    }).catch(() => { if (!cancelled) setError("The scene code could not load. Check your connection and retry."); });
    return () => { cancelled = true; runtime.current?.dispose(); runtime.current = null; };
  }, [entered, selected, attempt]);

  useEffect(() => { blockedRef.current = blocked; runtime.current?.setPaused(blocked); }, [blocked]);
  useEffect(() => {
    if (task === "inspecting") completeButton.current?.focus();
    else if (returnFocus.current) {
      const previous = returnFocus.current;
      if (previous instanceof HTMLButtonElement && previous.disabled) canvas.current?.focus();
      else previous.focus();
      returnFocus.current = null;
    }
  }, [task]);
  useEffect(() => {
    const blur = () => { setRun(false); runtime.current?.setRun(false); };
    window.addEventListener("blur", blur);
    document.addEventListener("visibilitychange", blur);
    return () => { window.removeEventListener("blur", blur); document.removeEventListener("visibilitychange", blur); };
  }, []);
  function inspectText() {
    returnFocus.current = document.activeElement as HTMLElement;
    dispatch({ type: "inspect", eligible: false, source: "text" });
  }
  function closeTask(complete: boolean) {
    dispatch({ type: complete ? "complete" : "close" });
  }
  function retry() { setError(""); setLoaded(false); setProgress(0); setSnapshot(initialSnapshot); eligible.current = false; setAttempt((value) => value + 1); }
  function reset() {
    runtime.current?.reset(); dispatch({ type: "reset" }); setRun(false); setPaused(false);
    eligible.current = false; setSnapshot(initialSnapshot); canvas.current?.focus();
  }

  return <main className={styles.shell}>
    <header className={styles.header}>
      <Link href="/" className={styles.brand} aria-label="TDSA home"><span className={styles.brandMark}>T</span><span>TDSA<small>THE DATA SCIENCE ACADEMY</small></span></Link>
      <span className={styles.edition}>BMS SIMULATOR <b>V0.2</b></span>
      <Link href="/" className={styles.exit}>Exit ↗</Link>
    </header>
    {!entered ? <section className={styles.welcome}>
      <div className={styles.welcomeCopy}>
        <p className={styles.eyebrow}>VIRTUAL TRAINING / ORIENTATION 01</p>
        <h1>Your first step<br />inside the system.</h1>
        <p>Choose your training avatar. Explore the hall, get comfortable with the controls, and find your first practice station.</p>
        <div className={styles.tags}><span>Single player</span><span>Desktop + touch</span><span>Simulated exercise</span></div>
        <p className={styles.note}>Progress lasts for this visit.</p>
        <Link className={styles.fireLink} href="/simulator/fire">Phase 2 · Fire alarm exercise →</Link>
      </div>
      <div className={styles.selection}>
        <p className={styles.eyebrow}>01 / CHOOSE YOUR AVATAR</p>
        <div className={styles.avatarGrid}>
          {AVATARS.map((avatar) => <button key={avatar.id} onClick={() => setSelected(avatar.id)} aria-pressed={selected === avatar.id} className={styles.avatarCard}>
            <span className={styles.avatarDrawing} style={{ "--suit": "#" + avatar.color.toString(16).padStart(6, "0") } as React.CSSProperties}><i /><b /><em /><em /></span>
            <strong>{avatar.name}</strong><small>{avatar.description}</small><span>{selected === avatar.id ? "● Selected" : "Select avatar"}</span>
          </button>)}
        </div>
        <button className={styles.primary} onClick={() => setEntered(true)}>Enter training hall <span>→</span></button>
        <button className={styles.textLink} onClick={inspectText}>Use text-based orientation instead</button>
        <p className={styles.note}>No sign-in, camera, microphone, or personal information required.</p>
      </div>
    </section> : <section className={styles.stage} aria-label="Interactive training hall">
      <canvas key={selected + attempt} ref={canvas} className={styles.canvas} tabIndex={0} aria-label="3D training hall. WASD or arrows to move. Shift to run. Drag to look. E to inspect. Tab to leave the scene." data-testid="scene" />
      {(!loaded || error) && <div className={styles.loading} role={error ? "alert" : "status"}>
        <span className={styles.eyebrow}>TDSA / TRAINING HALL</span>
        <h1>{error ? "Let’s get you back in." : "Preparing your training space."}</h1>
        {error ? <><p>{error}</p>{task === "complete" && <p role="status">✓ Orientation complete using the text alternative.</p>}<button className={styles.primary} onClick={retry}>Retry scene</button><button onClick={inspectText}>Continue with text orientation</button></> :
          <><progress aria-label="Loading training hall" max={100} value={progress} /><p>{progress}% · Building the environment and selected avatar</p></>}
      </div>}
      {loaded && !error && <>
        <aside className={styles.mission} aria-label="Orientation task list">
          <p className={styles.eyebrow}>ORIENTATION / 01</p>
          <h1>{task === "complete" ? "Orientation complete" : snapshot.eligible ? "Inspect station" : "Find the practice station"}</h1>
          <p>{task === "complete" ? "You’re ready for the next step." : "Follow the teal floor markers to the simulated BMS station."}</p>
          {task === "complete" && <Link className={styles.fireLink} href="/simulator/fire">Fire alarm exercise →</Link>}
          <ol><li>Explore the training hall</li><li>{task === "complete" ? "✓" : "○"} Inspect BMS practice station</li></ol>
          <button className={styles.textLink} onClick={inspectText} disabled={task === "complete"}>Text inspection alternative</button>
        </aside>
        <div className={styles.topActions}>
          <button onClick={() => { setRun(false); setPaused((value) => !value); }} aria-pressed={paused}>{paused ? "Resume" : "Pause"}</button>
          <button onClick={() => { runtime.current?.resetView(); canvas.current?.focus(); }}>Reset view</button>
          <button onClick={reset}>Return to spawn / reset</button>
          <button onClick={() => { setEntered(false); setLoaded(false); setPaused(false); setRun(false); dispatch({ type: "reset" }); }}>Change avatar</button>
        </div>
        <div className={styles.status} role="status" aria-live="polite">{task === "complete" ? "✓ Orientation complete" : snapshot.eligible ? "Station in reach · E or Inspect" : "Practice station · " + snapshot.distance.toFixed(1) + " m"}</div>
        {paused && <div className={styles.pauseNotice}>Paused · Select Resume to continue</div>}
        <div className={styles.controls}>
          <details><summary>Controls & session</summary><p>WASD / arrows · Move<br />Shift · Run<br />Mouse drag / right-side touch drag · Look<br />E / Inspect · Interact<br />Touch stick · Move</p><p>Selected: {selected}<br />Loaded in {loadSeconds.toFixed(2)} s<br />{snapshot.animation} · {snapshot.fps} fps</p><p>Simulated orientation; no real equipment or assessed result.</p></details>
          <span className={styles.keyboardHint}>W A S D <span>move</span> SHIFT <span>run</span> DRAG <span>look</span></span>
        </div>
        <Joystick runtime={runtime} disabled={blocked} />
        <div className={styles.touchActions}>
          <button onClick={() => { setRun((value) => !value); runtime.current?.setRun(!run); }} disabled={blocked} aria-pressed={run}>Run {run ? "on" : "off"}</button>
          <button ref={inspectButton} className={styles.inspect} disabled={!snapshot.eligible || blocked || task === "complete"} onClick={() => { returnFocus.current = inspectButton.current; dispatch({ type: "inspect", eligible: eligible.current, source: "scene" }); }}>Inspect <span>E</span></button>
        </div>
        <output aria-hidden="true" className={styles.telemetry} data-testid="telemetry" data-x={snapshot.position[0].toFixed(3)} data-y={snapshot.position[1].toFixed(3)} data-z={snapshot.position[2].toFixed(3)} data-animation={snapshot.animation} data-grounded={snapshot.grounded}>{snapshot.animation}</output>
      </>}
    </section>}
    <footer className={styles.footer}><span>LEARN BY EXPLORING.</span><span>Fictional training environment · Progress in memory only</span></footer>
    {task === "inspecting" && <div className={styles.modalBackdrop}>
      <section role="dialog" aria-modal="true" aria-labelledby="station-title" className={styles.dialog}
        onKeyDown={(event) => {
          if (event.key === "Escape") closeTask(false);
          if (event.key === "Tab") {
            const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
            const first = buttons[0], last = buttons[buttons.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
          }
        }}>
        <p className={styles.eyebrow}>PRACTICE STATION / BMS-01</p>
        <h2 id="station-title">Meet your building systems station.</h2>
        <p>This fictional, free-standing BMS practice station introduces the place where future exercises will explain building system status, equipment, and simulated faults.</p>
        <p>For this orientation, locate the station and inspect this information. Continue to the fire alarm exercise after orientation.</p>
        <div className={styles.callout}>SIMULATED EXERCISE · This station does not represent a real installation, alarm zone, or compliance assessment.</div>
        <button ref={completeButton} className={styles.primary} onClick={() => closeTask(true)}>Complete orientation ✓</button>
        <button className={styles.textLink} onClick={() => closeTask(false)}>Back to exploring</button>
      </section>
    </div>}
    {!entered && task === "complete" && <p className={styles.textComplete} role="status">✓ Orientation complete. Enter the hall whenever you’re ready, or <button onClick={() => dispatch({ type: "reset" })}>reset the exercise</button>.</p>}
  </main>;
}
