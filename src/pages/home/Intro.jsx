import { ext } from "../../components/Bits.jsx";
import { CountUp } from "../../components/Typer.jsx";
import { GH, LI, EMAIL, stats } from "../../data.js";
import Icon from "../../components/Icon.jsx";
import Terminal from "../../components/Terminal.jsx";

export default function Intro() {
  return (
    <div className="intro" data-say="Those are my numbers so far. The terminal works, by the way. Try typing whoami.">
      <div>
        <p className="status"><i />Open to internships, collaborations and projects</p>
        <div className="stats">{stats.map(([n, l]) => <div key={l}><b><CountUp to={n} /></b><span>{l}</span></div>)}</div>
        <div className="social"><a href={GH} {...ext}><Icon name="GitHub" />GitHub</a><a href={LI} {...ext}><Icon name="LinkedIn" />LinkedIn</a><a href={"mailto:" + EMAIL}><Icon name="Email" />{EMAIL}</a></div>
      </div>
      <Terminal />
    </div>
  );
}
