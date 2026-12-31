import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { count, useGame } from "../game.jsx";
import { quests } from "../lines.js";
export default function Quests() {
  const { done, complete, reset } = useGame();
  const [open, setOpen] = useState(false), box = useRef();
  useEffect(() => {
    if (!open) return;
    const out = (e) => { if (!box.current.contains(e.target)) setOpen(false); }, esc = (e) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("pointerdown", out); addEventListener("keydown", esc);
    return () => { removeEventListener("pointerdown", out); removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div className="quests" ref={box}>
      <button type="button" className="qbtn" aria-expanded={open} onClick={() => setOpen(!open)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 21V4M5 5h13l-3 4.500 3 4.500H5" /></svg>
        <span className="ql">Quests</span> {complete}/{quests.length}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="qlog" initial={{ opacity: 0, y: -10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
            <h2>Quest log</h2>
            <ul>{quests.map((q) => { const n = Math.min(q.of, count(done, q.id)); return (
              <li key={q.id} className={n === q.of ? "ok" : ""}><i aria-hidden="true">{n === q.of && <svg viewBox="0 0 16 16"><path d="M3 8.500l3.500 3.500L13 4.500" /></svg>}</i><span>{q.name}</span><b>{n}/{q.of}</b>
                {q.of > 1 && <div className="bar2"><motion.u initial={{ scaleX: 0 }} animate={{ scaleX: n / q.of }} /></div>}</li>); })}</ul>
            <p>{complete === quests.length ? "All done. Nicely explored." : "Progress is saved in this browser."}{Object.keys(done).length > 0 && <button type="button" onClick={reset}>Start over</button>}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
