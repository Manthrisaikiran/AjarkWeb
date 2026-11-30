import { useEffect, useRef, useState } from "react";

export const reduced = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

/** true once the element has scrolled into view */
export function useInView(opts = { threshold: 0.3 }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, opts);
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

/** slide-in animation for every element marked with data-rv */
export function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll("[data-rv]")];
    els.forEach((e) => {
      e.classList.add("rv");
      e.style.setProperty("--d", ([].indexOf.call(e.parentNode.children, e) % 4) * 0.09 + "s");
    });
    const io = new IntersectionObserver((en) => en.forEach((x) => {
      if (!x.isIntersecting) return;
      const e = x.target;
      io.unobserve(e);
      e.classList.add("in");
      setTimeout(() => { e.classList.remove("rv", "in"); e.style.removeProperty("--d"); }, 1300);
    }), { threshold: 0.15 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/** 3D tilt + spotlight handlers for cards and tiles */
export const tiltMove = (e) => {
  const c = e.currentTarget, r = c.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  c.style.setProperty("--mx", x * 100 + "%");
  c.style.setProperty("--my", y * 100 + "%");
  if (!c.classList.contains("rv") && !reduced() && matchMedia("(hover:hover)").matches)
    c.style.transform = `perspective(700px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-4px)`;
};
export const tiltLeave = (e) => { e.currentTarget.style.transform = ""; };
