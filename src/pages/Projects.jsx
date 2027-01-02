import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PageHead } from "../components/Bits.jsx";
import { projects } from "../data.js";
import Card from "../components/Card.jsx";

export default function Projects() {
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
