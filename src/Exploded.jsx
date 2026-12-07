import { useState } from "react";
import "./exploded.css";

// Isometric stack of plates (decorative) beside an ordered legend (the accessible content).
export default function Exploded({ layers, label, size = "lg", open }) {
  const [active, setActive] = useState(null);
  const on = (i) => ({ onMouseEnter: () => setActive(i), onMouseLeave: () => setActive(null) });

  // fine pointers only: tilt the lg scene a few degrees toward the cursor
  const tilt = (e) => {
    if (e.pointerType !== "mouse" || size !== "lg") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--tx", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
    e.currentTarget.style.setProperty("--ty", `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`);
  };
  const untilt = (e) => { e.currentTarget.style.removeProperty("--tx"); e.currentTarget.style.removeProperty("--ty"); };

  return (
    <div className={`exploded ${size}`} data-open={open}>
      <div className="stack" aria-hidden="true" onPointerMove={tilt} onPointerLeave={untilt}>
        <div className="scene">
          {layers.map((l, i) => (
            <div
              key={l.name}
              className={`plate${active === i ? " active" : ""}`}
              style={{ "--n": i, "--count": layers.length }}
              {...on(i)}
            >
              <span>{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
      <ol className="legend" aria-label={label}>
        {layers.map((l, i) => (
          <li
            key={l.name}
            className={active === i ? "active" : undefined}
            {...on(i)}
          >
            <span className="legend-num">{i + 1}</span>
            <strong>{l.name}</strong>
            <span>{l.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
