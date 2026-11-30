import { useState } from "react";
import { PHONE_INDIA } from "../data";
import { reduced } from "../hooks";
import confetti from "../confetti";
import Title from "./Title";

const rules = {
  name: (v) => v.trim().length > 1,
  contact: (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim()) || /^[+\d][\d\s-]{7,}$/.test(v.trim()),
  msg: (v) => v.trim().length > 4,
};

export default function Contact() {
  const [f, setF] = useState({ name: "", contact: "", msg: "" });
  const [bad, setBad] = useState({});
  const [sent, setSent] = useState(false);
  const [shake, setShake] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const b = {};
    Object.keys(rules).forEach((k) => { if (!rules[k](f[k])) b[k] = true; });
    setBad(b);
    if (Object.keys(b).length) { setShake(true); return; }
    setSent(true);
    if (!reduced()) confetti();
  };
  const wa = `https://wa.me/${PHONE_INDIA}?text=` + encodeURIComponent(`Hi Ajark team, I’m ${f.name} (${f.contact}). ${f.msg}`);

  return (
    <section className="cta" id="contact">
      <div className="wrap">
        <Title text="Ready to build your digital future?" />
        <p data-rv>Join our AI-powered marketing program or bring us your next project. Call or message us and we’ll reply within a working day.</p>
        {sent ? (
          <div className="ok" role="status" style={{ display: "block" }}>
            <h3>Thanks, your message is ready</h3>
            <p>Tap below to send it to our team on WhatsApp.</p>
            <a className="btn primary" href={wa} target="_blank" rel="noopener">Open WhatsApp</a>
          </div>
        ) : (
          <form noValidate aria-label="Contact form" className={shake ? "shake" : ""} onSubmit={submit} onAnimationEnd={() => setShake(false)}>
            <div className={"f" + (bad.name ? " bad" : "")}>
              <input id="n" name="name" placeholder=" " autoComplete="name" value={f.name} onChange={set("name")} />
              <label htmlFor="n">Your name</label>
              <span className="err">Enter your name.</span>
            </div>
            <div className={"f" + (bad.contact ? " bad" : "")}>
              <input id="c" name="contact" placeholder=" " autoComplete="email" value={f.contact} onChange={set("contact")} />
              <label htmlFor="c">Email or phone</label>
              <span className="err">Enter a valid email or phone number.</span>
            </div>
            <div className={"f" + (bad.msg ? " bad" : "")}>
              <textarea id="m" name="msg" rows="3" placeholder=" " value={f.msg} onChange={set("msg")} />
              <label htmlFor="m">How can we help?</label>
              <span className="err">Tell us a little about your project.</span>
            </div>
            <button className="btn brand" type="submit">Send message</button>
          </form>
        )}
        <div className="ctas">
          <a className="btn ghost" href="tel:+919030320411">Call India</a>
          <a className="btn ghost" href="tel:+971559923473">Call Dubai</a>
        </div>
      </div>
    </section>
  );
}
