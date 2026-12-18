import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const glowRegistry = new Set();
let listenerAttached = false;

function ensurePointerTracker() {
  if (listenerAttached || typeof window === "undefined") return;
  listenerAttached = true;

  const handleMove = (e) => {
    const x = e.clientX;
    const y = e.clientY;
    glowRegistry.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const dx = Math.max(rect.left - x, 0, x - rect.right);
      const dy = Math.max(rect.top - y, 0, y - rect.bottom);
      const dist = Math.hypot(dx, dy);

      el.style.setProperty("--mouse-x", `${x - rect.left}px`);
      el.style.setProperty("--mouse-y", `${y - rect.top}px`);

      const opacity = dist === 0 ? 1 : 0.5 * Math.max(0, 1 - dist / 160);
      el.style.setProperty("--glow-opacity", opacity.toFixed(3));
    });
  };

  const handleLeave = () => {
    glowRegistry.forEach((el) => {
      el.style.setProperty("--glow-opacity", "0");
    });
  };

  window.addEventListener("pointermove", handleMove, { passive: true });
  window.addEventListener("pointerleave", handleLeave, { passive: true });
}

export function GlowCard({
  to,
  className = "",
  glowStart = "#d4d4d4",
  glowEnd = "#d4d4d4",
  cardAccent,
  children,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    ensurePointerTracker();
    glowRegistry.add(node);
    return () => {
      glowRegistry.delete(node);
    };
  }, []);

  const style = {
    "--glow-start": glowStart,
    "--glow-end": glowEnd,
  };
  if (cardAccent) {
    style["--card-accent"] = cardAccent;
  }

  return (
    <Link ref={ref} to={to} className={`glow-card ${className}`} style={style}>
      <div className="glow-wrapper">
        <div className="glow" />
      </div>
      <div className="overlay" />
      <div className="sheen" />
      <div className="glow-card-content">{children}</div>
    </Link>
  );
}
