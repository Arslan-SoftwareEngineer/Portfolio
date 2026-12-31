import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useTheme } from "../theme.jsx";
import { places } from "../lines.js";
import Quests from "./Quests.jsx";
const ic = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
const sun = <svg {...ic}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" /></svg>;
const moon = <svg {...ic}><path d="M21 12.800A9 9 0 1 1 11.200 3a7 7 0 0 0 9.800 9.800z" /></svg>;
export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggle } = useTheme();
  const on = (p) => (p === "/" ? pathname === "/" : pathname.startsWith(p));
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="nav">
      <div className="bar">
        <Link to="/" className="logo"><img src="/favicon_io/android-chrome-192x192.png" alt="" width="36" height="36" />arslan<b>.dev</b></Link>
        <nav className={open ? "open" : ""} aria-label="Main">
          {places.map((p) => <Link key={p.to} to={p.to} className={on(p.to) ? "active" : ""} onClick={() => setOpen(false)}>{on(p.to) && <motion.u layoutId="ul" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}<span>{p.name}</span></Link>)}
        </nav>
        <div className="tools">
          <Quests />
          <button className="tbtn" type="button" onClick={toggle} aria-label={"Switch to " + (theme === "dark" ? "day" : "night")} title={theme === "dark" ? "Make it day" : "Make it night"}>{theme === "dark" ? sun : moon}</button>
          <button className="menu" type="button" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close" : "Menu"}</button>
        </div>
      </div>
    </header>
  );
}
