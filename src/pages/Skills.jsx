import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { PageHead, Sec } from "../components/Bits.jsx";
import { useGame } from "../game.jsx";
import { projects, skills, soft } from "../data.js";
import ProjectArt from "../components/ProjectArt.jsx";
import Reveal from "../components/Reveal.jsx";
import SkillIcon, { about } from "../components/SkillIcon.jsx";

const uses = { "Dart (Flutter)": ["Flutter", "Dart"], Groq: ["Groq", "Groq API"], "RAG pipelines": ["LangChain"], LLMs: ["Groq", "Groq API", "LangChain", "XLM-RoBERTa"], TensorFlow: ["TensorFlow", "TensorFlow Lite"] };

export default function Skills() {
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
