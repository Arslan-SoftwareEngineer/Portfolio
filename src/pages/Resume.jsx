import { ext, PageHead } from "../components/Bits.jsx";
import { projects, experience, skills, edu, pub } from "../data.js";

export default function Resume() {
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
