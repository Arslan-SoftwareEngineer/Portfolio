import { Link } from "react-router-dom";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Reveal from "./Reveal.jsx";
import ProjectArt from "./ProjectArt.jsx";
export function Tilt({ children, className }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 }), ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 }), flat = useReducedMotion();
  const move = (e) => {
    if (flat || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 9); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 9);
  };
  return <motion.div className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>{children}</motion.div>;
}
export default function Card({ p, i = 0, h: H = "h3" }) {
  return (
    <Reveal delay={(i % 3) * 0.08} className="cell">
      <Tilt className="tilt">
        <Link to={"/projects/" + p.slug} className="pcard">
          <ProjectArt slug={p.slug} />
          <div className="pbody"><span className="tag">{p.tag}</span><H>{p.name}</H><p>{p.short}</p>
            <div className="tags">{p.stack.slice(0, 4).map((s) => <span key={s}>{s}</span>)}</div></div>
        </Link>
      </Tilt>
    </Reveal>
  );
}
