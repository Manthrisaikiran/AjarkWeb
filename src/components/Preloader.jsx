import { useEffect, useState } from "react";
import { reduced } from "../hooks";

export default function Preloader() {
  const [stage, setStage] = useState("in");
  useEffect(() => {
    const r = reduced();
    const a = setTimeout(() => setStage("out"), r ? 0 : 1500);
    const b = setTimeout(() => setStage("gone"), r ? 50 : 2500);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (stage === "gone") return null;
  return (
    <div className={"pre" + (stage === "out" ? " out" : "")} aria-hidden="true">
      <b>A</b>
      <span>Ajark IT Solutions</span>
    </div>
  );
}
