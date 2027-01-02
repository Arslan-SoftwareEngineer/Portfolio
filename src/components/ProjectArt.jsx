import { sleep } from "../sleep.js";
/* One small animated scene per project. New project without a scene gets the generic one. */
const S = ({ bg, children }) => <svg ref={sleep} viewBox="0 0 400 220" className="art" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><rect width="400" height="220" fill={bg} />{children}</svg>;
const kid = (x, y, r, c) => <g key={x}><path d={`M${x - r * 1.300} ${y + r * 3.200}q0-${r * 2.100} ${r * 1.300}-${r * 2.100}t${r * 1.300} ${r * 2.100}z`} fill={c} /><circle cx={x} cy={y} r={r} fill="#F2C9A5" /><path d={`M${x - r} ${y - 1}a${r} ${r} 0 0 1 ${r * 2} 0q-${r}-${r * 0.7}-${r * 2} 0z`} fill="#3A2A26" /></g>;
const art = {
  "parwarish-ai": () => <S bg="#F4B65F">
    <circle cx="330" cy="52" r="30" fill="#FFE3A6" className="fl" /><path d="M0 190q100-44 210-18t190-14v62H0z" fill="#D98A3C" />
    {[[60, 74, "#2F8F86"], [156, 54, "#E2607A"], [252, 74, "#4C6FBF"]].map(([x, y, c], i) => <g key={x}><path d={`M${x} 190V${y + 42}a42 42 0 0 1 84 0V190z`} fill={c} /><path d={`M${x + 10} 190V${y + 42}a32 32 0 0 1 64 0V190z`} fill="#FFF4DD" /><g className={"bob b" + i}>{kid(x + 42, y + 62, [15, 17, 17][i], c)}</g></g>)}
    <path d="M144 176h12M240 176h12" stroke="#FFF4DD" strokeWidth="6" strokeLinecap="round" /></S>,
  "ezitech-rag-churn-hub": () => <S bg="#2A5C8C">
    {[0, 1, 2].map((i) => <g key={i} className={"bob b" + i}><rect x={34 + i * 16} y={48 + i * 20} width="86" height="104" rx="8" fill={["#6FA3CF", "#A9CBE6", "#fff"][i]} />{i === 2 && [0, 1, 2, 3].map((j) => <rect key={j} x="80" y={106 + j * 18} width={[58, 44, 58, 32][j]} height="7" rx="3.500" fill={j === 1 ? "#F5A34B" : "#BBD0E2"} />)}</g>)}
    {[[214, 66], [262, 44], [250, 100], [302, 84], [220, 140], [288, 148]].map(([x, y], i, a) => <g key={i}><path d={`M${x} ${y}L${a[(i + 2) % 6][0]} ${a[(i + 2) % 6][1]}`} stroke="#7FB2DD" strokeWidth="2" /><circle cx={x} cy={y} r={i === 3 ? 12 : 8} fill={i === 3 ? "#F5A34B" : "#CFE5F6"} className={i === 3 ? "pulse" : ""} /></g>)}
    {[34, 52, 44, 76].map((h, i) => <rect key={i} x={326 + i * 15} y={186 - h} width="10" height={h} rx="3" fill={i === 3 ? "#F5A34B" : "#7FB2DD"} />)}<path d="M206 186h180" stroke="#7FB2DD" strokeWidth="3" /></S>,
  "buddie-ai": () => <S bg="#C94F6D">
    <circle cx="200" cy="110" r="92" fill="#D96D87" /><circle cx="200" cy="110" r="66" fill="#E88FA4" className="pulse" />
    <rect x="178" y="58" width="44" height="72" rx="22" fill="#FFF3F0" /><path d="M164 108a36 36 0 0 0 72 0M200 144v22M180 168h40" stroke="#FFF3F0" strokeWidth="8" strokeLinecap="round" /><path d="M188 82h24M188 96h24" stroke="#C94F6D" strokeWidth="4" strokeLinecap="round" />
    {[30, 52, 74, 96, 304, 326, 348, 370].map((x, i) => { const h = [26, 60, 38, 78, 78, 38, 60, 26][i]; return <rect key={x} x={x - 5} y={110 - h / 2} width="10" height={h} rx="5" fill="#FFD9A8" className="eq" style={{ animationDelay: i * -0.17 + "s", transformOrigin: `${x}px 110px` }} />; })}</S>,
  "agentic-ai-workflow": () => <S bg="#0F6E5C">
    <rect x="30" y="36" width="84" height="150" rx="14" fill="#0A4A40" /><rect x="38" y="48" width="68" height="126" rx="6" fill="#E4F6EC" /><rect x="46" y="58" width="42" height="16" rx="8" fill="#8FD9B6" /><rect x="56" y="82" width="42" height="24" rx="8" fill="#F5C04E" /><rect x="46" y="114" width="36" height="16" rx="8" fill="#8FD9B6" />
    <path className="flow" d="M114 110h48M206 110q26 0 26-46h30M206 110h56M206 110q26 0 26 48h30M306 64q24 0 24 46h16M306 110h40M306 158q24 0 24-48" stroke="#8FD9B6" strokeWidth="4" strokeDasharray="8 8" />
    <rect x="162" y="86" width="46" height="46" rx="12" fill="#F5C04E" /><path d="M176 102l-6 7 6 7M194 102l6 7-6 7" stroke="#0A4A40" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    {[64, 110, 158].map((y, i) => <rect key={y} x="262" y={y - 18} width="44" height="36" rx="10" fill="#E4F6EC" className={"bob b" + i} />)}<circle cx="284" cy="64" r="7" fill="#E2607A" /><circle cx="284" cy="110" r="7" fill="#0F6E5C" /><circle cx="284" cy="158" r="7" fill="#F5A34B" /><circle cx="364" cy="110" r="18" fill="#F5C04E" className="pulse" /></S>,
  safec: () => <S bg="#E0673F">
    <path d="M0 150l70-30 60 24 80-40 70 34 120-46v128H0z" fill="#C24F2B" /><path d="M0 60h400M0 120h400M90 0v220M210 0v220M310 0v220" stroke="#F08B66" strokeWidth="3" opacity=".5" />
    <path className="flow" d="M60 180q50-10 60-60t90-30" stroke="#FFE7C7" strokeWidth="5" strokeDasharray="10 9" strokeLinecap="round" /><circle cx="60" cy="180" r="9" fill="#FFE7C7" />
    <circle cx="232" cy="92" r="54" fill="#FFE7C7" opacity=".28" className="pulse" /><path d="M232 34q32 0 32 32 0 22-32 56-32-34-32-56 0-32 32-32z" fill="#FFF6EA" /><path d="M232 52v28M218 66h28" stroke="#E0673F" strokeWidth="8" strokeLinecap="round" />
    <g className="bob"><rect x="310" y="62" width="64" height="118" rx="12" fill="#5B2413" /><rect x="317" y="72" width="50" height="98" rx="5" fill="#FFF6EA" /><circle cx="342" cy="112" r="16" fill="#E0673F" /><path d="M342 103v10M342 119v.5" stroke="#fff" strokeWidth="4.500" strokeLinecap="round" /></g></S>,
  medportal: () => <S bg="#5A6CC4">
    <path d="M0 184h400v36H0z" fill="#4152A3" /><rect x="112" y="58" width="176" height="126" rx="6" fill="#EDF0FF" /><rect x="160" y="30" width="80" height="154" rx="6" fill="#fff" /><path d="M200 44v32M184 60h32" stroke="#E2607A" strokeWidth="10" strokeLinecap="round" />
    {[126, 252].map((x) => [76, 108].map((y) => <rect key={x + y} x={x} y={y} width="24" height="20" rx="4" fill="#A9B6EE" />))}
    {[[136, "#F5A34B"], [200, "#2F9E83"], [264, "#E2607A"]].map(([x, c], i) => <g key={x}><path d={`M${x - 17} 184v-34a17 17 0 0 1 34 0v34z`} fill={c} /><circle cx={x + 8} cy="164" r="2.600" fill="#fff" /></g>)}
    {kid(48, 142, 13, "#F5A34B")}{kid(352, 142, 13, "#2F9E83")}<path className="flow" d="M10 28h50l10-14 14 28 10-14h30" stroke="#A9B6EE" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="6 7" /></S>
};
export default function ProjectArt({ slug }) {
  const A = art[slug];
  return A ? <A /> : <S bg="#2F8F86"><path d="M170 80l-34 30 34 30M230 80l34 30-34 30M212 66l-24 88" stroke="#E4F6EC" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /></S>;
}
