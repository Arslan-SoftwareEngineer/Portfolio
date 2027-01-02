import { memo } from "react";
import { sleep } from "../sleep.js";
/* Each building is drawn in a 240x280 box standing on y=280. Colours: --k sets the wall hue, CSS does day and night. */
const Win = ({ x, y, w = 26, h = 30, on = true }) => <g><rect x={x} y={y} width={w} height={h} rx="3" className={on ? "g" : "g off"} /><path d={`M${x + w / 2} ${y}v${h}`} className="ln" /></g>;
const Door = ({ x = 98, w = 44, h = 66 }) => <g><rect x={x - 5} y={280 - h - 5} width={w + 10} height={h + 5} rx="5" className="t" /><rect x={x} y={280 - h} width={w} height={h} rx="3" className="d" /><circle cx={x + w - 9} cy={280 - h / 2 + 2} r="3" className="a" /></g>;

const About = () => (<>
  <rect x="166" y="80" width="24" height="60" className="s" /><rect x="162" y="76" width="32" height="9" rx="2" className="r" />
  <path d="M34 148h172v132H34z" className="w" /><path d="M160 148h46v132h-46z" className="s" />
  <path d="M120 66L18 152q-3 8 6 8h192q9 0 6-8z" className="r" /><path d="M120 66l102 86q3 8-6 8h-40z" className="rs" />
  <circle cx="120" cy="124" r="15" className="g" /><path d="M120 109v30M105 124h30" className="ln" />
  <Win x={48} y={186} /><Win x={170} y={186} /><path d="M44 220h34v9H44zM166 220h34v9h-34z" className="t" /><path d="M48 220q5-12 9 0q5-14 9 0q4-10 8 0M170 220q5-12 9 0q5-14 9 0q4-10 8 0" className="leaf" /><Door />
</>);
const Skills = () => (<>
  <path d="M176 60h22v90h-22z" className="s" /><circle cx="187" cy="46" r="9" className="puff" /><circle cx="196" cy="28" r="12" className="puff p2" />
  <path d="M22 160v-38l50-32v32l50-32v32l50-32v32l46-30v186H22z" className="w" /><path d="M172 122l46-30v188h-46z" className="s" />
  <path d="M22 122l50-32v10l-50 32zM72 122l50-32v10l-50 32zM122 122l50-32v10l-50 32zM172 122l46-30v10l-46 30z" className="r" />
  <g className="gear" style={{ transformOrigin: "58px 192px" }}><path d="M53 158h10l2 9 7 3 8-5 7 7-5 8 3 7 9 2v10l-9 2-3 7 5 8-7 7-8-5-7 3-2 9H53l-2-9-7-3-8 5-7-7 5-8-3-7-9-2v-10l9-2 3-7-5-8 7-7 8 5 7-3z" className="a" /><circle cx="58" cy="194" r="12" className="s" /></g>
  <Win x={158} y={166} w={40} h={24} /><path d="M158 210h42M158 226h42" className="tl2" /><path d="M164 210v-10M174 210v-13M184 210v-8M194 210v-12" className="tl3" /><Door x={104} />
</>);
const Experience = () => (<>
  <path d="M118 0v36" className="tl2" /><circle cx="118" cy="4" r="5" className="beacon" />
  <path d="M80 34h80v246H80z" className="w" /><path d="M132 34h28v246h-28z" className="s" /><path d="M30 128h54v152H30zM156 98h54v182h-54z" className="w" /><path d="M186 98h24v182h-24z" className="s" />
  <path d="M76 30h88v9H76zM26 124h58v8H26zM156 94h58v8h-58z" className="r" />
  {[56, 88, 120, 152, 184].map((y, i) => <g key={y}><Win x={90} y={y} w={22} h={20} on={i % 3 !== 1} /><Win x={128} y={y} w={22} h={20} on={i % 2 === 0} /></g>)}
  {[146, 178, 210].map((y, i) => <g key={y}><Win x={42} y={y} w={28} h={18} on={i !== 1} /><Win x={170} y={y - 26} w={28} h={18} on={i !== 2} /></g>)}<Door h={58} />
</>);
const Projects = () => (<>
  <path d="M40 60q0-26 26-26h112q26 0 26 26v220H40z" className="w" /><path d="M172 34h6q26 0 26 26v220h-32z" className="s" />
  <path d="M30 40q0-16 16-16h152q16 0 16 16v26H30z" className="r" /><text x="122" y="54" textAnchor="middle" className="sign">PLAY</text>
  <rect x="56" y="80" width="132" height="88" rx="9" className="t" /><rect x="63" y="87" width="118" height="74" rx="5" className="scr" />
  <path className="inv a" d="M104 104h6v6h24v-6h6v6h6v12h-6v6h-6v-6h-24v6h-6v-6h-6v-12h6z" /><path className="ship" d="M116 150l6-10 6 10z" />
  <path d="M42 182h160l10 24H32z" className="t" /><path d="M66 194v-14" className="tl3" /><circle cx="66" cy="178" r="7" className="beacon" /><circle cx="160" cy="194" r="6" className="a" /><circle cx="180" cy="194" r="6" className="leafc" /><Door h={60} />
</>);
const Portfolio = () => (<>
  <path d="M28 118h184v150H28z" className="w" /><path d="M160 118h52v150h-52z" className="s" />
  <path d="M120 54L14 112v12h212v-12z" className="r" /><path d="M120 54l106 58v12h-60z" className="rs" /><circle cx="120" cy="94" r="12" className="a" />
  {[36, 74, 150, 188].map((x) => <g key={x}><path d={`M${x} 130h16v132h-16z`} className="t" /><path d={`M${x - 4} 124h24v8h-24zM${x - 4} 258h24v8h-24z`} className="t" /></g>)}
  <path d="M56 140h16v56l-8-8-8 8zM170 140h16v56l-8-8-8 8z" className="a" /><path d="M20 266h200v14H20z" className="t" /><Door h={74} />
</>);
const Resume = () => (<>
  <path d="M50 30h104l40 40v210H50z" className="t" /><path d="M154 30v40h40z" className="s" />
  <circle cx="84" cy="74" r="18" className="w" /><path d="M112 66h30M112 80h48" className="tl2" />
  {[114, 134, 154, 174].map((y, i) => <rect key={y} x="68" y={y} width={[104, 88, 104, 64][i]} height="9" rx="4.500" className={i === 1 ? "leafc" : "w"} />)}<Door h={70} />
</>);
const Services = () => (<>
  <path d="M28 96h184v184H28z" className="w" /><path d="M172 96h40v184h-40z" className="s" /><path d="M58 52h124v50H58z" className="r" /><path d="M96 77l-10-9m10 9l-10 9M108 88h22M144 67v22m-9-11h18" className="tl3" />
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${22 + i * 28} 128h28v22q0 12-14 12t-14-12z`} className={i % 2 ? "t" : "a"} />)}<path d="M18 116h204v14H18z" className="r" />
  <rect x="38" y="182" width="50" height="54" rx="4" className="g" /><rect x="154" y="182" width="48" height="54" rx="4" className="g" /><path d="M46 236v-20h14v20M66 236v-30h12v30M162 236v-28h12v28M180 236v-18h14v18" className="r" /><Door h={72} />
</>);
const Contact = () => (<>
  <path d="M104 62L64 280M136 62l40 218M98 100h44M92 136h56M84 176h72M98 100l50 36M142 100l-50 36M92 136l64 40M148 136l-64 40" className="tl4" />
  <path d="M94 62h52M120 62V30" className="tl4" /><circle cx="120" cy="26" r="8" className="beacon" />
  <path d="M100 10q-12 16 0 32M140 10q12 16 0 32" className="wave" /><path d="M86 0q-20 26 0 52M154 0q20 26 0 52" className="wave w2" />
  <path d="M56 196h128v84H56z" className="w" /><path d="M152 196h32v84h-32z" className="s" /><path d="M46 190h148v12H46z" className="r" /><Win x={66} y={216} w={24} /><Win x={150} y={216} w={24} /><Door h={60} />
</>);
const Sign = () => (<><path d="M122 280v-96" className="post" /><path d="M66 128h96l22 24-22 24H66z" className="a" /><path d="M66 176h96l5-6H66z" className="shade" /><text x="118" y="160" textAnchor="middle" className="signd">START</text></>);

const map = { "/": [Sign, "#E8833A"], "/about": [About, "#F2A65A"], "/skills": [Skills, "#4FA3B5"], "/experience": [Experience, "#7C8FD9"], "/projects": [Projects, "#E2607A"], "/portfolio": [Portfolio, "#EBC67A"], "/resume": [Resume, "#5AB68B"], "/services": [Services, "#E98B5B"], "/contact": [Contact, "#58A7C9"] };
export default memo(function Building({ to }) {
  const [B, k] = map[to];
  return <svg ref={sleep} viewBox="0 0 240 280" className="bld" style={{ "--k": k }} fill="none" aria-hidden="true"><B /></svg>;
});
