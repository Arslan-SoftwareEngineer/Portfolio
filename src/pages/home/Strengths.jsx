import { Sec } from "../../components/Bits.jsx";
import { pillars } from "../../data.js";
import Reveal from "../../components/Reveal.jsx";

export default function Strengths() {
  return (
    <Sec title="Where I'm strongest" lead="Four areas where I do my deepest work." say="Ask me about any of these four.">
      <div className="pillars">{pillars.map(([t, d], i) => <Reveal key={t} delay={i * 0.07}><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
    </Sec>
  );
}
