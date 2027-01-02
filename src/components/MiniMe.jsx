import { forwardRef, useEffect, useRef } from "react";
import { sleep } from "../sleep.js";

/* Mini Arslan. To restyle him, change the colours in LOOK or the hair, glasses and shirt groups below.
   Poses (idle, walk, jump, wave, point, cheer, think) are CSS animations keyed on data-pose. */
const LOOK = { skin: "#CE9168", skinShade: "#B0764F", hair: "#1D1B21", hairLight: "#3B3843", frame: "#8E8794", shirt: "#23272C", shirtLight: "#3A4148", jeans: "#47698C", jeansShade: "#365472", shoe: "#F4F6F2", accent: "#35DC9A" };

const Arm = ({ side, x, watch }) => (
  <g className={"arm arm-" + side} style={{ transformOrigin: `${x}px 104px` }}>
    <g className={"fore fore-" + side} style={{ transformOrigin: `${x}px 122px` }}>
      <path d={`M${x} 118V138`} stroke={LOOK.skin} strokeWidth="9.5" strokeLinecap="round" />
      {watch && <><path d={`M${x - 5.5} 133h11`} stroke="#121417" strokeWidth="5" /><rect x={x - 3} y="130" width="6" height="6" rx="1.6" fill={LOOK.accent} /></>}
      <path d={`M${x} 141l${side === "l" ? 5 : -5} 4.500`} stroke={LOOK.skin} strokeWidth="4.600" strokeLinecap="round" /><circle cx={x} cy="142.500" r="6.400" fill={LOOK.skin} />
    </g>
    <path d={`M${x} 104V119`} stroke={side === "l" ? LOOK.shirt : LOOK.shirtLight} strokeWidth="14" strokeLinecap="round" />
  </g>
);
const Leg = ({ side, x }) => (
  <g className={"leg leg-" + side} style={{ transformOrigin: `${x}px 144px` }}>
    <path d={`M${x} 146V174`} stroke={side === "l" ? LOOK.jeansShade : LOOK.jeans} strokeWidth="14" strokeLinecap="round" />
    <path d={`M${x - 8} 184v-7q0-5 6-5h4q3 4 9 5 4 1 4 7z`} fill={LOOK.shoe} />
    <path d={`M${x - 8} 184h23`} stroke={LOOK.accent} strokeWidth="3" strokeLinecap="round" />
  </g>
);

const MiniMe = forwardRef(function MiniMe({ pose = "idle", className = "", title }, ref) {
  const eyes = useRef(), own = useRef();
  const svg = ref || own;
  useEffect(() => { // pause off screen, and blink now and then (a timer, because a CSS loop would redraw him on every frame)
    const el = svg.current, wake = sleep(el), calm = matchMedia("(prefers-reduced-motion: reduce)");
    let shut = 0;
    const id = setInterval(() => {
      if (calm.matches || document.hidden || el.hasAttribute("data-off")) return;
      el.setAttribute("data-blink", "");
      shut = setTimeout(() => el.removeAttribute("data-blink"), 130);
    }, 4600);
    return () => { wake(); clearInterval(id); clearTimeout(shut); };
  }, [svg]);
  useEffect(() => { // his eyes follow the pointer
    if (!matchMedia("(hover: hover)").matches) return;
    let raf = 0;
    const move = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!eyes.current) return;
        const r = eyes.current.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1;
        const flip = eyes.current.closest("[data-flip='-1']") ? -1 : 1, k = Math.min(1, d / 120);
        eyes.current.setAttribute("transform", `translate(${(dx / d) * 2.6 * k * flip} ${(dy / d) * 2.2 * k})`);
      });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <svg ref={svg} viewBox="0 0 120 190" className={"mm " + className} data-pose={pose} fill="none" {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}>
      <g className="mm-all">
        <Leg side="l" x={50} /><Leg side="r" x={69} />
        <g className="mm-top">
          <Arm side="l" x={34} />
          <g className="shirt">
            <path d="M53 84h14v18H53z" fill={LOOK.skinShade} />
            <path d="M46 96q14 11 28 0 13 2 16 12l-5 40q-25 6-50 0l-5-40q3-10 16-12z" fill={LOOK.shirt} />
            <path d="M74 96q13 2 16 12l-5 40q-6 1.500-12 2.200 6-26 1-54.200z" fill={LOOK.shirtLight} />
            <path d="M50 119l7 5.500-7 5.500M60 131h9" stroke={LOOK.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <Arm side="r" x={86} watch />
          <g className="head">
            <circle cx="27" cy="62" r="7" fill={LOOK.skinShade} /><circle cx="93" cy="62" r="7" fill={LOOK.skin} />
            <path d="M28 50q0-26 32-26t32 26v14q0 28-32 29-32-1-32-29z" fill={LOOK.skin} />
            <path d="M28 58v6q0 28 32 29 6 0 11-1.300Q42 86 38 58z" fill={LOOK.skinShade} opacity=".55" />
            <g className="hair">
              <path d="M26 57q-7-24 9-36 3-10 17-11 12-6 24 0 13 1 15 12 10 12 3 35l-4-1q1-10-5-17-9 3-18-1-10 6-22 3-9 3-14 7-1 5-1 8z" fill={LOOK.hair} />
              <path d="M44 19q12-9 26-3M74 20q11 4 14 16M36 30q6-9 15-10" stroke={LOOK.hairLight} strokeWidth="3.500" strokeLinecap="round" />
            </g>
            <path className="brow" d="M36 50q7-4.500 15-1M69 49q8-3.500 15 1" stroke={LOOK.hair} strokeWidth="3.600" strokeLinecap="round" />
            <g className="blink"><ellipse cx="44.500" cy="64" rx="6.200" ry="6.600" fill="#fff" /><ellipse cx="75.500" cy="64" rx="6.200" ry="6.600" fill="#fff" />
              <g ref={eyes}><circle cx="45" cy="64.500" r="3.900" fill="#2B1C14" /><circle cx="75" cy="64.500" r="3.900" fill="#2B1C14" /><circle cx="46.500" cy="63" r="1.300" fill="#fff" /><circle cx="76.500" cy="63" r="1.300" fill="#fff" /></g></g>
            <g stroke={LOOK.frame} strokeWidth="3"><rect x="32" y="54" width="24" height="20" rx="8" fill="#fff" fillOpacity=".14" /><rect x="64" y="54" width="24" height="20" rx="8" fill="#fff" fillOpacity=".14" /><path d="M56 61q4-3 8 0M32 60l-5-1M88 60l5-1" /></g>
            <path d="M60 69q4 5-1 6" stroke={LOOK.skinShade} strokeWidth="2.400" strokeLinecap="round" />
            <path className="mouth" d="M51 81q9 7 18 0" stroke="#7C3B33" strokeWidth="2.800" strokeLinecap="round" />
            <path className="grin" d="M49 80h22q-2 10-11 10t-11-10z" fill="#7C3B33" /><path className="grin" d="M51 80h18l-1 3H52z" fill="#fff" />
          </g>
        </g>
      </g>
    </svg>
  );
});
export default MiniMe;
