import { Link } from "react-router-dom";
import { ext, PageHead, Sec, Buttons, Tags, Paper, Facts } from "../components/Bits.jsx";
import { GH, projects } from "../data.js";
import ProjectArt from "../components/ProjectArt.jsx";
import Reveal from "../components/Reveal.jsx";

export default function Portfolio() {
  const flag = projects[0], demos = projects.slice(1).filter((p) => p.demos);
  return (
    <>
      <PageHead title="Portfolio" lead="My flagship work, live demos and research in one place." />
      <Reveal><div className="feature"><ProjectArt slug={flag.slug} /><div><span className="tag">Flagship, {flag.tag}</span><h2><Link className="tlink" to={"/projects/" + flag.slug}>{flag.name}</Link></h2><p>{flag.overview}</p><Tags a={flag.stack} />
        <Buttons p={flag} /></div></div></Reveal>
      <Reveal><Facts a={flag.facts} /></Reveal>
      <Sec title="Live demos" lead="Try these running in the browser." say="These you can try right in the browser.">
        <div className="demos">{demos.map((p, i) => <Reveal key={p.slug} delay={i * 0.08} className="cell"><div className="pcard"><ProjectArt slug={p.slug} /><div className="pbody"><span className="tag">{p.tag}</span><h3><Link className="tlink" to={"/projects/" + p.slug}>{p.name}</Link></h3><p>{p.short}</p>
          <Buttons p={p} /></div></div></Reveal>)}</div>
      </Sec>
      <Sec title="Published research" say="Published research, and it's about video games."><Paper /></Sec>
      <p className="all"><a href={GH} {...ext}>Browse all repositories on GitHub</a></p>
    </>
  );
}
