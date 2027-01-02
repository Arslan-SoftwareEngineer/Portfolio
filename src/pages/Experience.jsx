import { PageHead, Sec, Paper, Trail, Step } from "../components/Bits.jsx";
import { experience } from "../data.js";
import Reveal from "../components/Reveal.jsx";

export default function Experience() {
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
