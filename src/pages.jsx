import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Icon from "./components/Icon.jsx";
import SkillIcon, { about } from "./components/SkillIcon.jsx";
import World from "./components/World.jsx";
import Terminal from "./components/Terminal.jsx";
import Card, { Tilt } from "./components/Card.jsx";
import ProjectArt from "./components/ProjectArt.jsx";
import MiniMe from "./components/MiniMe.jsx";
import Reveal from "./components/Reveal.jsx";
import Form from "./components/Form.jsx";
import { useGame } from "./game.jsx";
import { sleep } from "./sleep.js";
import { Typer, CountUp } from "./components/Typer.jsx";
import { GH, LI, EMAIL, roles, bio, passion, goals, pillars, stats, services, projects, experience, skills, soft, edu, pub } from "./data.js";
const ext = { target: "_blank", rel: "noopener" };

const PageHead = ({ title, lead, children }) => <div className="phead"><h1>{title}</h1>{lead && <p className="lead">{lead}</p>}{children}</div>;
/* say: what the mini-me says when this section scrolls into view */
const Sec = ({ title, lead, say, children, className = "" }) => (
  <section className={"sec " + className} data-say={say}><Reveal><h2>{title}</h2>{lead && <p className="lead">{lead}</p>}</Reveal>{children}</section>
);
const Out = ({ a = [], primary }) => a.map(([label, url], i) => <a key={url} className={"btn" + (primary && !i ? " primary" : "")} href={url} {...ext}>{label}</a>);
const Tags = ({ a }) => <div className="tags">{a.map((s) => <span key={s}>{s}</span>)}</div>;
const Goals = () => <ol className="goals">{goals.map(([a, b], i) => <li key={a}><Reveal delay={i * 0.1}><svg viewBox="0 0 40 48" aria-hidden="true"><path d="M8 46V4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /><path d="M10 6h26l-7 9 7 9H10z" /></svg><div><h3>{a}</h3><p>{b}</p></div></Reveal></li>)}</ol>;
const Paper = () => <Reveal><div className="paper"><span className="tag">{pub.event}</span><h3>{pub.title}</h3><p>{pub.where}</p><p className="cite">{pub.authors}</p></div></Reveal>;
const Facts = ({ a }) => <dl className="facts">{a.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

/* Mini me waving beside his desk, for the call to action at the end of the home page. */
const DeskScene = () => (
  <div className="desk" aria-hidden="true" ref={sleep}>
    <svg viewBox="0 0 330 260" fill="none">
      <path d="M58 92q-20-12-16-38 20 6 20 34M66 92q-4-34 14-50 12 24-6 50M72 94q8-24 30-24-4 22-26 28" fill="#3FBF86" /><path d="M46 90h42l-6 40H52z" fill="#E58C6A" /><path d="M70 90h18l-6 40H68z" fill="#C96F50" />
      <path d="M132 60h110q7 0 7 7v57H125V67q0-7 7-7z" fill="#12302F" /><path d="M133 68h108v50H133z" fill="#1D4A48" />
      <path d="M143 79h30M143 89h52M151 99h36M151 109h20" stroke="#45E0A2" strokeWidth="4" strokeLinecap="round" /><path d="M181 79h22M195 99h24" stroke="#FFC94D" strokeWidth="4" strokeLinecap="round" /><path className="blinkc" d="M179 109h9" stroke="#FFFDF4" strokeWidth="4" strokeLinecap="round" />
      <path d="M112 124h150l6 6H106z" fill="#C9D8D4" />
      <path d="M284 104h26v20q0 6-6 6h-14q-6 0-6-6z" fill="#FFFDF4" /><path d="M284 109h-5q-6 0-6 6t6 6h5" stroke="#FFFDF4" strokeWidth="4" /><path d="M290 112l4 4-4 4M298 121h6" stroke="#0A7A56" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" /><path className="steam" d="M292 97q-4-6 0-11t0-11M302 97q-4-6 0-11t0-11" stroke="#BFE5D3" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 142h16v118H36zM282 142h16v118h-16z" fill="#8A6242" /><path d="M212 142h70v58h-70z" fill="#B98254" /><path d="M212 170h70M241 156h12M241 184h12" stroke="#8A6242" strokeWidth="4" strokeLinecap="round" />
      <rect x="18" y="130" width="300" height="15" rx="5" fill="#D9A06B" /><path d="M23 145h290v5H23z" fill="#8A6242" />
    </svg>
    <MiniMe pose="wave" />
  </div>
);

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap htext">
          <h1>Muhammad Arslan Jaffer</h1>
          <p className="role">I'm a <Typer words={roles} /></p>
          <p className="sub">I build AI systems that work outside the notebook. Software Engineering student at Air University, specializing in applied Deep Learning, LLM integration and agentic workflows.</p>
          <div className="cta"><Link className="btn primary" to="/projects">View projects</Link><Link className="btn" to="/services">Request services</Link><a className="btn" href="/My_Resume.pdf" download>Resume</a></div>
          <p className="keys" aria-hidden="true"><kbd>←</kbd><kbd>→</kbd> walk <kbd>↑</kbd> jump <kbd>Enter</kbd> go in</p>
        </div>
        <World />
      </section>
      <div className="wrap">
        <div className="intro" data-say="Those are my numbers so far. The terminal works, by the way. Try typing whoami.">
          <div>
            <p className="status"><i />Open to internships, collaborations and projects</p>
            <div className="stats">{stats.map(([n, l]) => <div key={l}><b><CountUp to={n} /></b><span>{l}</span></div>)}</div>
            <div className="social"><a href={GH} {...ext}><Icon name="GitHub" />GitHub</a><a href={LI} {...ext}><Icon name="LinkedIn" />LinkedIn</a><a href={"mailto:" + EMAIL}><Icon name="Email" />{EMAIL}</a></div>
          </div>
          <Terminal />
        </div>
        <Sec title="Where I'm strongest" lead="Four areas where I do my deepest work." say="Ask me about any of these four.">
          <div className="pillars">{pillars.map(([t, d], i) => <Reveal key={t} delay={i * 0.07}><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
        </Sec>
        <Sec title="Featured projects" say="Three to start with. Open one and I'll walk you through it.">
          <div className="grid">{projects.slice(0, 3).map((p, i) => <Card key={p.slug} p={p} i={i} />)}</div>
          <p className="all"><Link to="/projects">See all {projects.length} projects</Link></p>
        </Sec>
        <Sec title="What drives me" say="This is where I'm trying to get to." className="drive"><p className="big">{passion}</p><Goals /></Sec>
      </div>
      <section className="ask" data-say="If you have an idea, this is the button."><div className="wrap"><div><h2>Have a project in mind?</h2><p>AI models, RAG apps, agentic automations or full-stack products. Tell me what you need.</p><Link className="btn primary" to="/services">Request services</Link></div><DeskScene /></div></section>
    </>
  );
}

function PlayerCard() {
  const [mini, setMini] = useState(false);
  return (
    <Tilt className="player">
      <button type="button" onClick={() => setMini(!mini)} aria-label={mini ? "Show my photo" : "Show my mini-me"}>
        <AnimatePresence initial={false}>
          <motion.span key={mini ? "m" : "p"} className={mini ? "pm" : "pp"} initial={{ clipPath: "circle(0% at 85% 92%)" }} animate={{ clipPath: "circle(150% at 85% 92%)" }} transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}>
            {mini ? <MiniMe pose="wave" /> : <img src="/arslan.webp" width="520" height="650" alt="Portrait of Muhammad Arslan Jaffer" />}
          </motion.span>
        </AnimatePresence>
        <span className="swap">{mini ? "Real me" : "Mini me"}</span>
      </button>
      <dl><div><dt>Class</dt><dd>Software Engineer & AI Developer</dd></div><div><dt>Base</dt><dd>Rawalpindi, Pakistan</dd></div><div><dt>Guild</dt><dd>Air University, Islamabad</dd></div></dl>
    </Tilt>
  );
}

export function About() {
  return (
    <>
      <div className="about">
        <div>
          <h1>I'm Arslan</h1>
          <p className="role">Right now I'm <Typer words={["going deeper into AI", "building Parwarish.ai", "exploring agentic workflows", "training and evaluating models"]} /></p>
          <p className="big">{bio}</p><p className="lead">{passion}</p>
          <h2 className="small">Strengths</h2><Tags a={soft} />
        </div>
        <PlayerCard />
      </div>
      <Sec title="Where I'm headed" say="Three flags I'm walking towards."><Goals /></Sec>
      <Sec title="Education" say="The tutorial levels."><Trail>{edu.map(([a, b, c], i) => <Step key={a} now={!i} title={a} meta={c} text={b} />)}</Trail></Sec>
    </>
  );
}

const uses = { "Dart (Flutter)": ["Flutter", "Dart"], Groq: ["Groq", "Groq API"], "RAG pipelines": ["LangChain"], LLMs: ["Groq", "Groq API", "LangChain", "XLM-RoBERTa"], TensorFlow: ["TensorFlow", "TensorFlow Lite"] };
export function Skills() {
  const { mark, say } = useGame();
  const [sel, setSel] = useState("Python"), [seen, setSeen] = useState(0);
  const cat = Object.keys(skills).find((k) => skills[k].includes(sel));
  const used = projects.filter((p) => p.stack.some((s) => (uses[sel] || [sel]).includes(s)));
  const choose = (s) => { setSel(s); mark("item"); if (!seen) say("Good pick. The panel shows where I've used it.", "think"); setSeen(1); };
  return (
    <>
      <PageHead title="Skills and tools" lead="The languages, frameworks and tools I use to take AI work from idea to production. Pick one to see where it's been used." />
      <div className="inv">
        <div className="shelves">{Object.entries(skills).map(([k, v], i) => (
          <Reveal key={k} delay={i * 0.05}><h2 className="small">{k}</h2><div className="slots">{v.map((s) => <button key={s} type="button" aria-pressed={sel === s} onClick={() => choose(s)}>{sel === s && <motion.i layoutId="slot" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}<SkillIcon name={s} /><span>{s}</span></button>)}</div></Reveal>))}</div>
        <aside className="inspect" aria-live="polite">
          <AnimatePresence mode="wait"><motion.div key={sel} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.16 }}>
            <motion.div className="biglogo" initial={{ scale: 0.35, rotate: -14 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 320, damping: 15 }}><SkillIcon name={sel} /></motion.div>
            <div className="itext"><p className="tag">{cat}</p><h3>{sel}</h3>{about[sel] && <p className="what">{about[sel]}</p>}
            {used.length ? <><p>Used in {used.length} {used.length > 1 ? "projects" : "project"} here</p><ul>{used.map((p) => <li key={p.slug}><Link to={"/projects/" + p.slug}><ProjectArt slug={p.slug} /><span>{p.name}</span></Link></li>)}</ul></> : <p>In my toolkit, but not listed on one of the projects here.</p>}</div>
          </motion.div></AnimatePresence>
        </aside>
      </div>
      <Sec title="How I work with people" say="Tools are half of it. This is the other half."><Reveal><ul className="soft">{soft.map((s) => <li key={s}><SkillIcon name={s} />{s}</li>)}</ul></Reveal></Sec>
    </>
  );
}

function Trail({ children }) {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const y = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  return <div className="trail" ref={ref}><motion.i style={{ scaleY: y }} />{children}</div>;
}
const Step = ({ title, meta, text, now, say }) => (
  <Reveal><div className={"step" + (now ? " now" : "")} data-say={say}><p className="meta">{meta}</p><h3>{title}</h3><p>{text}</p></div></Reveal>
);
export function Experience() {
  const work = experience.filter((e) => e.place), lead = experience.filter((e) => !e.place);
  return (
    <>
      <PageHead title="Experience" lead="Industry internships, campus leadership and published research." />
      <Trail>{work.map((e) => <Step key={e.role + e.org} now={e.now} title={`${e.role}, ${e.org}`} meta={`${e.when}, ${e.place}`} text={e.text} />)}</Trail>
      <Sec title="Leadership" say="Side quests: rescuing animals and leading a design team."><div className="pillars two">{lead.map((e, i) => <Reveal key={e.org} delay={i * 0.08}><span className="tag">{e.role}</span><h3>{e.org}</h3><p>{e.text}</p></Reveal>)}</div></Sec>
      <Sec title="Publication" say="Our paper on LLMs and accessibility in games."><Paper /></Sec>
    </>
  );
}

export function Projects() {
  const [f, setF] = useState("All");
  const cats = ["All", "AI & ML", "Mobile", "Full-stack"];
  const list = projects.filter((p) => f === "All" || p.cat.includes(f));
  return (
    <>
      <PageHead title="Projects" lead="Open any project for its case study." />
      <div className="filters" role="group" aria-label="Filter projects">{cats.map((c) => <button key={c} type="button" aria-pressed={f === c} onClick={() => setF(c)}>{f === c && <motion.i layoutId="filt" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}<span>{c}</span></button>)}</div>
      <motion.div layout className="grid"><AnimatePresence mode="popLayout">{list.map((p, i) => <motion.div layout key={p.slug} className="cell" exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}><Card p={p} i={i} h="h2" /></motion.div>)}</AnimatePresence></motion.div>
    </>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i], n = projects[(i + 1) % projects.length];
  return (
    <article className="case">
      <Link to="/projects" className="back">Back to projects</Link>
      <div className="ctop">
        <div><span className="tag">{p.tag}</span><h1>{p.name}</h1><p className="sub">{p.title}</p>
          <div className="cta"><Out a={p.demos} primary /><Out a={p.repos || [["My GitHub profile", GH]]} primary={!p.demos} /></div></div>
        <Tilt className="cart"><ProjectArt slug={p.slug} /></Tilt>
      </div>
      <Sec title="Overview"><p className="big">{p.overview}</p>{p.facts && <Reveal><Facts a={p.facts} /></Reveal>}</Sec>
      {[["problem", "The problem"], ["approach", "How it works"], ["results", "Results"]].map(([k, l]) => p[k] && <Sec key={k} title={l}><Reveal><p className="lead">{p[k]}</p></Reveal></Sec>)}
      <Sec title="Built with" say="The parts list."><ul className="parts">{p.stack.map((s, k) => <li key={s}><Reveal delay={k * 0.04}><SkillIcon name={s} /><span>{s}</span></Reveal></li>)}</ul></Sec>
      <Link to={"/projects/" + n.slug} className="next" data-say="Ready for the next one?"><ProjectArt slug={n.slug} /><span><small>Next project</small><b>{n.name}</b></span></Link>
    </article>
  );
}

export function Portfolio() {
  const flag = projects[0], demos = projects.slice(1).filter((p) => p.demos);
  return (
    <>
      <PageHead title="Portfolio" lead="My flagship work, live demos and research in one place." />
      <Reveal><div className="feature"><ProjectArt slug={flag.slug} /><div><span className="tag">Flagship, {flag.tag}</span><h2>{flag.name}</h2><p>{flag.overview}</p><Tags a={flag.stack} />
        <div className="cta"><Link className="btn primary" to={"/projects/" + flag.slug}>Read case study</Link><Out a={flag.demos} /><Out a={flag.repos} /></div></div></div></Reveal>
      <Reveal><Facts a={flag.facts} /></Reveal>
      <Sec title="Live demos" lead="Try these running in the browser." say="These you can try right in the browser.">
        <div className="demos">{demos.map((p, i) => <Reveal key={p.slug} delay={i * 0.08} className="cell"><div className="pcard"><ProjectArt slug={p.slug} /><div className="pbody"><span className="tag">{p.tag}</span><h3>{p.name}</h3><p>{p.short}</p>
          <div className="cta"><Out a={p.demos} primary /><Link className="btn" to={"/projects/" + p.slug}>Case study</Link></div></div></div></Reveal>)}</div>
      </Sec>
      <Sec title="Published research" say="Published research, and it's about video games."><Paper /></Sec>
      <p className="all"><a href={GH} {...ext}>Browse all repositories on GitHub</a></p>
    </>
  );
}

export function Resume() {
  return (
    <>
      <PageHead title="Resume" lead="Software Engineering student specializing in applied Deep Learning, LLM integration and agentic workflows."><div className="cta"><a className="btn primary" href="/My_Resume.pdf" download>Download PDF</a><a className="btn" href="/My_Resume.pdf" {...ext}>Open in new tab</a></div></PageHead>
      <div className="sheet">
        <section><h2>Experience</h2><div>{experience.map((e) => <div className="rrow" key={e.role + e.org}><h3>{e.role}, {e.org}</h3><span>{e.when}</span><p>{e.text}</p></div>)}</div></section>
        <section><h2>Education</h2><div>{edu.map(([a, b, c]) => <div className="rrow" key={a}><h3>{a}</h3><span>{c}</span><p>{b}</p></div>)}</div></section>
        <section><h2>Technical skills</h2><div>{Object.entries(skills).map(([k, v]) => <div className="rrow" key={k}><h3>{k}</h3><p>{v.join(", ")}</p></div>)}</div></section>
        <section><h2>Projects</h2><div>{projects.map((p) => <div className="rrow" key={p.slug}><h3>{p.name}</h3><p>{p.short}</p></div>)}</div></section>
        <section><h2>Publication</h2><div><p>{pub.authors}, "{pub.title}," {pub.event}.</p></div></section>
      </div>
    </>
  );
}

export function Services() {
  const [pick, setPick] = useState(""), form = useRef(), { say } = useGame();
  const choose = (t) => { setPick(t); form.current.scrollIntoView({ behavior: "smooth", block: "start" }); say(`${t}, got it. Tell me the rest below.`, "cheer"); };
  return (
    <>
      <PageHead title="Services"><p className="role">I can build <Typer words={["LLM chatbots", "RAG pipelines", "agentic automations", "mobile apps", "full-stack products"]} /></p></PageHead>
      <div className="shop">{services.map(([t, d], i) => <Reveal key={t} delay={i * 0.07} className="cell"><button type="button" aria-pressed={pick === t} onClick={() => choose(t)}><h3>{t}</h3><p>{d}</p><span>{pick === t ? "Selected" : "Request this"}</span></button></Reveal>)}</div>
      <div ref={form} className="anchor"><Sec title="Request a service" lead="Tell me about your project. Your request goes straight to my inbox." say="A few details help: what you need, by when, and any links."><Form kind="request" service={pick} /></Sec></div>
    </>
  );
}

export function Contact() {
  const items = [["Email", EMAIL, "mailto:" + EMAIL], ["GitHub", "Arslan-SoftwareEngineer", GH], ["LinkedIn", "muhammad-arslan-jaffer", LI], ["Based in", "Rawalpindi, Pakistan"]];
  return (
    <>
      <PageHead title="Contact" lead="Open to internships, research collaborations and AI projects. Email is the fastest way to reach me." />
      <div className="contact">
        <div className="ways">{items.map(([k, v, h]) => <div key={k}><i><Icon name={k} /></i><p className="k">{k}</p><p className="v">{h ? <a href={h} {...(k === "Email" ? {} : ext)}>{v}</a> : v}</p></div>)}</div>
        <div><h2 className="small">Send a message</h2><Form kind="contact" /></div>
      </div>
      <p className="all"><Link to="/services">Need a service? Request it here</Link></p>
    </>
  );
}

export function NotFound() {
  return <div className="nf"><MiniMe pose="think" /><PageHead title="Page not found" lead="That page doesn't exist."><Link className="btn primary" to="/">Back to home</Link></PageHead></div>;
}
