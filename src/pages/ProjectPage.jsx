import { Link, useParams } from "react-router-dom";
import { Sec, Buttons, Facts } from "../components/Bits.jsx";
import { projects } from "../data.js";
import ProjectArt from "../components/ProjectArt.jsx";
import Reveal from "../components/Reveal.jsx";
import SkillIcon from "../components/SkillIcon.jsx";
import { Tilt } from "../components/Card.jsx";
import NotFound from "./NotFound.jsx";

export default function ProjectPage() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i], n = projects[(i + 1) % projects.length];
  return (
    <article className="case">
      <Link to="/projects" className="back">Back to projects</Link>
      <div className="ctop">
        <div><span className="tag">{p.tag}</span><h1>{p.name}</h1><p className="sub">{p.title}</p>
          <Buttons p={p} /></div>
        <Tilt className="cart"><ProjectArt slug={p.slug} /></Tilt>
      </div>
      <Sec title="Overview"><p className="big">{p.overview}</p>{p.facts && <Reveal><Facts a={p.facts} /></Reveal>}</Sec>
      {[["problem", "The problem"], ["approach", "How it works"], ["results", "Results"]].map(([k, l]) => p[k] && <Sec key={k} title={l}><Reveal><p className="lead">{p[k]}</p></Reveal></Sec>)}
      <Sec title="Built with" say="The parts list."><ul className="parts">{p.stack.map((s, k) => <li key={s}><Reveal delay={k * 0.04}><SkillIcon name={s} /><span>{s}</span></Reveal></li>)}</ul></Sec>
      <Link to={"/projects/" + n.slug} className="next" data-say="Ready for the next one?"><ProjectArt slug={n.slug} /><span><small>Next project</small><b>{n.name}</b></span></Link>
    </article>
  );
}
