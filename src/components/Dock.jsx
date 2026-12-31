import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import MiniMe from "./MiniMe.jsx";
import { arrive, places, tips } from "../lines.js";
import { useGame } from "../game.jsx";

const stop = (i) => 7 + (i * 86) / (places.length - 1);
export const placeIndex = (path) => { const i = places.findIndex((p) => p.to !== "/" && path.startsWith(p.to)); return path === "/" ? 0 : i; };

/* The path along the bottom of every page. He walks it as you scroll, and runs to the next stop when you change page. */
export default function Dock() {
  const { pathname } = useLocation();
  const { line, say, mark } = useGame();
  const idx = placeIndex(pathname), at = Math.max(0, idx), next = places[(at + 1) % places.length];
  const home = pathname === "/";
  const { scrollYProgress } = useScroll();
  const x = useSpring(stop(at), { stiffness: 55, damping: 17 });
  const left = useTransform(x, (v) => `${v}vw`);
  const [pose, setPose] = useState("idle"), [flip, setFlip] = useState(1), [show, setShow] = useState(!home), [bubble, setBubble] = useState(null);
  const rest = useRef(0), tip = useRef(0), act = useRef("idle"), said = useRef("");

  const aim = useMemo(() => (p) => x.set(stop(at) + (at < places.length - 1 ? p * (86 / (places.length - 1)) * 0.62 : 0)), [at, x]);
  useMotionValueEvent(scrollYProgress, "change", aim);
  useEffect(() => { aim(0); }, [aim]);
  useMotionValueEvent(x, "change", (v) => {
    const vel = x.getVelocity();
    if (Math.abs(vel) > 1.2) { setPose("walk"); setFlip(vel > 0 ? 1 : -1); }
    clearTimeout(rest.current);
    rest.current = setTimeout(() => setPose(act.current), 110);
  });
  useEffect(() => () => clearTimeout(rest.current), []);

  // On the home page the big one is on screen first, so the dock waits until you scroll past the world.
  useEffect(() => {
    if (!home) { setShow(true); return; }
    const f = () => setShow(scrollY > innerHeight * 0.7);
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, [home]);

  useEffect(() => { // greeting per page
    setBubble(null);
    said.current = "";
    const key = /^\/projects\/./.test(pathname) ? "case" : idx < 0 ? 404 : places[at].to;
    const id = setTimeout(() => say(arrive[key], "wave"), home ? 0 : 750);
    return () => clearTimeout(id);
  }, [pathname, say]);

  useEffect(() => { // commentary per section: the last [data-say] block above the middle of the screen
    let raf = 0;
    const f = () => { if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      let cur = "";
      for (const el of document.querySelectorAll("main [data-say]")) if (el.getBoundingClientRect().top < innerHeight * 0.55) cur = el.dataset.say;
      if (cur && cur !== said.current && scrollY > 40) say(cur, "point");
      said.current = cur;
    }); };
    addEventListener("scroll", f, { passive: true });
    return () => { removeEventListener("scroll", f); cancelAnimationFrame(raf); };
  }, [pathname, say]);

  useEffect(() => {
    if (!line) return;
    setBubble(line); act.current = line.pose; setPose(line.pose);
    const id = setTimeout(() => { setBubble(null); act.current = "idle"; setPose("idle"); }, 3200 + line.text.length * 55);
    return () => clearTimeout(id);
  }, [line]);

  const poke = () => { mark("hi"); say(tips[tip.current++ % tips.length], "cheer"); };
  return (
    <motion.nav className="dock" aria-label="Path through the site" initial={false} animate={{ y: show ? 0 : 190 }} transition={{ type: "spring", stiffness: 140, damping: 22 }} inert={!show}>
      <div className="path" />
      {places.map((p, i) => (
        <Link key={p.to} to={p.to} className={"stop" + (i === idx ? " on" : "") + (i < at ? " past" : "")} style={{ left: stop(i) + "vw" }} aria-current={i === idx ? "page" : undefined}><i /><span>{p.name}</span></Link>
      ))}
      <motion.div className="walker" style={{ x: left, "--vx": left }}>
        <button type="button" onClick={poke} aria-label="Mini Arslan. Click for a tip"><span data-flip={flip}><MiniMe pose={pose} /></span></button>
        <AnimatePresence>
          {bubble && show && (
            <motion.div key={bubble.n} className="bubble" initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.22 }}>
              <button type="button" className="x" aria-label="Close message" onClick={() => { setBubble(null); act.current = "idle"; setPose("idle"); }}>×</button>
              <p>{bubble.text}</p>
              <Link className="go" to={next.to}>Next stop: {next.name}</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.nav>
  );
}
