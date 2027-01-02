import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sec, Tags, Goals, Trail, Step } from "../components/Bits.jsx";
import { Typer } from "../components/Typer.jsx";
import { bio, passion, soft, edu } from "../data.js";
import MiniMe from "../components/MiniMe.jsx";
import { Tilt } from "../components/Card.jsx";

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

export default function About() {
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
