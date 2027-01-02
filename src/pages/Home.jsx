import { Link } from "react-router-dom";
import World from "../components/World.jsx";
import { Typer } from "../components/Typer.jsx";
import { Safe, Slot, piece } from "../load.jsx";
import { roles } from "../data.js";

/* The sections below the town. Each is fetched and drawn shortly before it scrolls into view. */
const Intro = piece(() => import("./home/Intro.jsx"), "split");
const Strengths = piece(() => import("./home/Strengths.jsx"), "lines");
const Featured = piece(() => import("./home/Featured.jsx"), "cards");
const Drive = piece(() => import("./home/Drive.jsx"), "lines");
const Ask = piece(() => import("./home/Ask.jsx"), "band");

export default function Home() {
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
        <Safe fallback={null}><World /></Safe>
      </section>
      <div className="wrap">
        <Slot of={Intro} name="intro" /><Slot of={Strengths} name="strengths" /><Slot of={Featured} name="featured" /><Slot of={Drive} name="drive" />
      </div>
      <Slot of={Ask} name="ask" />
    </>
  );
}
