import { Link } from "react-router-dom";
import { ext, PageHead } from "../components/Bits.jsx";
import { GH, LI, EMAIL } from "../data.js";
import Icon from "../components/Icon.jsx";
import Form from "../components/Form.jsx";

export default function Contact() {
  const items = [["Email", EMAIL, "mailto:" + EMAIL], ["GitHub", "Arslan-SoftwareEngineer", GH], ["LinkedIn", "muhammad-arslan-jaffer", LI], ["Based in", "Rawalpindi, Pakistan"]];
  return (
    <>
      <PageHead title="Contact" lead="Open to internships, research collaborations and AI projects. Email is the fastest way to reach me." />
      <div className="contact">
        <div className="ways">{items.map(([k, v, h]) => <div key={k}><i><Icon name={k} /></i><p className="k">{k}</p><p className="v">{h ? <a href={h} {...(k === "Email" ? {} : ext)}>{v}</a> : v}</p></div>)}</div>
        <div><h2 className="small">Send a message</h2><Form kind="contact" /></div>
      </div>
      <p className="all"><Link to="/services">Need a service? Request it here</Link></p>
    </>
  );
}
