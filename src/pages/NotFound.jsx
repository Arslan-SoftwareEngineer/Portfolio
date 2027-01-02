import { Link } from "react-router-dom";
import { PageHead } from "../components/Bits.jsx";
import MiniMe from "../components/MiniMe.jsx";

export default function NotFound() {
  return <div className="nf"><MiniMe pose="think" /><PageHead title="Page not found" lead="That page doesn't exist."><Link className="btn primary" to="/">Back to home</Link></PageHead></div>;
}
