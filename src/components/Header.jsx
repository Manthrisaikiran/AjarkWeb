import { useState } from "react";
import { NAV } from "../data";

export default function Header({ active, theme, onTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap nav">
        <a className="logo" href="#top"><i>A</i>Ajark IT Solutions</a>
        <nav aria-label="Main">
          <ul id="links" className={open ? "open" : ""} onClick={() => setOpen(false)}>
            {NAV.map(([id, label]) => (
              <li key={id}><a href={"#" + id} className={active === id ? "act" : ""}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="btn brand" href="#contact" style={{ padding: "10px 20px", fontSize: 15 }}>Consult now</a>
        <button className="tg" onClick={onTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
          {theme === "dark" ? "☀" : "🌙"}
        </button>
        <button className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>Menu</button>
      </div>
    </header>
  );
}
