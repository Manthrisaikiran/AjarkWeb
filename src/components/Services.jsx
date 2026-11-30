import { useState } from "react";

const PRODUCTS = [
  { category: "build", title: "Enterprise software", text: "Custom software solutions tailored to your business requirements.", icon: "monitor", included: ["Scalable architecture", "Cloud integration", "24/7 support"] },
  { category: "grow", title: "Digital marketing", text: "Marketing strategies that boost your online presence.", icon: "chart", included: ["SEO optimization", "Social media management", "Content strategy"] },
  { category: "build", title: "Cloud solutions", text: "Secure and scalable cloud infrastructure for your business.", icon: "cloud", included: ["AWS / Azure / GCP", "Data backup", "Security compliance"] },
  { category: "advise", title: "Consulting services", text: "Expert guidance to help you make informed business decisions.", icon: "clock", included: ["Strategy planning", "Technology assessment", "Process optimization"] },
  { category: "build", title: "Mobile applications", text: "Native and cross-platform mobile apps for iOS and Android.", icon: "phone", included: ["User-friendly design", "High performance", "Regular updates"] },
  { category: "advise", title: "Data analytics", text: "Transform your data into actionable insights and intelligence.", icon: "bars", included: ["Real-time dashboards", "Predictive analytics", "Custom reports"] },
];

const SERVICES = [
  { title: "Web development", text: "Modern, responsive websites built with the latest technologies.", icon: "code" },
  { title: "E-commerce solutions", text: "Online stores with secure payments and streamlined inventory.", icon: "cart" },
  { title: "API development", text: "Reliable REST and GraphQL APIs that connect your systems.", icon: "api" },
  { title: "UI/UX design", text: "Clear, intuitive digital experiences designed around your users.", icon: "design" },
  { title: "DevOps & deployment", text: "Automated releases and cloud infrastructure built to scale.", icon: "devops" },
  { title: "Maintenance & support", text: "Ongoing updates and expert support to keep you running smoothly.", icon: "support" },
];

function Icon({ name }) {
  const icons = {
    monitor: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
    chart: <><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
    cloud: <><path d="M7 18a4 4 0 010-8 5 5 0 019.6-1A4.5 4.5 0 0117 18H7z" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
    bars: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    code: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" /></>,
    cart: <><path d="M3 4h2l2 11h11l2-8H6" /><circle cx="9" cy="20" r="1" /><circle cx="17" cy="20" r="1" /></>,
    api: <><rect x="3" y="4" width="7" height="6" rx="1.5" /><rect x="14" y="14" width="7" height="6" rx="1.5" /><path d="M10 7h3a2 2 0 012 2v5M14 17h-3a2 2 0 01-2-2v-5" /></>,
    design: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 9v11M12 14l2-2 3 3-2 2-3-3z" /></>,
    devops: <><path d="M7 17a4 4 0 01-.4-8A6 6 0 0118 8a4.5 4.5 0 01-.5 9H14" /><path d="M12 21V12m-3 3 3-3 3 3" /></>,
    support: <><path d="M4 13v-2a8 8 0 0116 0v2" /><path d="M4 12H3a2 2 0 00-2 2v2a2 2 0 002 2h2v-6H4zm16 0h1a2 2 0 012 2v2a2 2 0 01-2 2h-2v-6h1zM18 19a6 6 0 01-6 3" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>;
}

export default function Services() {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(null);

  const toggle = (index) => setExpanded(expanded === index ? null : index);

  return (
    <>
      <section className="products-section" id="products">
        <div className="wrap">
          <div className="head" data-rv>
            <div>
              <h2>Our products</h2>
              <p>Select a card to see what is included.</p>
            </div>
            <div className="tabs" role="group" aria-label="Filter products">
              {[["all", "All"], ["build", "Build"], ["grow", "Grow"], ["advise", "Advise"]].map(([value, label]) => (
                <button key={value} className="tab" data-f={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
              ))}
            </div>
          </div>
          <div className="product-grid" data-rv>
            {PRODUCTS.map((product, index) => (
              <article
                key={product.title}
                className={"product-card" + (filter !== "all" && filter !== product.category ? " hide" : "")}
                tabIndex="0"
                role="button"
                aria-expanded={expanded === index}
                onClick={() => toggle(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggle(index); }
                }}
              >
                <div className="ico"><Icon name={product.icon} /></div>
                <h3>{product.title}</h3>
                <p>{product.text}</p>
                <div className="more"><div><ul>{product.included.map((item) => <li key={item}>{item}</li>)}</ul></div></div>
                <div className="hint"><span>What's included</span><i>+</i></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="svc services-page" id="services">
        <div className="wrap">
          <div className="services-heading" data-rv>
            <span className="services-eyebrow">HOW WE HELP</span>
            <h2>Our services</h2>
            <p>From the first idea to ongoing support, we build digital solutions that help your business move forward.</p>
          </div>
          <div className="service-list" data-rv>
            {SERVICES.map((service) => (
              <a className="item" key={service.title} href="#contact">
                <div className="ico"><Icon name={service.icon} /></div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <span className="service-link">Explore service <em>→</em></span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="services-cta">
        <div className="wrap">
          <div className="box" data-rv>
            <h2>Not sure which solution fits?</h2>
            <a className="btn" href="#contact">Book a consultation</a>
          </div>
        </div>
      </section>
    </>
  );
}
