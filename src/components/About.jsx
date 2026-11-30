import "./About.css";

const differences = [
  {
    number: "01",
    title: "Industry-Oriented Learning",
    text: "Build practical, current skills shaped around the needs of today’s digital and technology-led workplaces.",
    icon: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /><path d="M8 7h8M8 11h7" /></>,
  },
  {
    number: "02",
    title: "Real-World Project Experience",
    text: "Turn new knowledge into hands-on experience through project-based learning and meaningful practice.",
    icon: <><path d="m8 17-5-5 5-5M16 7l5 5-5 5M14 4l-4 16" /></>,
  },
  {
    number: "03",
    title: "Career & Professional Development",
    text: "Grow with mentorship, career guidance and opportunities to build technical and soft skills.",
    icon: <><circle cx="12" cy="8" r="4" /><path d="M5 21v-2a7 7 0 0 1 14 0v2M19 8l2 2 3-3" /></>,
  },
  {
    number: "04",
    title: "Business & Talent Solutions",
    text: "Help businesses connect with skilled people through staffing, outsourcing and talent solutions.",
    icon: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></>,
  },
];

const values = [
  { title: "Innovation", detail: "Stay curious. Find thoughtful ways forward.", mark: "01" },
  { title: "Integrity", detail: "Act with honesty, transparency and care.", mark: "02" },
  { title: "Excellence", detail: "Bring quality and care to every detail.", mark: "03" },
  { title: "Customer Focus", detail: "Listen closely and deliver solutions that matter.", mark: "04" },
];

function Wave({ variant = "" }) {
  const gradientId = variant ? "about-wave-gradient-cta" : "about-wave-gradient";
  return (
    <svg className={`about-wave ${variant}`} viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#F47721" />
          <stop offset=".52" stopColor="#123B70" />
          <stop offset="1" stopColor="#EAF2FC" />
        </linearGradient>
      </defs>
      <path className="about-wave-line about-wave-line-one" fill={`url(#${gradientId})`} d="M0 130C190 30 324 205 526 122S856 30 1053 125s250 128 387 28v107H0Z" />
      <path className="about-wave-line about-wave-line-two" fill={`url(#${gradientId})`} d="M0 166C194 66 330 242 546 155s337-72 521 6 245 116 373 38v61H0Z" />
      <path className="about-wave-line about-wave-line-three" fill={`url(#${gradientId})`} d="M0 199c212-88 337 84 556 3s344-52 526 12 248 87 358 38v38H0Z" />
    </svg>
  );
}

function TeamVisual() {
  return (
    <div className="about-visual" data-rv>
      <img
        className="about-office"
        src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
        alt="A team working together around a table"
        loading="lazy"
      />
      <div className="about-image-shade" />
      <div className="about-visual-top">
        <span className="about-live-dot" />
        People. Potential. Progress.
      </div>
      <div className="about-visual-caption">
        <span>Skills for what’s next</span>
        <strong>Learning that moves you forward.</strong>
      </div>
      <div className="about-float-card">
        <span className="about-float-icon" aria-hidden="true">↗</span>
        <span><b>Ideas into impact</b><small>Learn · Build · Grow</small></span>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about-hero">
        <div className="about-orb about-orb-one" aria-hidden="true" />
        <div className="about-orb about-orb-two" aria-hidden="true" />
        <Wave />
        <div className="about-wrap about-hero-grid">
          <div className="about-intro" data-rv>
            <p className="about-eyebrow"><span /> About Ajark IT Solutions</p>
            <h1 id="about-title">Building Tomorrow.<br /><span>Empowering People.</span></h1>
            <p className="about-lead">
              We bridge the gap between talent and opportunity through technology, industry-focused learning and innovative business solutions.
            </p>
            <div className="about-actions">
              <a className="about-button about-button-primary" href="#services">Explore Our Services <span aria-hidden="true">↗</span></a>
              <a className="about-text-link" href="#contact">Talk to our team <span aria-hidden="true">→</span></a>
            </div>
            <div className="about-promise"><span aria-hidden="true">✳</span> Practical skills. Meaningful opportunity.</div>
          </div>
          <TeamVisual />
        </div>
      </div>

      <div className="about-story">
        <div className="about-wrap about-story-grid">
          <div className="about-section-label" data-rv>
            <span>01 / Who we are</span>
            <i aria-hidden="true" />
          </div>
          <div className="about-story-copy" data-rv>
            <h2>Technology opens doors.<br /><span>People make the difference.</span></h2>
            <p>
              AJARK IT SOLUTIONS empowers aspiring professionals with IT training, technical and soft-skills development, project-based learning, mentorship, internships and placement opportunities. We also support businesses through technology, staffing, outsourcing and talent solutions—connecting skilled people with meaningful opportunity.
            </p>
          </div>
        </div>
      </div>

      <div className="about-difference">
        <div className="about-wrap">
          <div className="about-heading-row" data-rv>
            <div>
              <p className="about-kicker">The AJARK approach</p>
              <h2>Learning with purpose.<br /><span>Progress with direction.</span></h2>
            </div>
            <p className="about-heading-aside">A connected approach to building individual potential and meeting business needs.</p>
          </div>
          <div className="about-feature-grid">
            {differences.map((item) => (
              <article className="about-feature" key={item.number} data-rv>
                <div className="about-feature-top">
                  <span className="about-feature-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{item.icon}</svg>
                  </span>
                  <span className="about-feature-number">{item.number}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="about-feature-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="about-values">
        <div className="about-wrap about-values-grid">
          <div className="about-values-intro" data-rv>
            <p className="about-kicker">What guides us</p>
            <h2>Good work starts<br />with <span>good values.</span></h2>
            <p>They shape how we learn, how we work with others and how we grow together.</p>
          </div>
          <div className="about-values-list">
            {values.map((value) => (
              <div className="about-value" key={value.mark} data-rv>
                <span className="about-value-mark">{value.mark}</span>
                <div><h3>{value.title}</h3><p>{value.detail}</p></div>
                <span className="about-value-symbol" aria-hidden="true">↗</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about-cta">
        <div className="about-cta-glow" aria-hidden="true" />
        <Wave variant="about-wave-cta" />
        <div className="about-wrap about-cta-content" data-rv>
          <p className="about-kicker">Your next chapter starts here</p>
          <h2>Let’s Build the<br /><span>Future Together.</span></h2>
          <p>Whether you’re building your skills or building your team, let’s find the right way forward.</p>
          <div className="about-actions about-actions-center">
            <a className="about-button about-button-light" href="#services">Explore Our Services <span aria-hidden="true">↗</span></a>
            <a className="about-button about-button-outline" href="#contact">Contact Our Team <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
