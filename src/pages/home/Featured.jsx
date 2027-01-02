import { Link } from "react-router-dom";
import { Sec } from "../../components/Bits.jsx";
import { projects } from "../../data.js";
import Card from "../../components/Card.jsx";

export default function Featured() {
  return (
    <Sec title="Featured projects" say="Three to start with. Open one and I'll walk you through it.">
      <div className="grid">{projects.slice(0, 3).map((p, i) => <Card key={p.slug} p={p} i={i} />)}</div>
      <p className="all"><Link to="/projects">See all {projects.length} projects</Link></p>
    </Sec>
  );
}
