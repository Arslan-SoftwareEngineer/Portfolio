import { Link } from "react-router-dom";
import { sleep } from "../../sleep.js";
import MiniMe from "../../components/MiniMe.jsx";

/* Mini me waving beside his desk, for the call to action at the end of the home page. */
const DeskScene = () => (
  <div className="desk" aria-hidden="true" ref={sleep}>
    <svg viewBox="0 0 330 260" fill="none">
      <path d="M58 92q-20-12-16-38 20 6 20 34M66 92q-4-34 14-50 12 24-6 50M72 94q8-24 30-24-4 22-26 28" fill="#3FBF86" /><path d="M46 90h42l-6 40H52z" fill="#E58C6A" /><path d="M70 90h18l-6 40H68z" fill="#C96F50" />
      <path d="M132 60h110q7 0 7 7v57H125V67q0-7 7-7z" fill="#12302F" /><path d="M133 68h108v50H133z" fill="#1D4A48" />
      <path d="M143 79h30M143 89h52M151 99h36M151 109h20" stroke="#45E0A2" strokeWidth="4" strokeLinecap="round" /><path d="M181 79h22M195 99h24" stroke="#FFC94D" strokeWidth="4" strokeLinecap="round" /><path className="blinkc" d="M179 109h9" stroke="#FFFDF4" strokeWidth="4" strokeLinecap="round" />
      <path d="M112 124h150l6 6H106z" fill="#C9D8D4" />
      <path d="M284 104h26v20q0 6-6 6h-14q-6 0-6-6z" fill="#FFFDF4" /><path d="M284 109h-5q-6 0-6 6t6 6h5" stroke="#FFFDF4" strokeWidth="4" /><path d="M290 112l4 4-4 4M298 121h6" stroke="#0A7A56" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" /><path className="steam" d="M292 97q-4-6 0-11t0-11M302 97q-4-6 0-11t0-11" stroke="#BFE5D3" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 142h16v118H36zM282 142h16v118h-16z" fill="#8A6242" /><path d="M212 142h70v58h-70z" fill="#B98254" /><path d="M212 170h70M241 156h12M241 184h12" stroke="#8A6242" strokeWidth="4" strokeLinecap="round" />
      <rect x="18" y="130" width="300" height="15" rx="5" fill="#D9A06B" /><path d="M23 145h290v5H23z" fill="#8A6242" />
    </svg>
    <MiniMe pose="wave" />
  </div>
);

export default function Ask() {
  return (
    <section className="ask" data-say="If you have an idea, this is the button."><div className="wrap"><div><h2>Have a project in mind?</h2><p>AI models, RAG apps, agentic automations or full-stack products. Tell me what you need.</p><Link className="btn primary" to="/services">Request services</Link></div><DeskScene /></div></section>
  );
}
