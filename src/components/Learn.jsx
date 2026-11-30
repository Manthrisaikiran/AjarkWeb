import { useEffect, useRef, useState } from "react";
import { CURRICULUM } from "../data";
import { reduced } from "../hooks";
import Title from "./Title";

export default function Learn() {
  const [open, setOpen] = useState(0);
  const touched = useRef(false);

  // auto-open the next section until the visitor clicks one
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => { if (!touched.current) setOpen((o) => (o + 1) % CURRICULUM.length); }, 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="learn" id="learn">
      <div className="wrap split">
        <div className="head" data-rv>
          <Title text="Learn AI-native digital marketing" />
          <p>A hands-on curriculum that takes you from the foundations to professional, job-ready work.</p>
          <a className="btn brand" href="#contact">Get the full syllabus</a>
        </div>
        <div>
          {CURRICULUM.map((c, i) => (
            <details key={c.title} open={open === i} data-rv>
              <summary onClick={(e) => { e.preventDefault(); touched.current = true; setOpen(open === i ? -1 : i); }}>{c.title}</summary>
              <p>{c.text}</p>
              <ul>{c.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
