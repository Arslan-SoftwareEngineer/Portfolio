/* Small building blocks shared by the pages. */
import { useId, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { goals, pub } from "../data.js";
export const ext = { target: "_blank", rel: "noopener" };

export const PageHead = ({ title, lead, children }) => <div className="phead"><h1>{title}</h1>{lead && <p className="lead">{lead}</p>}{children}</div>;
/* say: what the mini-me says when this section scrolls into view */
export const Sec = ({ title, lead, say, children, className = "" }) => (
  <section className={"sec " + className} data-say={say}><Reveal><h2>{title}</h2>{lead && <p className="lead">{lead}</p>}</Reveal>{children}</section>
);
/* One demo button per app and one code button. With several repos, that button opens the choice below it. */
export const Buttons = ({ p }) => {
  const [open, setOpen] = useState(false), id = useId(), { demos = [], repos = [] } = p;
  if (!demos.length && !repos.length) return null;
  const many = repos.length > 1;
  return (
    <div className="cta">
      {[...demos, ...(many ? [] : repos)].map(([label, url], i) => <a key={url} className={"btn" + (i ? "" : " primary")} href={url} {...ext}>{label}</a>)}
      {many && <button type="button" className="btn pick" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>View on GitHub<svg viewBox="0 0 12 8" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1.500 1.500L6 6l4.500-4.500" /></svg></button>}
      {many && <ul id={id} className="repos" hidden={!open}>{repos.map(([label, url]) => <li key={url}><a href={url} {...ext}>{label}</a></li>)}</ul>}
    </div>
  );
};
export const Tags = ({ a }) => <div className="tags">{a.map((s) => <span key={s}>{s}</span>)}</div>;
export const Goals = () => <ol className="goals">{goals.map(([a, b], i) => <li key={a}><Reveal delay={i * 0.1}><svg viewBox="0 0 40 48" aria-hidden="true"><path d="M8 46V4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /><path d="M10 6h26l-7 9 7 9H10z" /></svg><div><h3>{a}</h3><p>{b}</p></div></Reveal></li>)}</ol>;
export const Paper = () => <Reveal><div className="paper"><span className="tag">{pub.event}</span><h3>{pub.title}</h3><p>{pub.where}</p><p className="cite">{pub.authors}</p></div></Reveal>;
export const Facts = ({ a }) => <dl className="facts">{a.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

export function Trail({ children }) {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const y = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  return <div className="trail" ref={ref}><motion.i style={{ scaleY: y }} />{children}</div>;
}
export const Step = ({ title, meta, text, now, say }) => (
  <Reveal><div className={"step" + (now ? " now" : "")} data-say={say}><p className="meta">{meta}</p><h3>{title}</h3><p>{text}</p></div></Reveal>
);
