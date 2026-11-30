import { useEffect, useRef, useState } from "react";
import { reduced } from "../hooks";

const WORDS = ["business", "brand", "sales", "audience"];

export default function Hero() {
  const cv = useRef(null), hero = useRef(null), dash = useRef(null), left = useRef(null);
  const mouse = useRef({ x: -999, y: -999 });
  const [word, setWord] = useState(WORDS[0]);
  const [live, setLive] = useState([12480, 3912, 286]);

  // typed rotating word
  useEffect(() => {
    if (reduced()) return;
    let wi = 0, ci = WORDS[0].length, del = true, t;
    const tick = () => {
      if (del) {
        ci--; setWord(WORDS[wi].slice(0, ci));
        if (ci <= 0) { del = false; wi = (wi + 1) % WORDS.length; }
        t = setTimeout(tick, 70);
      } else {
        ci++; setWord(WORDS[wi].slice(0, ci));
        if (ci >= WORDS[wi].length) { del = true; t = setTimeout(tick, 1900); } else t = setTimeout(tick, 110);
      }
    };
    t = setTimeout(tick, 2200);
    return () => clearTimeout(t);
  }, []);

  // live dashboard numbers
  useEffect(() => {
    if (reduced()) return;
    const i = setInterval(() => setLive((v) => v.map((n) => n + Math.ceil(Math.random() * 4))), 1400);
    return () => clearInterval(i);
  }, []);

  // moving network of dots
  useEffect(() => {
    if (reduced()) return;
    const c = cv.current, cx = c.getContext("2d");
    let P = [], raf;
    const size = () => {
      c.width = c.offsetWidth; c.height = c.offsetHeight;
      P = Array.from({ length: Math.min(70, Math.floor(c.width / 18)) }, () => ({
        x: Math.random() * c.width, y: Math.random() * c.height,
        vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
      }));
    };
    size();
    addEventListener("resize", size);
    const draw = () => {
      cx.clearRect(0, 0, c.width, c.height);
      const { x: mx, y: my } = mouse.current;
      P.forEach((a, i) => {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > c.width) a.vx *= -1;
        if (a.y < 0 || a.y > c.height) a.vy *= -1;
        cx.fillStyle = "rgba(255,182,41,.85)"; cx.beginPath(); cx.arc(a.x, a.y, 2, 0, 6.3); cx.fill();
        for (let j = i + 1; j < P.length; j++) {
          const b = P[j], dx = a.x - b.x, dy = a.y - b.y, dd = dx * dx + dy * dy;
          if (dd < 14000) {
            cx.strokeStyle = `rgba(165,139,255,${(1 - dd / 14000) * 0.5})`;
            cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke();
          }
        }
        const ex = a.x - mx, ey = a.y - my, ed = ex * ex + ey * ey;
        if (ed < 28000) {
          cx.strokeStyle = `rgba(255,182,41,${(1 - ed / 28000) * 0.7})`;
          cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(mx, my); cx.stroke();
        }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); };
  }, []);

  // scroll parallax
  useEffect(() => {
    if (reduced()) return;
    const onScroll = () => {
      const y = scrollY;
      if (y < 900) { dash.current.style.translate = `0 ${y * -0.07}px`; left.current.style.translate = `0 ${y * 0.1}px`; }
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const onMove = (e) => {
    const r = cv.current.getBoundingClientRect();
    mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    if (!reduced() && matchMedia("(hover:hover)").matches) {
      const x = mouse.current.x / r.width - 0.5, y = mouse.current.y / r.height - 0.5;
      dash.current.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
    }
  };
  const onLeave = () => { mouse.current = { x: -999, y: -999 }; dash.current.style.transform = ""; };

  return (
    <div className="hero" ref={hero} onPointerMove={onMove} onPointerLeave={onLeave}>
      <canvas id="net" ref={cv} aria-hidden="true" />
      <div className="wrap">
        <div ref={left}>
          <h1>Marketing that grows your <span id="rot">{word || "\u00a0"}</span> with AI.</h1>
          <p className="lead">Ajark IT Solutions is your digital marketing partner for social media, video, ads, analytics and web development.</p>
          <div className="ctas">
            <a className="btn primary" href="#services">Explore our services</a>
            <a className="btn ghost" href="#contact">Get in touch</a>
          </div>
        </div>
        <div className="dash" ref={dash} aria-label="Sample campaign dashboard">
          <span className="chip a">Social reach up</span>
          <h3>Campaign growth <small><i className="dot" />Live sample data</small></h3>
          <svg viewBox="0 0 400 190" role="img" aria-label="Rising growth line chart">
            <defs>
              <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#7c5cff" stopOpacity=".35" />
                <stop offset="1" stopColor="#7c5cff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 170H400M0 120H400M0 70H400" stroke="#e2e0f5" strokeWidth="1" />
            <path d="M10 160 L80 140 L150 148 L220 98 L290 82 L390 24 V180 H10Z" fill="url(#g)" />
            <path className="line" d="M10 160 L80 140 L150 148 L220 98 L290 82 L390 24" fill="none" stroke="#4b3df0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="390" cy="24" r="8" fill="#ffb629" stroke="#fff" strokeWidth="3" />
          </svg>
          <div className="kpis">
            {["Followers", "Ad clicks", "Leads"].map((l, i) => (
              <div key={l}><b>{live[i].toLocaleString("en-IN")}</b>{l}</div>
            ))}
          </div>
          <span className="chip b">Leads coming in</span>
        </div>
      </div>
    </div>
  );
}
