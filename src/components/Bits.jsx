/* Small building blocks shared by the pages. */
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { goals, pub } from "../data.js";
export const ext = { target: "_blank", rel: "noopener" };

export const PageHead = ({ title, lead, children }) => <div className="phead"><h1>{title}</h1>{lead && <p className="lead">{lead}</p>}{children}</div>;
/* say: what the mini-me says when this section scrolls into view */
export const Sec = ({ title, lead, say, children, className = "" }) => (
  <section className={"sec " + className} data-say={say}><Reveal><h2>{title}</h2>{lead && <p className="lead">{lead}</p>}</Reveal>{children}</section>
);
export const Buttons = ({ p }) => { const all = [...(p.demos || []), ...(p.repos || [])]; return all.length > 0 && <div className="cta">{all.map(([label, url], i) => <a key={url} className={"btn" + (i ? "" : " primary")} href={url} {...ext}>{label}</a>)}</div>; };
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
