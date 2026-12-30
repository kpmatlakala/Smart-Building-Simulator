"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { ActivityArt, type Art } from "./ActivityArt";
import { useProgress } from "./progress";
import s from "./hub.module.css";

const lesson = "/courses/bms/lessons/00-01";
const nav = [
  ["home", "My learning", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"],
  [
    "course",
    "Course outline",
    "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  ],
  [
    "labs",
    "Practice labs",
    "M12 2 2 7v10l10 5 10-5V7L12 2Zm0 20V12L2 7m10 5 10-5",
  ],
  ["progress", "My progress", "M4 20v-6m7 6V8m7 12V3"],
];
const activities: {
  kind: Art;
  type: string;
  title: string;
  note: string;
  href: string;
}[] = [
  {
    kind: "walk",
    type: "Walkthrough",
    title: "Explore the building",
    note: "Visit 13 spaces in first or third person.",
    href: "/simulator",
  },
  {
    kind: "panel",
    type: "Simulation",
    title: "Fire alarm exercise",
    note: "Compare an alarm with a detector fault.",
    href: lesson + "/simulation",
  },
  {
    kind: "quiz",
    type: "Knowledge check",
    title: "Trace a building event",
    note: "Answer three questions about the signal.",
    href: lesson + "#checks",
  },
];
const outline = [
  "What is a BMS?",
  "Infrastructure",
  "Subsystems",
  "Sensors and actuators",
  "Controllers and communication",
  "Monitoring and control",
  "Alarms and events",
  "Fire & Security",
];
function subscribe(fn: () => void) {
  window.addEventListener("hashchange", fn);
  return () => window.removeEventListener("hashchange", fn);
}
function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={path} />
    </svg>
  );
}
const arrow = "M4 12h16m-6-6 6 6-6 6";
export default function LearningHub() {
  const hash = useSyncExternalStore(
    subscribe,
    () => location.hash.slice(1),
    () => "home",
  );
  const [view, label] = nav.find(([id]) => id === hash) ?? nav[0];
  const state = useProgress();
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const count = state.correctCount;
  const action =
    count === 3
      ? "Review lesson"
      : Object.values(state.feedback).some(Boolean)
        ? "Resume lesson"
        : "Start lesson";
  const showLesson =
    !query ||
    "what is a bms introduction building management systems lesson 00.01".includes(
      query,
    );
  const matches = activities.filter((a) =>
    [a.title, a.type, a.note].join(" ").toLowerCase().includes(query),
  );
  const go = () => {
    setSearch("");
    window.scrollTo(0, 0);
  };
  return (
    <div className={s.shell}>
      <aside className={s.rail}>
        <a href="#home" className={s.brand} onClick={go}>
          <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
            <path
              fill="currentColor"
              d="M1 1h38v10H1zm0 14h10v21L1 30zm14 0h10v25L15 34zm14 0h10v11l-10 6z"
            />
          </svg>
          <span>
            TDSA<small>Learning Hub</small>
          </span>
        </a>
        <nav aria-label="Learning Hub">
          {nav.map(([id, name, path]) => (
            <a
              key={id}
              href={"#" + id}
              onClick={go}
              aria-current={view === id && !query ? "page" : undefined}
            >
              <Icon path={path} />
              {name}
            </a>
          ))}
        </nav>
        <div className={s.room}>
          <small>BUILDING STUDIO</small>
          <Link href="/simulator" aria-label="Enter TDSA simulator">
            Open simulator <Icon path="M5 19 19 5M6 5h13v13" />
          </Link>
        </div>
        <div className={s.foot}>The Data Science Academy</div>
      </aside>
      <div className={s.region}>
        <header className={s.bar}>
          <label>
            <Icon path="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6" />
            <input
              type="search"
              placeholder="Search lessons and activities"
              aria-label="Search lessons and activities"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <span>
            <Icon path="M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0" />
            Learner
          </span>
        </header>
        <main className={s.main}>
          <div className={s.row}>
            <h1>{query ? "Search results" : label}</h1>
            {query ? (
              <button onClick={go}>Clear search</button>
            ) : (
              view === "home" && (
                <a href="#course" onClick={go}>
                  Course outline <Icon path={arrow} />
                </a>
              )
            )}
          </div>
          {(query ? showLesson : view === "home") && (
            <section className={s.hero}>
              <div className={s.copy}>
                <small>
                  <i />
                  Introduction to BMS &nbsp; / &nbsp; 00.01
                </small>
                <h2>What is a BMS?</h2>
                <p>
                  Follow a signal from Reception to the fire panel and see what
                  a building operator learns.
                </p>
                <div className={s.cta}>
                  <Link href={lesson}>
                    {action}
                    <Icon path={arrow} />
                  </Link>
                  <a href="#progress" onClick={go}>
                    {count} of 3 checks{" "}
                    <span>
                      <i style={{ width: (count * 100) / 3 + "%" }} />
                    </span>
                  </a>
                </div>
              </div>
              <div className={s.cutaway}>
                <Image
                  src="/tdsa-cutaway.webp"
                  alt="Cutaway of the TDSA training building"
                  width={1440}
                  height={1080}
                  priority
                  unoptimized
                />
              </div>
            </section>
          )}
          {(query || view === "labs" || view === "home") && (
            <>
              {matches.length > 0 && (
                <>
                  <h2 className={s.section}>
                    {query
                      ? "Activities"
                      : view === "labs"
                        ? "Practice and review"
                        : "Lesson activities"}
                  </h2>
                  <div className={s.grid}>
                    {matches.map((a) => (
                      <Link
                        key={a.kind}
                        aria-label={a.title}
                        href={a.href}
                        className={s.card}
                      >
                        <div data-art={a.kind}>
                          <ActivityArt kind={a.kind} />
                        </div>
                        <article>
                          <small>{a.type}</small>
                          <h3>
                            {a.title} <Icon path={arrow} />
                          </h3>
                          <p>{a.note}</p>
                        </article>
                      </Link>
                    ))}
                  </div>
                </>
              )}
              {!matches.length && !showLesson && (
                <p role="status">
                  No matching lesson or activity. Try “alarm” or “BMS”.
                </p>
              )}
              {!query && (
                <p className={s.hint}>
                  Practice only. Your answers stay in this tab for this session.
                </p>
              )}
            </>
          )}
          {!query && view === "course" && (
            <section className={s.list}>
              <h2>Introduction to BMS</h2>
              {outline.map((name, i) => (
                <div key={name}>
                  <small>00.0{i + 1}</small>
                  <strong>{name}</strong>
                  {i === 0 ? (
                    <Link href={lesson}>{action} →</Link>
                  ) : (
                    <span>Planned</span>
                  )}
                </div>
              ))}
              <p>
                Next in the pathway · Fire &amp; Security → Fire detection and
                alarm systems → Fire Alarm Installer
              </p>
            </section>
          )}
          {!query && view === "progress" && (
            <section className={s.list}>
              <h2>What is a BMS? · {count} of 3 checks</h2>
              {(["source", "meaning", "boundary"] as const).map((q, i) => (
                <div key={q}>
                  <small>0{i + 1}</small>
                  <strong>
                    {
                      [
                        "Identify the source",
                        "Compare alarm and fault",
                        "Explain the BMS boundary",
                      ][i]
                    }
                  </strong>
                  <span>
                    {state.correct[q]
                      ? "Correct"
                      : state.feedback[q]
                        ? "Try again"
                        : "Not attempted"}
                  </span>
                </div>
              ))}
              <p>
                <Link href={lesson}>{action} →</Link>
              </p>
              <p>
                Only the three knowledge checks count here. Practice in the
                simulator is ungraded. Answers last for this tab session.
              </p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
