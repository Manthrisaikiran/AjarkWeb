import { SERVICES } from "../data";
import { tiltMove, tiltLeave } from "../hooks";
import Title from "./Title";
import Photo from "./Photo";

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="head" data-rv>
          <Title text="Everything your brand needs to grow online" />
          <p>Creative craft and data intelligence in one team. Pick a single service or run the full stack with us.</p>
        </div>
        <div className="svc">
          {SERVICES.map((s) => (
            <article key={s.title} className={"card" + (s.big ? " big" : "")} style={{ "--tint": s.tint }}
              data-rv onPointerMove={tiltMove} onPointerLeave={tiltLeave}>
              <Photo src={s.img} />
              <div className="ico">{s.icon}</div>
              <h3>{s.title}</h3>
              <div className="tag">{s.tag}</div>
              <p>{s.text}</p>
              <ul>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
