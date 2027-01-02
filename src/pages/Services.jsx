import { useRef, useState } from "react";
import { PageHead, Sec } from "../components/Bits.jsx";
import { useGame } from "../game.jsx";
import { Typer } from "../components/Typer.jsx";
import { services } from "../data.js";
import Reveal from "../components/Reveal.jsx";
import Form from "../components/Form.jsx";

export default function Services() {
  const [pick, setPick] = useState(""), form = useRef(), { say } = useGame();
  const choose = (t) => { setPick(t); form.current.scrollIntoView({ behavior: "smooth", block: "start" }); say(`${t}, got it. Tell me the rest below.`, "cheer"); };
  return (
    <>
      <PageHead title="Services"><p className="role">I can build <Typer words={["LLM chatbots", "RAG pipelines", "agentic automations", "mobile apps", "full-stack products"]} /></p></PageHead>
      <div className="shop">{services.map(([t, d], i) => <Reveal key={t} delay={i * 0.07} className="cell"><button type="button" aria-pressed={pick === t} onClick={() => choose(t)}><h3>{t}</h3><p>{d}</p><span>{pick === t ? "Selected" : "Request this"}</span></button></Reveal>)}</div>
      <div ref={form} className="anchor"><Sec title="Request a service" lead="Tell me about your project. Your request goes straight to my inbox." say="A few details help: what you need, by when, and any links."><Form kind="request" service={pick} /></Sec></div>
    </>
  );
}
