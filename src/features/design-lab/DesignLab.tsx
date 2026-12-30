"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { devices } from "@/features/fire/scenario";
import type { mountStudy } from "@/features/fire/study";
import s from "./design-lab.module.css";

type View = "learn" | "studio" | "builder";
type IconName = "grid" | "book" | "building" | "edit" | "arrow" | "play" | "signal" | "check" | "search";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    grid: <><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" /></>,
    book: <><path d="M12 5v16M3 3l9 2 9-2v16l-9 2-9-2z" /></>,
    building: <><path d="M4 21V7l8-4 8 4v14zM9 21v-5h6v5M8 8h1m6 0h1M8 12h1m6 0h1" /></>,
    edit: <><path d="m4 16-1 5 5-1L21 7l-4-4zM14 6l4 4" /></>,
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    play: <path d="m8 4 12 8-12 8z" />,
    signal: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    search: <><circle cx="10" cy="10" r="6" /><path d="m15 15 6 6" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" aria-hidden="true">{paths[name]}</svg>;
}

const views: { id: View; label: string; icon: IconName; number: string }[] = [
  { id: "learn", label: "Learning Hub", icon: "book", number: "01" },
  { id: "studio", label: "Building Studio", icon: "building", number: "02" },
  { id: "builder", label: "Lesson Builder", icon: "edit", number: "03" },
];

const courses = [
  { code: "00", title: "Introduction to BMS", category: "FOUNDATION", description: "Read a building. Trace a signal. Understand the bigger picture.", meta: "8 planned lessons", available: true, graphic: "building" as IconName },
  { code: "01", title: "Fire & Security", category: "SPECIALISATION", description: "Connect devices, local systems and the operator’s view.", meta: "8 planned lessons", available: false, graphic: "signal" as IconName },
  { code: "02", title: "Fire Alarm Installer", category: "PILOT PATHWAY", description: "From component knowledge to installation practice.", meta: "Proposed programme", available: false, graphic: "grid" as IconName },
];

function BuildingImage({ hero = false }: { hero?: boolean }) {
  return <Image src="/TDSA_FloorPlan_v0.3/TDSA_Study_01.png" alt="Supplied TDSA Study 01 cutaway render showing rooms, circulation and the outdoor yard" fill sizes={hero ? "(max-width: 760px) 90vw, 45vw" : "(max-width: 1000px) 95vw, 60vw"} className={s.buildingImage} priority={hero} />;
}

function ModelView({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pins = useRef<HTMLDivElement>(null);
  const view = useRef<ReturnType<typeof mountStudy> | null>(null);
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    let active = true;
    import("@/features/fire/study").then(({ mountStudy }) => {
      if (!active || !canvas.current || !pins.current) return;
      try {
        view.current = mountStudy(canvas.current, Array.from(pins.current.querySelectorAll("button")),
          () => { if (active) setStatus("ready"); }, () => { if (active) setStatus("failed"); });
      } catch { setStatus("failed"); }
    }).catch(() => { if (active) setStatus("failed"); });
    return () => { active = false; view.current?.dispose(); view.current = null; };
  }, []);
  return <div className={s.model}>
    <canvas ref={canvas} aria-label="Interactive TDSA building. Drag to orbit; scroll or pinch to zoom. Select devices using the adjacent list." />
    <div ref={pins} hidden={status !== "ready"}>{devices.map((device, index) => <button key={device.id} className={s.pin} aria-pressed={selected === index} onClick={() => onSelect(index)}>{device.id}</button>)}</div>
    {status !== "ready" && <div className={s.modelMessage} role="status">{status === "loading" ? "Loading Study 01…" : "3D unavailable. Select a device in the inspector to explore the signal trace."}</div>}
    {status === "ready" && <button className={s.resetView} onClick={() => view.current?.reset()}>Reset camera</button>}
  </div>;
}

export default function DesignLab() {
  const [view, setView] = useState<View>("learn");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [trace, setTrace] = useState(0);
  const [interactive, setInteractive] = useState(false);
  const [draftTitle, setDraftTitle] = useState("What is a BMS?");
  const [draftObjective, setDraftObjective] = useState("Trace a signal from a room to its local system and the building overview.");
  const [block, setBlock] = useState(0);
  const [preview, setPreview] = useState(false);
  const device = devices[selected];
  const filtered = courses.filter(course => `${course.title} ${course.category}`.toLowerCase().includes(query.toLowerCase()));

  function changeView(next: View) { setView(next); setPreview(false); }
  function selectDevice(index: number) { setSelected(index); setTrace(0); }

  return <div className={s.app}>
    <a className={s.skip} href="#concept-content">Skip to content</a>
    <aside className={s.sidebar} aria-label="Concept navigation">
      <Link href="/" className={s.brand} aria-label="TDSA home"><span className={s.brandMark}>t<span>·</span></span><span>TDSA<span className={s.brandSub}>BUILT TO UNDERSTAND.</span></span></Link>
      <div className={s.workspaceLabel}>LEARNING ENVIRONMENT <span>V.01</span></div>
      <nav>{views.map(item => <button key={item.id} aria-label={item.label} onClick={() => changeView(item.id)} aria-current={view === item.id ? "page" : undefined}><Icon name={item.icon} /><span>{item.label}</span><small>{item.number}</small></button>)}</nav>
      <div className={s.sidebarSection}><span className={s.eyebrow}>YOUR LEARNING PATH</span><div className={s.path}><span>Building Management Systems</span><span>Fire & Security</span><span>Fire Detection & Alarm</span><strong>Fire Alarm Installer</strong></div></div>
      <div className={s.sidebarBottom}><div className={s.smallMark}>↗</div><strong>One building.<br />Many ways to learn.</strong><p>From the first concept to hands-on technical practice.</p><Link href="/simulator">Open current simulator <Icon name="arrow" size={16} /></Link><div className={s.modeLabel}>DESIGN STUDY / 29.12.2026</div></div>
    </aside>

    <div className={s.workspace}>
      <header className={s.topbar}><div className={s.breadcrumb}>TDSA <span>/</span> BMS <span>/</span> <strong>{views.find(item => item.id === view)?.label}</strong></div><div className={s.topbarRight}><span className={s.conceptBadge}>INTERACTIVE CONCEPT</span><span className={s.profile}>TD</span></div></header>
      <div className={s.notice}>Proposed platform experience <span>·</span> Sample content and temporary interactions for design review.</div>
      <main id="concept-content" className={view === "studio" ? s.studioMain : s.main}>
        {view === "learn" && <>
          <div className={s.pageHeading}><div><p className={s.eyebrow}>THEORY MEETS THE REAL WORLD</p><h1>Your learning workspace<span>.</span></h1></div><span className={s.issue}>BMS / FOUNDATION SERIES</span></div>
          <section className={s.hero} aria-labelledby="hero-title"><div className={s.heroCopy}><span className={s.darkLabel}>00.01 / START HERE</span><h2 id="hero-title">Understand the system.<br />Step inside<br />the building<span>.</span></h2><p>Explore how a building communicates — from a single device to the operator’s overview.</p><div className={s.heroActions}><button className={s.primary} onClick={() => changeView("studio")}>Explore the studio <Icon name="arrow" size={18} /></button><Link className={s.textLink} href="/courses/bms/lessons/00-01">Open current lesson ↗</Link></div><span className={s.heroFoot}>01 BUILDING <span>·</span> 13 SPACES <span>·</span> CONNECTED LEARNING</span></div><div className={s.heroBuilding}><BuildingImage hero /><span className={s.drawingLabel}>TDSA PREMISES / STUDY 01</span><div className={s.drawingStamp}>BUILDING<br /><b>01</b><span>CUTAWAY STUDY</span></div></div></section>
          <div className={s.journeyStrip}>{[{ n: "01", title: "Learn the principle", text: "A clear, focused lesson", icon: "book" as IconName }, { n: "02", title: "See it in context", text: "The building becomes your lab", icon: "building" as IconName }, { n: "03", title: "Explain the result", text: "Reflect, practise and retry", icon: "check" as IconName }].map(step => <div key={step.n}><span className={s.stepNumber}>{step.n}</span><Icon name={step.icon} /><div><strong>{step.title}</strong><span>{step.text}</span></div></div>)}</div>
          <section aria-labelledby="pathways-heading"><div className={s.sectionHeading}><div><p className={s.eyebrow}>BUILD YOUR UNDERSTANDING</p><h2 id="pathways-heading">Explore the learning path</h2></div><label className={s.search}><Icon name="search" size={17} /><input aria-label="Find a learning pathway" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a pathway…" /></label></div><div className={s.courseGrid}>{filtered.map(course => <article className={s.course} key={course.code}><div className={s.courseGraphic} data-course={course.code}><span>{course.code}</span><div className={s.graphicLines} /><Icon name={course.graphic} size={74} /><span className={s.courseCategory}>{course.category}</span></div><div className={s.courseBody}><div className={s.courseMeta}>{course.meta}<span>{course.available ? "FIRST LESSON READY" : "PLANNED"}</span></div><h3>{course.title}</h3><p>{course.description}</p>{course.available ? <button className={s.courseAction} onClick={() => changeView("studio")}>Preview learning experience <Icon name="arrow" size={18} /></button> : <span className={s.planned}>Curriculum direction · proposed</span>}</div></article>)}</div>{filtered.length === 0 && <p className={s.empty} role="status">No matching pathways. Try “BMS” or “Fire”.</p>}</section>
          <footer className={s.footer}><span>THE DATA SCIENCE ACADEMY</span><span>LEARN IT. TRACE IT. UNDERSTAND IT.</span></footer>
        </>}

        {view === "studio" && <>
          <div className={s.studioHeader}><div><p className={s.eyebrow}>SIMULATION STUDIO / LESSON 00.01</p><h1>The building is your classroom<span>.</span></h1></div><button className={s.secondary} onClick={() => changeView("learn")}>← Learning Hub</button></div>
          <div className={s.studioGrid}><section className={s.scene} aria-label="Building study"><div className={s.sceneTop}><span><b>STUDY 01</b> / TDSA PREMISES</span><span>{interactive ? "INTERACTIVE 3D" : "ARCHITECTURAL RENDER"}</span></div><div className={s.sceneViewport}>{interactive ? <ModelView selected={selected} onSelect={selectDevice} /> : <BuildingImage />}</div><div className={s.sceneBottom}><span>GROUND LEVEL <span>—</span> 13 SPACES</span><button onClick={() => setInteractive(!interactive)}>{interactive ? "Use static render" : "Load interactive 3D"} <Icon name={interactive ? "grid" : "play"} size={15} /></button></div><div className={s.sceneCaption}><span>BUILDING SYSTEMS / FIRE DETECTION</span><h2>Every signal starts somewhere.</h2><p>Select a device. Follow its indication from the room to the building overview.</p></div></section>
            <aside className={s.inspector} aria-label="Device inspector"><div className={s.inspectorTitle}><Icon name="signal" /><span>SYSTEM INSPECTOR</span><span>01</span></div><div className={s.inspectorSection}><span className={s.eyebrow}>YOUR OBJECTIVE</span><p>Identify the source.<br />Understand the boundary.</p><small>Illustrative trace · fictional devices</small></div><div className={s.inspectorSection}><span className={s.eyebrow}>SELECT A SIGNAL</span><div className={s.deviceList}>{devices.map((item, index) => <button key={item.id} onClick={() => selectDevice(index)} aria-pressed={selected === index}><span><b>{item.id}</b><small>{item.room}</small></span><span className={s.signalBadge} data-fault={index === 1}>{item.signal.toUpperCase()}</span></button>)}</div></div><div className={s.inspectorSection}><span className={s.eyebrow}>SELECTED EQUIPMENT</span><h3>{device.kind}</h3><dl><div><dt>Location</dt><dd>{device.room}</dd></div><div><dt>Originating system</dt><dd>Local fire system</dd></div><div><dt>Sample indication</dt><dd>{device.signal}</dd></div><div><dt>BMS permissions</dt><dd>Read-only overview</dd></div></dl></div><div className={s.boundary}><span>↳ MONITORING BOUNDARY</span><p>The BMS reports the indication. Control remains with the local fire system.</p></div><Link href="/courses/bms/lessons/00-01" className={s.inspectorLink}>Try the current lesson <Icon name="arrow" size={17} /></Link></aside>
          </div>
          <section className={s.tracePanel} aria-label="Illustrative signal trace"><div className={s.traceHeading}><span className={s.eyebrow}>FOLLOW THE SIGNAL</span><span className={s.traceCount}>STEP 0{trace + 1} / 03</span></div><div className={s.traceSteps}>{[{ label: "Source device", value: `${device.id} · ${device.room}` }, { label: "Local fire panel", value: `Receives ${device.signal.toLowerCase()} indication` }, { label: "BMS overview", value: "Displays location + indication" }].map((step, index) => <div key={step.label} data-active={index <= trace}><span>{index < trace ? "✓" : `0${index + 1}`}</span><div><b>{step.label}</b><small>{step.value}</small></div>{index < 2 && <Icon name="arrow" size={18} />}</div>)}</div><div className={s.traceBottom}><p aria-live="polite">{[`${device.id} originates ${device.signal === "Alarm" ? "an alarm" : "a fault"} indication in ${device.room}.`, "The local fire system receives the device indication.", "The building overview reports the event; this does not grant fire-panel control."][trace]}</p><button className={s.primary} onClick={() => setTrace(trace === 2 ? 0 : trace + 1)}>{trace === 2 ? "Replay trace" : "Next signal step"}<Icon name="arrow" size={16} /></button></div></section>
          <p className={s.studioNote}>Design preview: the signal trace illustrates a proposed display. It does not operate or connect to equipment. <Link href="/simulator">Open current walkable simulator ↗</Link></p>
        </>}

        {view === "builder" && <>
          <div className={s.pageHeading}><div><p className={s.eyebrow}>INSTRUCTOR WORKSPACE / PROPOSED</p><h1>Build understanding<span>.</span></h1></div><button className={s.primary} onClick={() => setPreview(!preview)}>{preview ? "Back to editing" : "Preview draft"}<Icon name="play" size={16} /></button></div>
          <div className={s.builderBanner}><span className={s.darkLabel}>DRAFT / 00.01</span><span>Introduction to BMS <span>/</span> {draftTitle || "Untitled lesson"}</span><span>Edits last for this visit only</span></div>
          <div className={s.builderGrid}><aside className={s.outline}><span className={s.eyebrow}>LESSON STRUCTURE</span>{["Site briefing", "Building activity", "Knowledge check"].map((title, index) => <button key={title} onClick={() => { setBlock(index); setPreview(false); }} aria-pressed={block === index}><span>0{index + 1}</span><div><strong>{title}</strong><small>{["Introduce the objective", "Connect lesson + scenario", "Check understanding"][index]}</small></div></button>)}<div className={s.outlineNote}>A lesson is more than a quiz.<br />Connect the brief, building activity and reflection.</div></aside>
            <section className={s.editor} aria-label={preview ? "Draft preview" : "Lesson draft editor"}>
              {preview ? <><span className={s.eyebrow}>LEARNER PREVIEW / TEMPORARY DRAFT</span><h2>{draftTitle || "Untitled lesson"}</h2><p className={s.previewObjective}>{draftObjective || "Add a learning objective."}</p><div className={s.previewCard}><Icon name="building" size={40} /><h3>One event. Three perspectives.</h3><p>Start at the device, follow the signal to the local panel, then read the building overview.</p><button className={s.primary} onClick={() => changeView("studio")}>Preview building activity <Icon name="arrow" size={16} /></button></div></> : <>
                <div className={s.editorHeading}><span className={s.eyebrow}>BLOCK 0{block + 1}</span><span>CONCEPT EDITOR</span></div><h2>{["Give the lesson a purpose.", "Put the principle in context.", "Ask for understanding."][block]}</h2>
                {block === 0 && <><label className={s.field}>Lesson title<input value={draftTitle} onChange={event => setDraftTitle(event.target.value)} maxLength={100} /></label><label className={s.field}>Learning objective<textarea value={draftObjective} onChange={event => setDraftObjective(event.target.value)} rows={4} maxLength={600} /></label><div className={s.editorCallout}><Icon name="book" /><p>Start with what the learner should be able to explain. Keep the building activity connected to that outcome.</p></div></>}
                {block === 1 && <><div className={s.activityCard}><div><Icon name="building" size={34} /><span className={s.eyebrow}>LINKED BUILDING ACTIVITY</span><h3>Trace a building signal</h3><p>TDSA Study 01 · Reception + Server room</p></div><span className={s.activityCode}>BMS-00.01</span></div><dl className={s.activityDetails}><div><dt>Mode</dt><dd>Guided learning</dd></div><div><dt>Equipment</dt><dd>MCP-01 / SD-02</dd></div><div><dt>Equivalent activity</dt><dd>Keyboard-accessible signal trace</dd></div><div><dt>Evidence direction</dt><dd>Explain source, indication and control boundary</dd></div></dl><button className={s.secondary} onClick={() => changeView("studio")}>Preview studio layout <Icon name="arrow" size={16} /></button></>}
                {block === 2 && <><div className={s.question}><span className={s.eyebrow}>SAMPLE QUESTION / SINGLE ANSWER</span><h3>What does the BMS overview tell the operator?</h3>{["The originating device, location and indication", "That the BMS can reset every fire panel", "That every indication means a fire"].map((choice, index) => <div key={choice} className={s.choice}><span>{index === 0 ? <Icon name="check" size={15} /> : String.fromCharCode(65 + index)}</span>{choice}{index === 0 && <small>EXPECTED</small>}</div>)}</div><div className={s.editorCallout}><Icon name="signal" /><p>Feedback: the overview provides visibility. Actions available at the local fire system remain a separate responsibility.</p></div><p className={s.muted}>Proposed formative question. Formal scoring requires versioned rubrics and server validation.</p></>}
              </>}
            </section></div><p className={s.muted}>Authoring, publishing, learner records and instructor roles are proposed. This preview stores no data.</p>
        </>}
      </main>
    </div>
  </div>;
}
