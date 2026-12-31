import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
/* The "walk through the door" transition: a circle closes over the screen from the door, then opens on the next page. */
const Ctx = createContext(() => {});
export const useIris = () => useContext(Ctx);
export function IrisProvider({ children }) {
  const [at, setAt] = useState(null);
  const nav = useNavigate(), { pathname } = useLocation(), busy = useRef(false);
  const go = useCallback((to, x, y) => {
    if (busy.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return nav(to);
    busy.current = true;
    setAt({ to, x, y, open: false });
  }, [nav]);
  useEffect(() => { // new page is mounted: open up again
    if (!at || at.open || pathname !== at.to) return;
    const id = setTimeout(() => setAt((a) => a && { ...a, open: true }), 260);
    return () => clearTimeout(id);
  }, [pathname, at]);
  const far = at ? Math.hypot(Math.max(at.x, innerWidth - at.x), Math.max(at.y, innerHeight - at.y)) + 40 : 0;
  return (
    <Ctx.Provider value={go}>
      {children}
      {at && <motion.div className="iris" aria-hidden="true" style={{ left: at.x, top: at.y }}
        initial={{ width: far * 2, height: far * 2 }} animate={at.open ? { width: far * 2, height: far * 2 } : { width: 0, height: 0 }}
        transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
        onAnimationComplete={() => { if (at.open) { busy.current = false; setAt(null); } else nav(at.to); }} />}
    </Ctx.Provider>
  );
}
