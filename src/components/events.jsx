import { useState } from "react";
import "./events-section.css";

const benefits = [
  { icon: "01", title: "Practical Learning", text: "Explore concepts through practical examples and guided learning." },
  { icon: "02", title: "Industry Insights", text: "Understand current trends, tools and industry expectations." },
  { icon: "03", title: "Expert Guidance", text: "Learn from experienced professionals and mentors." },
  { icon: "04", title: "Career Growth", text: "Build confidence and develop skills for your career." },
];

const agenda = [
  "Introduction and welcome",
  "Industry overview and trends",
  "Technical learning session",
  "Practical demonstrations",
  "Interactive discussion",
  "Real-world use cases",
  "Questions and answers",
  "Closing and next steps",
];

const audience = [
  { title: "Students", text: "Students interested in exploring technology and career opportunities." },
  { title: "Fresh Graduates", text: "Graduates looking to develop industry-ready skills." },
  { title: "Professionals", text: "Professionals interested in expanding their knowledge." },
];

const faqs = [
  {
    question: "Who can attend this event?",
    answer: "Students, graduates and professionals interested in the session are welcome."
  },
  {
    question: "Will I receive a certificate?",
    answer: "Certificate availability can be confirmed by the AJARK event team."
  },
  {
    question: "How can I register?",
    answer: "Fill out the registration form below and submit your details."
  },
  {
    question: "Is the event online or offline?",
    answer: "Please refer to the event details above for the mode of participation."
  },
];

export default function Events() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9+\-\s]{10,15}$/.test(form.phone)) {
      alert("Please enter a valid phone number.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <section className="ajk-events" id="events">

      <section className="ev-hero ev-block">
        <div className="ev-container">
          <span className="ev-badge">
            <i /> Upcoming Event
          </span>

          <h1>Learn, Connect & Grow with AJARK</h1>

          <p className="ev-lead">
            Join our learning sessions and explore technology,
            industry knowledge and opportunities for professional growth.
          </p>

          <div className="ev-facts">
            <div className="ev-fact">
              <dt>Date</dt>
              <dd>Coming Soon</dd>
            </div>

            <div className="ev-fact">
              <dt>Mode</dt>
              <dd>Online / Offline</dd>
            </div>

            <div className="ev-fact ev-fact--accent">
              <dt>Registration</dt>
              <dd>Open</dd>
            </div>
          </div>

          <div className="ev-cta">
            <a href="#ev-register" className="ev-btn">
              Register Now →
            </a>
          </div>

          <p className="ev-note">
            <b>Stay connected!</b> Event details will be updated soon.
          </p>
        </div>
      </section>

      <section className="ev-block">
        <div className="ev-container">
          <div className="ev-head">
            <span className="ev-eyebrow">Why Attend</span>
            <h2 className="ev-h2">Experience More Than Just a Session</h2>
            <p className="ev-lead">
              Gain valuable insights, connect with ideas and
              explore new learning opportunities.
            </p>
          </div>

          <div className="ev-grid ev-grid--4">
            {benefits.map((item) => (
              <article className="ev-card" key={item.title}>
                <div className="ev-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-block">
        <div className="ev-container">
          <div className="ev-head">
            <span className="ev-eyebrow">Session Outline</span>
            <h2 className="ev-h2">What You Will Explore</h2>
          </div>

          <ul className="ev-agenda">
            {agenda.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <div className="ev-audience">
            <h3>Who Is This For?</h3>

            <div className="ev-grid ev-grid--3">
              {audience.map((item) => (
                <article className="ev-card ev-card--line" key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ev-block">
        <div className="ev-container ev-mentor">
          <div className="ev-mentor-copy">
            <span className="ev-eyebrow">Learning Experience</span>
            <h2 className="ev-h2">Guidance That Makes a Difference</h2>

            <p>
              Discover an engaging learning experience designed to
              help participants gain knowledge, confidence and
              practical understanding through expert guidance.
            </p>
          </div>

          <ul className="ev-proof">
            <li>Guided learning and practical insights</li>
            <li>Interactive sessions and discussions</li>
            <li>Industry-focused knowledge</li>
            <li>Learning and networking opportunities</li>
          </ul>
        </div>
      </section>

      <section className="ev-block ev-register" id="ev-register">
        <div className="ev-container">
          <div className="ev-head ev-head--center">
            <span className="ev-eyebrow">Registration</span>
            <h2 className="ev-h2">Reserve Your Spot</h2>
            <p className="ev-lead">
              Fill in your details to express your interest in attending.
            </p>
          </div>

          <div className="ev-form-wrap">
            {submitted ? (
              <div className="ev-success">
                <h3>Thank You for Registering!</h3>
                <p>
                  Your details have been entered successfully in
                  this demo. This form is not connected to AJARK's
                  registration database yet.
                </p>
              </div>
            ) : (
              <>
                <div className="ev-fee">
                  <span>Event Registration</span>
                  <strong>Details Soon</strong>
                </div>

                <form className="ev-form" onSubmit={handleSubmit}>
                  <div>
                    <label className="ev-label" htmlFor="ev-name">
                      Full Name <span>*</span>
                    </label>
                    <input
                      className="ev-field"
                      id="ev-name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="ev-label" htmlFor="ev-email">
                      Email Address <span>*</span>
                    </label>
                    <input
                      className="ev-field"
                      id="ev-email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="ev-label" htmlFor="ev-phone">
                      Phone Number <span>*</span>
                    </label>
                    <input
                      className="ev-field"
                      id="ev-phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button className="ev-btn ev-btn--block" type="submit">
                    Submit Registration →
                  </button>
                </form>

                <p className="ev-legal">
                  By submitting, you express interest in participating
                  in an AJARK event.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="ev-block">
        <div className="ev-container">
          <div className="ev-head ev-head--center">
            <span className="ev-eyebrow">FAQ</span>
            <h2 className="ev-h2">Frequently Asked Questions</h2>
          </div>

          <div className="ev-faq">
            {faqs.map((item, index) => (
              <details key={index}>
                <summary>{item.question}</summary>
                <div className="ev-answer">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

    </section>
  );
}
