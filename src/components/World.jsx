import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import MiniMe from "./MiniMe.jsx";
import Building from "./Buildings.jsx";
import { places, WORLD_W as W } from "../lines.js";
import { skills } from "../data.js";
import { useGame } from "../game.jsx";
import { useIris } from "./Iris.jsx";
import { preload } from "../pages.jsx";
import { sleep } from "../sleep.js";

const GROUND = 92, BLOCK_Y = 214, RUN = 390, DASH = 640, JUMP = 640, G = 1900;
const blocks = Object.entries(skills).map(([name, items], i) => ({ name, items, x: [775, 1146, 1525, 1916, 2296][i] })).filter((b) => b.x);
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = () => matchMedia("(hover: none)").matches;
const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
let lastX = null; // where he was standing when you left, so he is there when you come back

/* The whole landscape is worked out once. Only the stretch near the screen is ever drawn: see Scenery. */
const land = (() => {
  const r = rnd(7), peaks = [], hills = [], trees = [], code = [], stars = [];
  for (let x = -80; x < 2400; x += 190 + r() * 130) peaks.push([x, 170 + r() * 130, 190 + r() * 90]);
  for (let x = -100; x < 2900; x += 260 + r() * 80) hills.push([x, 70 + r() * 60, 230 + r() * 90]);
  for (let x = 20; x < W; x += 60 + r() * 120) trees.push([x, 60 + r() * 60, r() > 0.45]);
  const near = (x) => places.some((p) => Math.abs(p.x - x) < 95);
  for (let row = 0; row < 4; row++) for (let x = 30 + (row % 3) * 26; x < W;) { const w = 24 + r() * 96; if (!near(x + w / 2)) code.push([x, 26 + row * 18, w, Math.floor(r() * 5)]); x += w + 14 + (r() > 0.8 ? 90 : 0); }
  for (let i = 0; i < 70; i++) stars.push([r() * 1900, r() * 420, 0.8 + r() * 1.6]);
  return { peaks, hills, trees, code, stars };
})();
const STEP = 240, AHEAD = 480; // redraw every STEP of walking, and keep AHEAD ready on both sides
const view = (cam, vw) => { const a = Math.floor(cam / STEP) * STEP; return { a: a - AHEAD, b: a + STEP + Math.ceil(vw / STEP) * STEP + AHEAD, cam: a, vw }; };

const Scenery = memo(function Scenery({ v, flat }) {
  // A far layer slides by at a fraction f of walking speed, so the part of it in view sits elsewhere.
  const seen = (f, x, half) => { const k = flat ? 1 : f, from = v.cam * k - AHEAD, to = (v.cam + STEP) * k + v.b - v.a - AHEAD * 2; return x + half > from && x - half < to + AHEAD; };
  return (
    <>
      <svg className="lay stars" data-f="0.03" width="1900" height="700" viewBox="0 -100 1900 700" aria-hidden="true">{land.stars.map(([x, y, s]) => seen(0.03, x, 4) && <circle key={x} cx={x} cy={y - 60} r={s} opacity={x < 860 ? 0.3 : 1} />)}</svg>
      <svg className="lay" data-f="0.14" width="2400" height="420" viewBox="0 0 2400 420" aria-hidden="true">
        {land.peaks.map(([x, h, w]) => seen(0.14, x, w) && <g key={x}><path className="pk" d={`M${x - w} 420L${x - w * 0.35} ${420 - h * 0.62}L${x} ${420 - h}L${x + w * 0.42} ${420 - h * 0.55}L${x + w} 420z`} /><path className="pks" d={`M${x} ${420 - h}L${x + w * 0.42} ${420 - h * 0.55}L${x + w} 420H${x + w * 0.1}L${x - w * 0.06} ${420 - h * 0.5}z`} /><path className="snow" d={`M${x} ${420 - h}l${w * 0.17} ${h * 0.18}-${w * 0.1} -${h * 0.02}-${w * 0.07} ${h * 0.07}-${w * 0.08} -${h * 0.08}-${w * 0.05} ${h * 0.02}z`} /></g>)}
      </svg>
      <svg className="lay" data-f="0.38" width="2900" height="240" viewBox="0 0 2900 240" aria-hidden="true">
        {land.hills.map(([x, h, w], i) => seen(0.38, x, w) && <ellipse key={x} className={i % 2 ? "hl2" : "hl1"} cx={x} cy="250" rx={w} ry={h + 50} />)}
      </svg>
      <svg className="lay" data-f="0.8" width={W} height="240" viewBox={`0 0 ${W} 240`} aria-hidden="true">
        {land.trees.map(([x, h, pine]) => seen(0.8, x, 60) && (pine
          ? <g key={x}><path className="trk" d={`M${x} 240v-30`} /><path className="tr" d={`M${x} ${230 - h * 1.25}l${h * 0.36} ${h * 0.62}h-${h * 0.14}l${h * 0.24} ${h * 0.5}h-${h * 0.92}l${h * 0.24}-${h * 0.5}h-${h * 0.14}z`} /></g>
          : <g key={x}><path className="trk" d={`M${x} 240v-${h * 0.6}`} /><ellipse className="tr2" cx={x} cy={236 - h * 0.85} rx={h * 0.36} ry={h * 0.44} /></g>))}
      </svg>
      <svg className="ground" width={W} height={GROUND} viewBox={`0 0 ${W} ${GROUND}`} aria-hidden="true">
        <rect width={W} height={GROUND} className="soil" /><rect width={W} height="11" className="turf" />
        {land.code.map(([x, y, w, c]) => seen(1, x, w) && <rect key={x + "-" + y} x={x} y={y} width={w} height="7" rx="3.500" className={"c" + c} />)}
      </svg>
    </>
  );
});

export default function World() {
  const { say, mark, done } = useGame();
  const iris = useIris(), nav = useNavigate();
  const stage = useRef(), world = useRef(), hero = useRef(), mm = useRef(), bub = useRef();
  const s = useRef({ x: lastX ?? places[0].x, y: 0, vx: 0, vy: 0, dir: 1, cam: null, to: null, then: null, k: 1, vw: 0, engaged: false, finger: null, until: 0, pose: "" });
  const keys = useRef({ l: false, r: false }), wake = useRef(() => {});
  const [near, setNear] = useState(null);
  const [flat] = useState(still);
  const [v, setV] = useState(() => { const vw = innerWidth / (innerWidth < 700 ? 0.74 : 0.8); return view(Math.max(0, Math.min(W - vw, s.current.x - vw * 0.5)), vw); });
  const [open, setOpen] = useState(null);
  const opened = Array.isArray(done.blocks) ? done.blocks : [];

  const enter = useCallback((p) => {
    if (p.to === "/") return;
    const r = hero.current.getBoundingClientRect();
    lastX = p.x;
    iris(p.to, r.left + r.width / 2, r.top + r.height / 2);
  }, [iris]);
  const walk = useCallback((x, then) => { Object.assign(s.current, { to: Math.max(60, Math.min(W - 60, x)), then, engaged: true }); wake.current(); }, []);
  const jump = useCallback(() => { const c = s.current; if (c.y === 0 && c.vy === 0) c.vy = JUMP; wake.current(); }, []);
  const pop = useCallback((b) => { setOpen(b); mark("blocks", b.name); }, [mark]);
  const live = useRef({}); live.current = { enter, pop, near };

  useEffect(() => {
    const c = s.current, st = stage.current;
    const layers = [...world.current.querySelectorAll(".lay")].map((el) => [el, +el.dataset.f]);
    let slow = 0, fast = 0, prev = v,  raf = 0, last = 0, seen = true, shown = true, nearId = null, bw = 0, bubAt = "", tail = "";
    const size = () => { if (!world.current) return; c.k = st.clientWidth < 700 ? 0.74 : Math.max(0.8, Math.min(1.12, st.clientHeight / 800)); c.vw = st.clientWidth; world.current.style.setProperty("--s", c.k); c.cam = null; };
    const tick = (t) => {
      if (!world.current || !hero.current || !mm.current || !bub.current) return; // a last frame can land while the page is being swapped out
      raf = requestAnimationFrame(tick);
      const gap = last ? t - last : 0, dt = Math.min(0.034, gap / 1000 || 0.016); last = t;
      // A device that can't keep up gets a calmer town: decoration stops, walking stays.
      if (gap > 30 && gap < 400) { if (++slow > 45) document.documentElement.dataset.calm = ""; } else if (gap && ++fast > 90) { slow = fast = 0; }
      let want = (keys.current.r ? RUN : 0) - (keys.current.l ? RUN : 0);
      if (want) { c.to = null; c.then = null; }
      else if (c.finger !== null) { c.to = Math.max(60, Math.min(W - 60, c.finger / c.k + c.cam)); c.then = null; } // follow a held finger
      if (c.to !== null) {
        const d = c.to - c.x;
        if (Math.abs(d) < 9) { const f = c.then; c.to = null; c.then = null; c.vx = 0; f && f(); }
        else want = Math.sign(d) * Math.min(DASH, Math.max(120, Math.abs(d) * 5));
      }
      c.vx += (want - c.vx) * Math.min(1, dt * 11);
      if (!want && Math.abs(c.vx) < 8) c.vx = 0;
      const x0 = c.x;
      c.x = Math.max(60, Math.min(W - 60, c.x + c.vx * dt));
      if (c.vx) c.dir = c.vx > 0 ? 1 : -1;
      if (c.vy || c.y) {
        c.vy -= G * dt; c.y += c.vy * dt;
        if (c.vy > 0 && c.y + 146 > BLOCK_Y) {
          const b = blocks.find((q) => Math.abs(q.x - c.x) < 46);
          if (b) { c.vy = -80; c.y = BLOCK_Y - 146; live.current.pop(b); }
        }
        if (c.y <= 0) { c.y = 0; c.vy = 0; }
      }
      const vw = c.vw / c.k, goal = Math.max(0, Math.min(W - vw, c.x - vw * (c.vw < 700 ? 0.5 : 0.4)));
      const cam0 = c.cam;
      c.cam = c.cam === null ? goal : c.cam + (goal - c.cam) * Math.min(1, dt * 5);
      if (cam0 === null || Math.abs(c.cam - cam0) > 0.01) {
        world.current.style.transform = `scale(${c.k}) translate3d(${-c.cam}px,0,0)`;
        const n = view(c.cam, c.vw / c.k);
        if (n.a !== prev.a || n.b !== prev.b) setV(prev = n);
        for (const [el, f] of layers) el.style.transform = `translate3d(${flat ? 0 : c.cam * (1 - f)}px,0,0)`;
      }
      if (x0 !== c.x || c.vy || cam0 === null || c.pose === "jump") {
        hero.current.style.transform = `translate3d(${c.x}px,${-c.y}px,0) translateX(-50%)`;
        hero.current.dataset.flip = c.dir;
      }
      const sx = (c.x - c.cam) * c.k, bx = Math.max(12, Math.min(c.vw - bw - 12, sx - bw / 2));
      const at = `translate3d(${bx.toFixed(1)}px,${(-(GROUND + 158 + c.y) * c.k).toFixed(1)}px,0)`, tl = Math.max(22, Math.min(bw - 22, sx - bx)).toFixed(1) + "px";
      if (at !== bubAt) bub.current.style.transform = bubAt = at;
      if (tl !== tail) bub.current.style.setProperty("--tail", tail = tl);
      const pose = c.y ? "jump" : Math.abs(c.vx) > 30 ? "walk" : t < c.until ? "cheer" : nearId === "/" || !nearId ? "idle" : "point";
      if (pose !== c.pose) { c.pose = pose; mm.current.dataset.pose = pose; }
      const n = places.find((p) => Math.abs(p.x - c.x) < 105)?.to ?? null;
      if (n !== nearId) { nearId = n; setNear(n); if (n) preload(n); return; }
      // Nothing left to move: stop until the visitor does something. wake() starts it again.
      if (!want && !c.vx && !c.vy && !c.y && c.to === null && c.finger === null && pose === c.pose && t >= c.until && Math.abs(goal - c.cam) < 0.05) stop();
    };
    const start = () => { if (!raf && shown) { last = 0; raf = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    wake.current = start;
    size();
    const ro = new ResizeObserver(() => { size(); start(); }); ro.observe(st);
    const rb = new ResizeObserver(() => { if (bub.current) { bw = bub.current.offsetWidth; start(); } }); rb.observe(bub.current);
    const io = new IntersectionObserver(([e]) => { seen = e.intersectionRatio > 0.35; if (!seen) { c.engaged = false; c.finger = null; keys.current = { l: false, r: false }; } shown = e.isIntersecting; st.toggleAttribute("data-off", !shown); shown ? start() : stop(); }, { threshold: [0, 0.35] });
    io.observe(st);

    const typing = (el) => el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
    const down = (e) => {
      if (!seen || e.ctrlKey || e.metaKey || e.altKey || typing(e.target)) return;
      const k = e.key.toLowerCase(), free = document.activeElement === document.body || st.contains(document.activeElement);
      if (!free) return;
      if (k === "arrowleft" || k === "a") { keys.current.l = true; c.engaged = true; start(); e.preventDefault(); }
      else if (k === "arrowright" || k === "d") { keys.current.r = true; c.engaged = true; start(); e.preventDefault(); }
      else if (c.engaged && (k === "arrowup" || k === "w" || (k === " " && !e.target.closest("button,a")))) { jump(); e.preventDefault(); }
      else if (k === "enter" && live.current.near && !e.target.closest("button,a")) { const p = places.find((q) => q.to === live.current.near); if (p.to !== "/") { e.preventDefault(); live.current.enter(p); } }
    };
    const up = (e) => { const k = e.key.toLowerCase(); if (k === "arrowleft" || k === "a") keys.current.l = false; if (k === "arrowright" || k === "d") keys.current.r = false; };
    const blur = () => { c.finger = null; keys.current = { l: false, r: false }; };
    addEventListener("keydown", down); addEventListener("keyup", up); addEventListener("blur", blur);
    return () => { stop(); shown = false; ro.disconnect(); rb.disconnect(); io.disconnect(); removeEventListener("keydown", down); removeEventListener("keyup", up); removeEventListener("blur", blur); };
  }, [jump, flat]);

  useEffect(() => { if (!open) return; const id = setTimeout(() => setOpen(null), 7000); return () => clearTimeout(id); }, [open]);

  // Touch: hold or drag anywhere on the scene and he follows your finger. Vertical swipes still scroll the page.
  const drag = useRef(null);
  const grab = (e) => {
    if (e.pointerType === "mouse" || !e.isPrimary || e.target.closest(".pad,.bubble")) return;
    const el = stage.current, r = el.getBoundingClientRect();
    if (r.bottom - e.clientY > 330 * s.current.k) return;
    drag.current = { x: e.clientX, left: r.left, on: false, id: setTimeout(() => follow(), 220) };
    const follow = () => { const d = drag.current; if (!d) return; d.on = true; s.current.engaged = true; s.current.finger = d.x - d.left; wake.current(); };
    drag.current.follow = follow;
  };
  const slide = (e) => {
    const d = drag.current;
    if (!d || !e.isPrimary) return;
    const far = Math.abs(e.clientX - d.x) > 9;
    if (d.on) { d.x = e.clientX; s.current.finger = d.x - d.left; wake.current(); } else if (far) { clearTimeout(d.id); d.x = e.clientX; d.follow(); }
  };
  const drop = (e) => {
    const d = drag.current;
    if (!d || !e.isPrimary) return;
    clearTimeout(d.id); drag.current = null;
    if (d.on) { s.current.finger = null; s.current.to = null; dragged.current = e.timeStamp; }
  };
  const dragged = useRef(-1e4);
  const swallow = (e) => { if (e.timeStamp - dragged.current < 350) { e.preventDefault(); e.stopPropagation(); } }; // the click that ends a drag
  const hold = (k) => {
    const set = (on) => () => { keys.current[k] = on; if (on) { s.current.engaged = true; wake.current(); } };
    return { onPointerDown: set(true), onPointerUp: set(false), onPointerCancel: set(false), onPointerLeave: set(false), onContextMenu: (e) => e.preventDefault(), onClick: (e) => { if (e.detail === 0) walk(s.current.x + (k === "r" ? 160 : -160)); } };
  };

  const tap = (e) => {
    if (e.target.closest("a,button")) return;
    const r = stage.current.getBoundingClientRect(), c = s.current;
    if (r.bottom - e.clientY > 330 * c.k) return; // the sky is not walkable
    walk((e.clientX - r.left) / c.k + c.cam);
  };
  const pick = (e, p) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (still()) return nav(p.to);
    walk(p.x, () => enter(p));
  };
  const here = places.find((p) => p.to === near);
  const text = open ? null : here ? (here.to === "/" && touch() ? here.touch : here.say) : null;

  return (
    <div className="stage" ref={stage} onClick={tap} onClickCapture={swallow} onPointerDown={grab} onPointerMove={slide} onPointerUp={drop} onPointerCancel={drop}>
      <div className="orb" aria-hidden="true" />
      <div className="world" ref={world} style={{ width: W }}>
        <Scenery v={v} flat={flat} />
        {places.map((p) => p.to === "/"
          ? <div key={p.to} className="place" style={{ left: p.x - 150 }}>{v.a < p.x + 150 && <Building to="/" />}</div>
          : <a key={p.to} href={p.to} draggable={false} className={"place" + (near === p.to ? " near" : "")} style={{ left: p.x }} onClick={(e) => pick(e, p)} onFocus={(e) => { if (e.target.matches(":focus-visible")) walk(p.x); }}>
              {p.x + 150 > v.a && p.x - 150 < v.b && <Building to={p.to} />}<span className="plate">{p.name}</span></a>)}
        {blocks.map((b) => (
          <button key={b.name} ref={sleep} type="button" className={"block" + (opened.includes(b.name) ? " used" : "") + (open === b ? " hit" : "")} style={{ left: b.x, bottom: GROUND + BLOCK_Y }}
            aria-label={"Open skill block: " + b.name} onClick={() => (still() ? pop(b) : walk(b.x, jump))}><span aria-hidden="true">{"{ }"}</span></button>
        ))}
        <div className="hero-me" ref={hero} data-flip="1">
          <button type="button" className="me-btn" tabIndex={-1} aria-label="Say hi to mini Arslan" onClick={() => { s.current.until = performance.now() + 1600; jump(); mark("hi"); }}><MiniMe ref={mm} /></button>
          <i className="shadow" />
        </div>
      </div>
      <div className="bub-pos" ref={bub}>
        <AnimatePresence mode="wait">
          {(text || open) && (
            <motion.div key={open ? open.name : text} className="bubble" initial={{ opacity: 0, y: 10, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18 }}>
              {open ? <><b>{open.name}</b><div className="tags">{open.items.map((t) => <span key={t}>{t}</span>)}</div></> : <p>{text}</p>}
              {!open && here && here.to !== "/" && <button type="button" className="go" onClick={() => enter(here)}>Go in <kbd>Enter</kbd></button>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="pad">
        <button type="button" aria-label="Walk left" {...hold("l")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-8 7 8 7z" /></svg></button>
        <button type="button" aria-label="Walk right" {...hold("r")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l8 7-8 7z" /></svg></button>
        <button type="button" className="jump" onPointerDown={() => { s.current.engaged = true; jump(); }} onContextMenu={(e) => e.preventDefault()} onClick={(e) => { if (e.detail === 0) jump(); }}>Jump</button>
      </div>
    </div>
  );
}
