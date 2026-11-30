import { PROJECTS, PILLS } from "../data";
import { tiltMove, tiltLeave } from "../hooks";
import Title from "./Title";
import Photo from "./Photo";

export default function Projects() {
  return (
    <section id="events">
      <div className="wrap">
        <div className="head" data-rv>
          <Title text="Real projects you’ll complete" />
          <p>Eight hands-on projects that become a portfolio you can show to employers and clients.</p>
        </div>
        <div className="proj">
          {PROJECTS.map((p) => (
            <div key={p.title} style={{ "--c1": p.c1, "--c2": p.c2 }} data-rv onPointerMove={tiltMove} onPointerLeave={tiltLeave}>
              <Photo src={p.img} />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
        <div className="pills" data-rv>{PILLS.map((t) => <span key={t}>{t}</span>)}</div>
      </div>
    </section>
  );
}
