import { useState } from "react";
import { PHONE_INDIA } from "../data";
import "./Contact.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  privacy: false,
};

function validate(form) {
  const errors = {};

  if (form.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!/^\+?[\d\s().-]{7,20}$/.test(form.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (form.subject.trim().length < 2) errors.subject = "Please enter a subject.";
  if (form.message.trim().length < 5) {
    errors.message = "Please enter a message of at least 5 characters.";
  }
  if (!form.privacy) errors.privacy = "Please agree before continuing.";

  return errors;
}

function ContactIcon({ type }) {
  const paths = {
    address: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    phone: (
      <path d="M7.1 3.8 9.3 3a1.5 1.5 0 0 1 1.8.8l1.1 2.7a1.5 1.5 0 0 1-.4 1.7L10.4 9.5a14.2 14.2 0 0 0 4.1 4.1l1.3-1.4a1.5 1.5 0 0 1 1.7-.4l2.7 1.1a1.5 1.5 0 0 1 .8 1.8l-.8 2.2a2.3 2.3 0 0 1-2.4 1.5A16.9 16.9 0 0 1 4.8 6.2a2.3 2.3 0 0 1 1.5-2.4Z" />
    ),
    email: (
      <>
        <rect x="3.5" y="5" width="17" height="14" rx="2" />
        <path d="m4.5 7 7.5 5.5L19.5 7" />
      </>
    ),
    hours: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
  };

  return (
    <span className="contact-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        {paths[type]}
      </svg>
    </span>
  );
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isPreparing, setIsPreparing] = useState(false);
  const [readyToSend, setReadyToSend] = useState(false);

  const updateField = (field) => (event) => {
    const value = field === "privacy" ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setReadyToSend(false);
  };

  const submit = (event) => {
    event.preventDefault();
    if (isPreparing) return;

    const nextErrors = validate(form);
    setErrors(nextErrors);
    setReadyToSend(false);

    if (Object.keys(nextErrors).length > 0) return;

    setIsPreparing(true);
    window.setTimeout(() => {
      setIsPreparing(false);
      setReadyToSend(true);
    }, 250);
  };

  const whatsappMessage = encodeURIComponent(
    [
      "Hi Ajark team, I'd like to get in touch.",
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Subject: ${form.subject.trim()}`,
      `Message: ${form.message.trim()}`,
    ].join("\n"),
  );
  const whatsappUrl = `https://wa.me/${PHONE_INDIA}?text=${whatsappMessage}`;

  return (
    <section className="contact-page" id="contact">
      <div className="contact-layout">
        <div className="contact-form-card" data-rv>
          <div className="contact-form-heading">
            <p className="contact-eyebrow">CONTACT AJARK</p>
            <h2 className="contact-title">Let&apos;s Build Something Great Together</h2>
            <p className="contact-intro">
              Have a project in mind or need expert IT solutions? Our team is
              ready to help you turn your ideas into reality.
            </p>
          </div>

          {readyToSend ? (
            <div className="contact-confirmation" role="status">
              <span className="contact-confirmation-mark" aria-hidden="true">✓</span>
              <h3>Your message is ready</h3>
              <p>
                This form isn&apos;t connected to a website backend. Continue to
                WhatsApp to review and send your message to our team.
              </p>
              <a
                className="contact-submit"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Continue to WhatsApp
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          ) : (
            <form className="contact-form" noValidate onSubmit={submit}>
              <div className={`contact-field${errors.name ? " has-error" : ""}`}>
                <label htmlFor="contact-name">Full Name <span aria-hidden="true">*</span></label>
                <input
                  autoComplete="name"
                  id="contact-name"
                  name="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={updateField("name")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  required
                />
                {errors.name && <span className="contact-error" id="contact-name-error">{errors.name}</span>}
              </div>

              <div className={`contact-field${errors.email ? " has-error" : ""}`}>
                <label htmlFor="contact-email">Email Address <span aria-hidden="true">*</span></label>
                <input
                  autoComplete="email"
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={updateField("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  required
                />
                {errors.email && <span className="contact-error" id="contact-email-error">{errors.email}</span>}
              </div>

              <div className={`contact-field${errors.phone ? " has-error" : ""}`}>
                <label htmlFor="contact-phone">Phone Number <span aria-hidden="true">*</span></label>
                <input
                  autoComplete="tel"
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 00000 00000"
                  value={form.phone}
                  onChange={updateField("phone")}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                  required
                />
                {errors.phone && <span className="contact-error" id="contact-phone-error">{errors.phone}</span>}
              </div>

              <div className={`contact-field${errors.subject ? " has-error" : ""}`}>
                <label htmlFor="contact-subject">Subject <span aria-hidden="true">*</span></label>
                <input
                  id="contact-subject"
                  name="subject"
                  placeholder="How can we help?"
                  value={form.subject}
                  onChange={updateField("subject")}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  required
                />
                {errors.subject && <span className="contact-error" id="contact-subject-error">{errors.subject}</span>}
              </div>

              <div className={`contact-field contact-message-field${errors.message ? " has-error" : ""}`}>
                <label htmlFor="contact-message">Message <span aria-hidden="true">*</span></label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us a little about what you have in mind..."
                  value={form.message}
                  onChange={updateField("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  required
                />
                {errors.message && <span className="contact-error" id="contact-message-error">{errors.message}</span>}
              </div>

              <div className={`contact-privacy${errors.privacy ? " has-error" : ""}`}>
                <input
                  id="contact-privacy"
                  name="privacy"
                  type="checkbox"
                  checked={form.privacy}
                  onChange={updateField("privacy")}
                  aria-invalid={Boolean(errors.privacy)}
                  aria-describedby={errors.privacy ? "contact-privacy-error" : undefined}
                  required
                />
                <label htmlFor="contact-privacy">
                  I agree to the Privacy Policy and Terms of Conditions.
                </label>
                {errors.privacy && <span className="contact-error" id="contact-privacy-error">{errors.privacy}</span>}
              </div>

              <button
                className="contact-submit"
                type="submit"
                disabled={isPreparing}
                aria-busy={isPreparing}
              >
                {isPreparing ? (
                  <>
                    <span className="contact-spinner" aria-hidden="true" />
                    Preparing message...
                  </>
                ) : (
                  <>
                    Send Message
                    <span aria-hidden="true">↗</span>
                  </>
                )}
              </button>
              <p className="contact-form-note">
                Your information is safe with us. We&apos;ll only use it to
                respond to your inquiry.
              </p>
              <p className="contact-form-handoff">
                You&apos;ll review and send your message in WhatsApp.
              </p>
            </form>
          )}
        </div>

        <aside className="contact-info" aria-labelledby="contact-info-title">
          <div className="contact-info-heading" data-rv>
            <p className="contact-eyebrow">HERE WHEN YOU NEED US</p>
            <h2 id="contact-info-title">Get in Touch</h2>
            <p>
              We&apos;re here to help! Reach out to us through any of the
              following channels, and our team will respond as soon as possible.
            </p>
          </div>

          <div className="contact-info-grid">
            <section className="contact-info-item contact-addresses" data-rv>
              <div className="contact-info-item-heading">
                <ContactIcon type="address" />
                <h3>Address</h3>
              </div>
              <div className="contact-address-columns">
                <p>
                  <strong>India</strong>
                  5th Floor, Ajark IT Solutions, Western Aqua, Workafella, Cross
                  Street 1, Kondapur, Whitefields, Gachibowli, Kondapur,
                  Hyderabad, Telangana 500084.
                </p>
                <p>
                  <strong>UAE</strong>
                  CWS-1V-000235, 26th Floor, Amber Gem Tower, Sheikh Khalifa
                  Street, Ajman, UAE.
                </p>
              </div>
            </section>

            <section className="contact-info-item" data-rv>
              <div className="contact-info-item-heading">
                <ContactIcon type="phone" />
                <h3>Phone</h3>
              </div>
              <ul className="contact-link-list">
                <li><span>India</span><a href="tel:+919030320411">+91 90303 20411</a></li>
                <li><span>Dubai</span><a href="tel:+971559923473">+971 55 992 3473</a></li>
              </ul>
            </section>

            <section className="contact-info-item" data-rv>
              <div className="contact-info-item-heading">
                <ContactIcon type="email" />
                <h3>Email</h3>
              </div>
              <ul className="contact-link-list">
                <li><a href="mailto:info@ajarksolutions.com">info@ajarksolutions.com</a></li>
                <li><a href="mailto:support@ajarksolutions.com">support@ajarksolutions.com</a></li>
              </ul>
            </section>

            <section className="contact-info-item" data-rv>
              <div className="contact-info-item-heading">
                <ContactIcon type="hours" />
                <h3>Business Hours</h3>
              </div>
              <ul className="contact-hours">
                <li><span>Monday - Friday</span><span>9:00 AM - 6:00 PM</span></li>
                <li><span>Saturday</span><span>10:00 AM - 4:00 PM</span></li>
                <li><span>Sunday</span><span>Closed</span></li>
              </ul>
            </section>

            <section className="contact-emergency" data-rv>
              <span className="contact-emergency-mark" aria-hidden="true">!</span>
              <div>
                <h3>Emergency Support</h3>
                <p>
                  For urgent matters, call our 24/7 emergency line:
                </p>
                <div className="contact-emergency-links">
                  <a href="tel:+919030320411">+91 90303 20411</a>
                  <span aria-hidden="true">/</span>
                  <a href="tel:+971559923473">+971 55 992 3473</a>
                </div>
              </div>
            </section>
          </div>
        </aside>
      </div>
    </section>
  );
}
