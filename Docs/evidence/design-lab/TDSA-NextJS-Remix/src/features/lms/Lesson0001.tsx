"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  answerLesson,
  createLessonState,
  lessonIsComplete,
  type LessonQuestion,
} from "./lesson-00-01";
import s from "./lesson.module.css";

import { useProgress, saveProgress } from "./progress";

const options: Record<LessonQuestion, { value: string; label: string }[]> = {
  source: [
    {
      value: "Reception · MCP-01 · fire alarm",
      label: "Reception · MCP-01 · Fire alarm system",
    },
    { value: "Server room · SD-02 · BMS", label: "Server room · SD-02 · BMS" },
  ],
  meaning: [
    {
      value:
        "Alarm means the call point was activated; fault means the detector needs attention",
      label: "Alarm = activation; fault = attention needed",
    },
    {
      value: "Alarm and fault mean the same thing",
      label: "Alarm and fault mean the same thing",
    },
  ],
  boundary: [
    {
      value:
        "The BMS reports the event, while the local fire panel controls the fire system",
      label: "The BMS reports; the local fire panel controls",
    },
    {
      value: "The BMS controls and clears the fire panel",
      label: "The BMS controls the fire panel",
    },
  ],
};

export default function Lesson0001() {
  const state = useProgress();
  const check = useRef<HTMLElement>(null);
  const [active, setActive] = useState<LessonQuestion | null>(null);
  const complete = lessonIsComplete(state);

  function openCheck(q: LessonQuestion) {
    setActive(q);
    requestAnimationFrame(() => {
      check.current?.focus({ preventScroll: true });
      check.current?.scrollIntoView({ block: "nearest" });
    });
  }

  function choose(question: LessonQuestion, answer: string) {
    saveProgress(answerLesson(state, { question, answer }));
  }

  function reset() {
    setActive(null);
    saveProgress(createLessonState());
  }

  return (
    <main className={s.lesson}>
      <header className={s.courseHeader}>
        <div>
          <p className={s.kicker}>THE DATA SCIENCE ACADEMY / BMS</p>
          <Link href="/">← My learning</Link>
        </div>
        <span className={complete ? s.complete : s.progress}>
          {complete
            ? "Lesson complete"
            : `${state.correctCount} / 3 observations`}
        </span>
      </header>

      <section className={s.briefing}>
        <p className={s.kicker}>LESSON 00.01</p>
        <h1>What is a BMS?</h1>
        <p>
          A building management system (BMS) brings information from different
          building services into one view. In this exercise, the fire panel
          controls the fire system. The BMS only displays its reports.
        </p>
        <div className={s.actions}>
          <Link
            className={s.primary}
            href="/courses/bms/lessons/00-01/simulation"
          >
            Open 3D activity →
          </Link>
          <button
            className={s.secondary}
            onClick={() =>
              openCheck(
                !state.correct.source
                  ? "source"
                  : !state.correct.meaning
                    ? "meaning"
                    : "boundary",
              )
            }
          >
            Start text activity
          </button>
        </div>
        <p className={s.disclaimer}>
          Fictional training only · No real equipment, workplace grade or
          certificate
        </p>
      </section>

      <section
        id="checks"
        className={s.activity}
        aria-labelledby="activity-title"
      >
        <div>
          <p className={s.kicker}>KNOWLEDGE CHECKS · 3 QUESTIONS</p>
          <h2 id="activity-title">Trace a building event</h2>
        </div>
        <p>
          Choose a check below. You can use these reports or explore the 3D
          activity first.
        </p>
        <div className={s.eventGrid}>
          <article>
            <small>Reception · Z01</small>
            <h3>MCP-01</h3>
            <p>Manual call point · Alarm</p>
            <button onClick={() => openCheck("source")}>
              Check source{state.correct.source && " ✓"}
            </button>
          </article>
          <article>
            <small>Server room · Z02</small>
            <h3>SD-02</h3>
            <p>Smoke detector · Fault</p>
            <button onClick={() => openCheck("meaning")}>
              Compare indications{state.correct.meaning && " ✓"}
            </button>
          </article>
          <article>
            <small>Building overview</small>
            <h3>BMS view</h3>
            <p>Read-only event reports</p>
            <button onClick={() => openCheck("boundary")}>
              Check the boundary{state.correct.boundary && " ✓"}
            </button>
          </article>
        </div>
      </section>

      {active && (
        <section
          ref={check}
          tabIndex={-1}
          className={s.check}
          aria-live="polite"
        >
          <p className={s.kicker}>FORMATIVE CHECK</p>
          {active === "source" && <h2>Where did the alarm originate?</h2>}
          {active === "meaning" && (
            <h2>Do alarm and fault mean the same thing?</h2>
          )}
          {active === "boundary" && <h2>What does the BMS control?</h2>}
          <div className={s.options}>
            {options[active].map((option) => (
              <button
                key={option.value}
                onClick={() => choose(active, option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
          {state.correct[active] && !complete && (
            <button
              className={s.primary}
              onClick={() =>
                openCheck(
                  !state.correct.source
                    ? "source"
                    : !state.correct.meaning
                      ? "meaning"
                      : "boundary",
                )
              }
            >
              Next check →
            </button>
          )}
          {state.feedback[active] && (
            <p
              role="status"
              className={state.correct[active] ? s.success : s.retry}
            >
              {state.feedback[active]}
            </p>
          )}
        </section>
      )}

      {complete && (
        <section className={s.summary} role="status">
          <p className={s.kicker}>RETURN TO COURSE</p>
          <h2>Lesson 00.01 complete</h2>
          <p>
            You identified the source room and device, distinguished alarm from
            fault, and explained the BMS monitoring boundary.
          </p>
          <div className={s.actions}>
            <button className={s.secondary} onClick={reset}>
              Replay lesson
            </button>
            <Link className={s.primary} href="/#progress">
              View my progress →
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
