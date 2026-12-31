import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { quests } from "./lines.js";

const Ctx = createContext(null);
export const useGame = () => useContext(Ctx);
const KEY = "arslan-quests";
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch { return {}; } };
export const count = (done, id) => (Array.isArray(done[id]) ? done[id].length : 0);
const finished = (done, q) => count(done, q.id) >= q.of;

/* Holds quest progress and whatever the mini-me is currently saying. */
export function GameProvider({ children }) {
  const [done, setDone] = useState(load);
  const [line, setLine] = useState(null); // { text, pose, n }
  const ref = useRef(done), n = useRef(0);

  const say = useCallback((text, pose = "point") => setLine({ text, pose, n: ++n.current }), []);
  const mark = useCallback((id, item = "1") => {
    const prev = ref.current, had = Array.isArray(prev[id]) ? prev[id] : [];
    if (had.includes(item)) return;
    const next = { ...prev, [id]: [...had, item] };
    ref.current = next;
    setDone(next);
    const q = quests.find((x) => x.id === id);
    if (!finished(prev, q) && finished(next, q)) {
      const all = quests.every((x) => finished(next, x));
      // Let the page's own greeting land first, then celebrate over it.
      setTimeout(() => say(all ? "That's every quest done. Thanks for exploring properly!" : `Quest complete: ${q.name.toLowerCase()}.`, "cheer"), 2600);
    }
  }, [say]);
  const reset = useCallback(() => { ref.current = {}; setDone({}); }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* storage unavailable */ } }, [done]);

  const value = useMemo(() => ({ done, mark, reset, line, say, complete: quests.filter((q) => finished(done, q)).length }), [done, line, mark, reset, say]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
