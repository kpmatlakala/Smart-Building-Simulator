"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  answerLesson,
  createLessonState,
  lessonIsComplete,
  type LessonQuestion,
  type LessonState,
} from "./lesson-00-01";
import s from "./lesson.module.css";

const storageKey = "tdsa.lesson.00.01";

const options: Record<LessonQuestion, { value: string; label: string }[]> = {
  source: [
    { value: "Reception · MCP-01 · fire alarm", label: "Reception · MCP-01 · Fire alarm system" },
    { value: "Server room · SD-02 · BMS", label: "Server room · SD-02 · BMS" },
  ],
  meaning: [
    { value: "Alarm means the call point was activated; fault means the detector needs attention", label: "Alarm = activation; fault = attention needed" },
    { value: "Alarm and fault mean the same thing", label: "Alarm and fault mean the same thing" },
  ],
  boundary: [
    { value: "The BMS reports the event, while the local fire panel controls the fire system", label: "The BMS reports; the local fire panel controls" },
    { value: "The BMS controls and clears the fire panel", label: "The BMS controls the fire panel" },
  ],
};

export default function Lesson0001() {
  const [state, setState] = useState<LessonState>(createLessonState);
  const [active, setActive] = useState<LessonQuestion | null>(null);
  const complete = lessonIsComplete(state);

  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey);
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as LessonState;
      if (parsed.correct && parsed.feedback) setState(parsed);
    } catch {
      sessionStorage.removeItem(storageKey);
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem(storageKey, JSON.stringify(state));
  }, [state]);

  function choose(question: LessonQuestion, answer: string) {
    setState((current) => answerLesson(current, { question, answer }));
  }

  function reset() {
    setActive(null);
    setState(createLessonState());
  }

  return (
    <main className={s.lesson}>
      <header className={s.courseHeader}>
        <div>
          <p className={s.kicker}>THE DATA SCIENCE ACADEMY / BMS</p>
          <Link href="/">← Course catalogue</Link>
        </div>
        <span className={complete ? s.complete : s.progress}>
          {complete ? "Lesson complete" : `${state.correctCount} / 3 observations`}
        </span>
      </header>

      <section className={s.briefing}>
        <p className={s.kicker}>LESSON 00.01</p>
        <h1>What is a BMS?</h1>
        <p>Follow one event from a room to a building overview. Identify the source, compare two indications, and explain the monitoring boundary.</p>
        <div className={s.actions}>
          <Link className={s.primary} href="/courses/bms/lessons/00-01/simulation">Open 3D activity →</Link>
          <button className={s.secondary} onClick={() => setActive("source")}>Use keyboard-accessible activity</button>
        </div>
        <p className={s.disclaimer}>Fictional training only · No real equipment, workplace grade or certificate</p>
      </section>

      <section className={s.activity} aria-labelledby="activity-title">
        <div>
          <p className={s.kicker}>SITE BRIEF</p>
          <h2 id="activity-title">Trace a building event</h2>
        </div>
        <div className={s.eventGrid}>
          <article>
            <small>Reception · Z01</small>
            <h3>MCP-01</h3>
            <p>Manual call point · Alarm</p>
            <button onClick={() => setActive("source")}>Check source</button>
          </article>
          <article>
            <small>Server room · Z02</small>
            <h3>SD-02</h3>
            <p>Smoke detector · Fault</p>
            <button onClick={() => setActive("meaning")}>Compare indications</button>
          </article>
          <article>
            <small>Building overview</small>
            <h3>BMS view</h3>
            <p>Read-only event reports</p>
            <button onClick={() => setActive("boundary")}>Check the boundary</button>
          </article>
        </div>
      </section>

      {active && (
        <section className={s.check} aria-live="polite">
          <p className={s.kicker}>FORMATIVE CHECK</p>
          {active === "source" && <h2>Where did the alarm originate?</h2>}
          {active === "meaning" && <h2>Do alarm and fault mean the same thing?</h2>}
          {active === "boundary" && <h2>What does the BMS control?</h2>}
          <div className={s.options}>
            {options[active].map((option) => (
              <button key={option.value} onClick={() => choose(active, option.value)}>
                {option.label}
              </button>
            ))}
          </div>
          {state.feedback[active] && (
            <p role="status" className={state.correct[active] ? s.success : s.retry}>
              {state.feedback[active]}
            </p>
          )}
        </section>
      )}

      {complete && (
        <section className={s.summary} role="status">
          <p className={s.kicker}>RETURN TO COURSE</p>
          <h2>Lesson 00.01 complete</h2>
          <p>You identified the source room and device, distinguished alarm from fault, and explained the BMS monitoring boundary.</p>
          <div className={s.actions}>
            <button className={s.secondary} onClick={reset}>Replay lesson</button>
            <button className={s.secondary} disabled>Next lesson: 00.02 Infrastructure · Coming next</button>
          </div>
        </section>
      )}
    </main>
  );
}
