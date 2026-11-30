export default function confetti() {
  const c = document.createElement("canvas");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90";
  c.width = innerWidth; c.height = innerHeight;
  document.body.appendChild(c);
  const g = c.getContext("2d"), colors = ["#ffb629", "#7c5cff", "#22c58b", "#ff6b6b", "#4ba3ff"];
  const bits = Array.from({ length: 140 }, (_, i) => ({
    x: innerWidth / 2, y: innerHeight * 0.6,
    vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 4,
    s: Math.random() * 8 + 4, c: colors[i % 5], r: Math.random() * 6,
  }));
  let t = 0;
  (function frame() {
    g.clearRect(0, 0, c.width, c.height);
    bits.forEach((p) => {
      p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += 0.2;
      g.fillStyle = p.c; g.save(); g.translate(p.x, p.y); g.rotate(p.r);
      g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore();
    });
    if (++t < 150) requestAnimationFrame(frame); else c.remove();
  })();
}
