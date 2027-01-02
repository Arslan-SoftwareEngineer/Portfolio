import { useEffect, useRef, useState } from "react";
import { useGame } from "../game.jsx";
import { EMAIL, services } from "../data.js";
const timelines = ["As soon as possible", "Within a month", "Flexible"];
const enc = (d) => Object.keys(d).map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(d[k])).join("&");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* The draft stays in this browser tab until it has been sent, so a failed send or a reload loses nothing. */
const drafts = {
  get: (k) => { try { return JSON.parse(sessionStorage.getItem("draft-" + k)) || {}; } catch { return {}; } },
  set: (k, v) => { try { v ? sessionStorage.setItem("draft-" + k, JSON.stringify(v)) : sessionStorage.removeItem("draft-" + k); } catch { /* storage unavailable */ } }
};

/* Only a clear "busy, try later" from the server is retried by itself. After anything unclear the visitor decides, so nothing is sent twice. */
async function post(body, left = 2, gap = 2000) {
  const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body, signal: AbortSignal.timeout?.(20000) });
  if (r.ok) return;
  if (left && (r.status === 429 || r.status === 503)) { await wait(gap * (0.8 + Math.random() * 0.4)); return post(body, left - 1, gap * 2); }
  throw new Error("failed");
}

export default function Form({ kind = "request", service = "" }) {
  const full = kind === "request";
  const { say } = useGame();
  const [draft] = useState(() => drafts.get(kind));
  const [pick, setPick] = useState(service || draft.service || "");
  useEffect(() => { if (service) setPick(service); }, [service]);
  const [st, setSt] = useState("idle"), [doubt, setDoubt] = useState(false), [mail, setMail] = useState("");
  const born = useRef(0), busy = useRef(false);
  useEffect(() => { born.current = Date.now(); }, []);
  const read = (f) => { const { "bot-field": a, "company-website": b, human, ...data } = Object.fromEntries(new FormData(f).entries()); return { data, trap: a || b, human }; };
  const keep = (e) => drafts.set(kind, read(e.currentTarget).data);
  const submit = async (e) => {
    e.preventDefault();
    if (busy.current) return;
    const f = e.target, { data, trap, human } = read(f);
    // Bots fill in the hidden fields or send within a moment. Autofill can do the same, so a person gets a box to tick instead of a lost message.
    if (!human && (trap || Date.now() - born.current < 2500)) { setDoubt(true); return; }
    busy.current = true; setSt("sending"); drafts.set(kind, data);
    try {
      await post(enc({ "form-name": kind, "bot-field": "", ...data }));
      drafts.set(kind, null); setDoubt(false); setSt("done"); say("Message received. Thank you!", "cheer");
    } catch {
      setMail(`mailto:${EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.message)}`);
      setSt(navigator.onLine === false ? "offline" : "error");
    }
    busy.current = false;
  };
  const again = () => { for (const k in draft) delete draft[k]; setPick(service); born.current = Date.now(); setSt("idle"); };
  if (st === "done") return (
    <div className="box ok"><span className="eyebrow">message sent</span><h3>Thank you, I've received it.</h3>
      <p>I'll reply to the email address you provided.</p>
      <button className="btn" type="button" onClick={again}>Send another</button></div>
  );
  return (
    <form className="form box" onSubmit={submit} onInput={keep}>
      <div className="hp" aria-hidden="true">
        <label>Leave this empty<input name="bot-field" tabIndex="-1" autoComplete="off" /></label>
        <label>Leave this empty too<input name="company-website" tabIndex="-1" autoComplete="off" /></label>
      </div>
      <div className="two">
        <label>Your name<input name="name" defaultValue={draft.name} maxLength={120} required autoComplete="name" /></label>
        <label>Your email<input type="email" name="email" defaultValue={draft.email} maxLength={254} required autoComplete="email" /></label>
      </div>
      {full && (
        <div className="two">
          <label>Service needed<select name="service" required value={pick} onChange={(e) => setPick(e.target.value)}><option value="" disabled>Choose one</option>{services.map(([s]) => <option key={s}>{s}</option>)}<option>Something else</option></select></label>
          <label>Timeline<select name="timeline" defaultValue={draft.timeline || timelines[2]}>{timelines.map((s) => <option key={s}>{s}</option>)}</select></label>
        </div>
      )}
      <label>Subject<input name="subject" defaultValue={draft.subject} maxLength={200} required /></label>
      <label>Message<textarea name="message" defaultValue={draft.message} rows="6" maxLength={5000} required placeholder={full ? "Describe what you need, any deadlines and relevant links." : "How can I help?"} /></label>
      {doubt && <label className="human"><input type="checkbox" name="human" required />Quick check: tick this if you're a person, then send again.</label>}
      <button className="btn primary" type="submit" disabled={st === "sending"}>{st === "sending" ? "Sending..." : full ? "Send request" : "Send message"}</button>
      {(st === "error" || st === "offline") && <p className="err" role="alert">{st === "offline" ? "You're offline, so that didn't send." : "I couldn't confirm that it was sent."} Your message is still here, so you can try again in a moment, or <a href={mail}>send it by email</a>.</p>}
    </form>
  );
}
