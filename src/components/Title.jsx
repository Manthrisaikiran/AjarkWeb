import { Fragment, useEffect, useRef, useState } from "react";

/** Section heading whose words slide up one by one when scrolled into view */
export default function Title({ text, as: Tag = "h2" }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={on ? "wv" : ""} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true"><i style={{ "--wd": i * 0.07 + "s" }}>{w}</i></span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}
