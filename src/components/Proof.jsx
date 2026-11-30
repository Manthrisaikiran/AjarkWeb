import { useEffect, useRef, useState } from "react";
import { STATS, QUOTES } from "../data";
import { reduced, useInView } from "../hooks";
import Title from "./Title";

function Stat({ n, p = "", s = "", label }) {
  const [ref, seen] = useInView({ threshold: 0.5 });
  const [v, setV] = useState(n);
  useEffect(() => {
    if (!seen || reduced()) return;
    let t0 = null, id;
    const f = (t) => {
      t0 ??= t;
      const k = Math.min((t - t0) / 1600, 1);
      setV(Math.round(n * (1 - Math.pow(1 - k, 3))));
      if (k < 1) id = requestAnimationFrame(f);
    };
    id = requestAnimationFrame(f);
    return () => cancelAnimationFrame(id);
  }, [seen]);
  return (
    <div ref={ref} data-rv>
      <b>{p}{v.toLocaleString("en-IN")}{s}</b>
      <span>{label}</span>
    </div>
  );
}

export default function Proof() {
  const q = useRef(null), hold = useRef(false), ixr = useRef(0);
  const [ix, setIx] = useState(0);
  const mark = (i) => { ixr.current = i; setIx(i); };
  const go = (i) => {
    const c = q.current, f = c.children[i];
    c.scrollTo({ left: f.offsetLeft - c.offsetLeft, behavior: reduced() ? "auto" : "smooth" });
    mark(i);
  };
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => { if (!hold.current) go((ixr.current + 1) % QUOTES.length); }, 4200);
    return () => clearInterval(t);
  }, []);
  const onScroll = () => {
    const c = q.current, s = c.scrollLeft;
    let best = 0, bd = Infinity;
    [...c.children].forEach((f, i) => { const d = Math.abs(f.offsetLeft - c.offsetLeft - s); if (d < bd) { bd = d; best = i; } });
    if (best !== ixr.current) mark(best);
  };

  return (
    <section className="proof">
      <div className="wrap">
        <div className="head" data-rv>
          <Title text="Join 5,000+ graduates" />
          <p>Our graduates have landed jobs, started freelancing careers and grown their own businesses. We guarantee job placement or your money back.</p>
          <div className="rating">★★★★★ 4.9/5 from 400+ reviews</div>
        </div>
        <div className="nums">{STATS.map((s) => <Stat key={s.label} {...s} />)}</div>
        <div className="quotes" ref={q} onScroll={onScroll}
          onPointerEnter={() => (hold.current = true)} onPointerLeave={() => (hold.current = false)}>
          {QUOTES.map((x) => (
            <figure key={x.name} data-rv>
              <blockquote>“{x.text}”</blockquote>
              <figcaption>
                <span className="av" style={{ "--c": x.color }}>{x.ini}</span>
                <span><b>{x.name}</b>{x.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="dots">
          {QUOTES.map((x, i) => (
            <button key={x.name} className={i === ix ? "on" : ""} aria-label={`Testimonial ${i + 1}`} onClick={() => go(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
