import { Component, useCallback, useEffect, useRef, useState } from "react";
import Skeleton from "./components/Skeleton.jsx";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// A busy server needs room to recover, so each try waits longer, with some randomness so visitors don't all come back at once.
const tries = (load, left = 2, gap = 700) => load().catch((e) => { if (!left) throw e; return wait(gap * (0.7 + Math.random() * 0.6)).then(() => tries(load, left - 1, gap * 2)); });

/* Reload at most once a minute, for when this tab is older than the files on the server. */
const freshStart = () => {
  try { const t = +sessionStorage.getItem("fresh") || 0; if (Date.now() - t < 60000) return; sessionStorage.setItem("fresh", Date.now()); } catch { return; }
  location.reload();
};
const reachable = () => fetch("/robots.txt", { method: "HEAD", cache: "no-store", signal: AbortSignal.timeout?.(6000) }).then((r) => r.ok, () => false);

/* Shown when a part can't be loaded. It keeps checking, less and less often, and puts itself right. */
export function Trouble({ retry, small }) {
  const again = useRef(retry); again.current = retry;
  useEffect(() => {
    let id, gap = 3000, over = false;
    const check = async () => {
      if (over) return;
      if (navigator.onLine !== false && await reachable()) { if (!over) again.current(); gap = Math.max(gap, 8000); }
      if (!over) { clearTimeout(id); id = setTimeout(check, gap * (0.8 + Math.random() * 0.4)); gap = Math.min(gap * 1.7, 45000); }
    };
    const now = () => { clearTimeout(id); check(); };
    id = setTimeout(check, gap); addEventListener("online", now);
    return () => { over = true; clearTimeout(id); removeEventListener("online", now); };
  }, []);
  return (
    <div className={"trouble" + (small ? " small" : "")} role="status">
      <h2>This part didn't load</h2>
      <p>The connection is slow or busy right now. I'll keep trying, so you don't need to do anything.</p>
      <button type="button" className="btn" onClick={retry}>Try now</button>
    </div>
  );
}

/* Catches a crash in one part, so the rest of the page carries on. */
export class Safe extends Component {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  render() {
    if (!this.state.bad) return this.props.children;
    return "fallback" in this.props ? this.props.fallback : <div className="trouble small" role="status"><h2>Something went wrong here</h2><p>The rest of the site still works.</p><button type="button" className="btn" onClick={() => this.setState({ bad: false })}>Try again</button></div>;
  }
}

/* A part of the site kept in its own file: fetched when first needed, with a skeleton until it arrives. */
export const piece = (load, kind) => {
  let Part = null, going = null, fails = 0;
  const get = () => Part ? Promise.resolve() : (going ??= tries(load).then((m) => { Part = m.default; }).catch((e) => { going = null; fails++; throw e; }));
  function Piece(props) {
    const [st, setSt] = useState("wait"), here = useRef(true);
    const go = useCallback(() => {
      get().then(() => here.current && setSt("ok"), () => {
        if (!here.current) return;
        setSt("bad");
        // The server answers but the file still won't come: some browsers remember a failed file until the page reloads.
        if (fails > 1) reachable().then((ok) => ok && here.current && freshStart());
      });
    }, []);
    useEffect(() => { here.current = true; if (!Part) go(); return () => { here.current = false; }; }, [go]);
    if (Part) return <Safe><Part {...props} /></Safe>;
    return st === "bad" ? <Trouble retry={go} small={kind !== "page"} /> : <Skeleton kind={kind} />;
  }
  Piece.preload = () => get().catch(() => {});
  return Piece;
};

/* True once an element is within reach of the screen. */
export const useNear = (margin = "700px") => {
  const ref = useRef(), [near, setNear] = useState(false);
  useEffect(() => {
    if (near) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [near, margin]);
  return [ref, near];
};
/* Holds the space for a home page section, and starts loading it shortly before it scrolls into view. */
export function Slot({ of: Part, name }) {
  const [ref, near] = useNear();
  return <div ref={ref} className={"slot slot-" + name}>{near ? <Part /> : null}</div>;
}
