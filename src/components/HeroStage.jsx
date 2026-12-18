import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  HEART_EMOJI_URL,
  HERO_CARD_PAIRS,
  HERO_CARD_SLOTS,
} from "../data/lumaData";
import { ArrowRightIcon, LumaWordmark } from "./LumaIcons";

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function mapRange(value, inMin, inMax, outMin, outMax) {
  const t = Math.max(0, Math.min(1, (value - inMin) / (inMax - inMin)));
  return outMin + t * (outMax - outMin);
}

const THEME_CONFIG = {
  1: {
    name: "warp",
    bg: "#141516",
    cardTint: "rgba(31, 31, 31, 0.85)",
  },
  2: {
    name: "noise",
    bg: "#1f081c",
    cardTint: "rgba(236, 129, 3, 0.34)",
  },
  0: {
    name: "hearts",
    bg: "#1f0912",
    cardTint: "rgba(231, 100, 146, 0.32)",
  },
};

function RevealSceneCanvas({ themeId, active }) {
  const canvasRef = useRef(null);
  const heartImgRef = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.src = HEART_EMOJI_URL;
    img.onload = () => {
      heartImgRef.current = img;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let w = 0;
    let h = 0;

    const stars = Array.from({ length: 130 }, (_, idx) => ({
      angle: (idx / 130) * Math.PI * 2 + Math.random() * 0.1,
      dist: 0.08 + Math.random() * 0.92,
      speed: 0.004 + Math.random() * 0.008,
      width: 0.8 + Math.random() * 1.4,
    }));

    const hearts = Array.from({ length: 25 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 26 + Math.random() * 24,
      vx: (Math.random() - 0.5) * 0.0005,
      vy: -0.0006 - Math.random() * 0.0008,
      rot: (Math.random() - 0.5) * 0.5,
      vRot: (Math.random() - 0.5) * 0.008,
      alpha: 0.45 + Math.random() * 0.45,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let time = 0;
    const render = () => {
      time += 0.016;
      if (active && w > 0 && h > 0) {
        if (themeId === 1) {
          ctx.fillStyle = "#141516";
          ctx.fillRect(0, 0, w, h);

          const cx = w * 0.5;
          const cy = h * 0.48;
          const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.6);
          glow.addColorStop(0, "rgba(88, 164, 90, 0.22)");
          glow.addColorStop(0.55, "rgba(88, 164, 90, 0.06)");
          glow.addColorStop(1, "rgba(20, 21, 22, 0)");
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, w, h);

          const maxR = Math.hypot(w, h) * 0.58;
          for (const s of stars) {
            s.dist += s.speed * (0.4 + s.dist * 2.2);
            if (s.dist > 1) s.dist = 0.04;
            const r1 = s.dist * maxR;
            const r2 = Math.min(maxR, r1 * 1.12);
            ctx.strokeStyle = `rgba(130, 218, 136, ${Math.min(0.85, s.dist * 0.9)})`;
            ctx.lineWidth = s.width;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(s.angle) * r1, cy + Math.sin(s.angle) * r1);
            ctx.lineTo(cx + Math.cos(s.angle) * r2, cy + Math.sin(s.angle) * r2);
            ctx.stroke();
          }
        } else if (themeId === 2) {
          ctx.fillStyle = "#160714";
          ctx.fillRect(0, 0, w, h);
          const blobs = [
            {
              x: w * (0.3 + Math.sin(time * 0.7) * 0.14),
              y: h * (0.36 + Math.cos(time * 0.6) * 0.12),
              r: Math.max(w, h) * 0.52,
              color: "rgba(255, 6, 166, 0.42)",
            },
            {
              x: w * (0.7 + Math.cos(time * 0.55) * 0.14),
              y: h * (0.58 + Math.sin(time * 0.8) * 0.12),
              r: Math.max(w, h) * 0.48,
              color: "rgba(245, 74, 0, 0.38)",
            },
            {
              x: w * (0.5 + Math.sin(time * 0.45) * 0.18),
              y: h * (0.28 + Math.sin(time * 0.65) * 0.14),
              r: Math.max(w, h) * 0.46,
              color: "rgba(225, 6, 242, 0.34)",
            },
          ];
          for (const b of blobs) {
            const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
            grad.addColorStop(0, b.color);
            grad.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, h);
          }
        } else {
          const bgGrad = ctx.createRadialGradient(
            w * 0.5,
            h * 0.45,
            40,
            w * 0.5,
            h * 0.5,
            Math.max(w, h) * 0.72
          );
          bgGrad.addColorStop(0, "#3b0b18");
          bgGrad.addColorStop(0.55, "#1f0810");
          bgGrad.addColorStop(1, "#151515");
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, w, h);

          for (const item of hearts) {
            item.x += item.vx;
            item.y += item.vy;
            item.rot += item.vRot;
            if (item.y < -0.1) item.y = 1.1;
            if (item.x < -0.05) item.x = 1.05;
            if (item.x > 1.05) item.x = -0.05;

            ctx.save();
            ctx.translate(item.x * w, item.y * h);
            ctx.rotate(item.rot);
            ctx.globalAlpha = item.alpha;
            if (heartImgRef.current) {
              ctx.drawImage(
                heartImgRef.current,
                -item.size / 2,
                -item.size / 2,
                item.size,
                item.size
              );
            } else {
              ctx.fillStyle = "#ff6783";
              ctx.font = `${item.size}px sans-serif`;
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText("♥", 0, 0);
            }
            ctx.restore();
          }
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [themeId, active]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100%", height: "100%", display: "block" }}
      aria-hidden="true"
    />
  );
}

function HeroCenterCopy({ inverted = false, onHoverLink, onLeaveLink }) {
  return (
    <div
      className={`landing-mask-block ${inverted ? "inverted warp" : ""}`}
      aria-hidden={inverted ? "true" : undefined}
    >
      <h1 className="landing-title">
        <span className="wordmark" aria-hidden="true">
          <LumaWordmark />
        </span>
        <div className="landing-mask">
          <div className="landing-title-rise">
            {inverted ? "Stellar" : "Delightful"}
          </div>
        </div>
        <div className="landing-mask">
          <div className="landing-title-rise">events</div>
        </div>
        <div className="landing-mask">
          <div className="landing-title-rise">
            <span className="gradient-text">start here</span>
          </div>
        </div>
      </h1>

      <p className="landing-paragraph text-pretty">
        From{" "}
        <Link
          to="/jlnifjub"
          className="landing-example-link"
          style={{ "--landing-link-highlight": "#52cc71" }}
          tabIndex={inverted ? -1 : undefined}
          onMouseEnter={(e) => onHoverLink && onHoverLink(e, 1)}
          onMouseLeave={() => onLeaveLink && onLeaveLink()}
        >
          run clubs
        </Link>{" "}
        to{" "}
        <Link
          to="/5.5"
          className="landing-example-link"
          style={{ "--landing-link-highlight": "#f55790" }}
          tabIndex={inverted ? -1 : undefined}
          onMouseEnter={(e) => onHoverLink && onHoverLink(e, 2)}
          onMouseLeave={() => onLeaveLink && onLeaveLink()}
        >
          launch parties
        </Link>{" "}
        and{" "}
        <Link
          to="/july4-brooklyn"
          className="landing-example-link"
          style={{ "--landing-link-highlight": "#4493ff" }}
          tabIndex={inverted ? -1 : undefined}
          onMouseEnter={(e) => onHoverLink && onHoverLink(e, 0)}
          onMouseLeave={() => onLeaveLink && onLeaveLink()}
        >
          firework shows
        </Link>
        , Luma makes every event feel effortless.
      </p>

      <div
        className="landing-actions"
        aria-hidden={inverted ? "true" : undefined}
        style={
          inverted
            ? { visibility: "hidden", pointerEvents: "none" }
            : undefined
        }
      >
        <Link
          to="/create"
          className="create-button"
          tabIndex={inverted ? -1 : undefined}
        >
          Create Your First Event
        </Link>
        <Link
          to="/discover"
          className="lux-button medium secondary link icon-right"
          tabIndex={inverted ? -1 : undefined}
        >
          <span>Discover Events</span>
          <ArrowRightIcon />
        </Link>
      </div>
    </div>
  );
}

export function HeroStage() {
  const heroRef = useRef(null);
  const landingRef = useRef(null);
  const cardRefs = useRef([]);

  const cards = useMemo(() => shuffleArray(HERO_CARD_PAIRS).slice(0, 16), []);
  const [hoveredTheme, setHoveredTheme] = useState(null);
  const [isUltrawide, setIsUltrawide] = useState(false);

  const pointerTarget = useRef({ nx: 0, ny: 0 });
  const pointerCurrent = useRef({ nx: 0, ny: 0 });

  useEffect(() => {
    const checkWidth = () => {
      setIsUltrawide(window.innerWidth >= 1600);
    };
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  const visibleSlots = useMemo(() => {
    return HERO_CARD_SLOTS.filter((slot) => (isUltrawide ? true : !slot.ultrawideOnly));
  }, [isUltrawide]);

  // Continuous 3D floating + collision-free safe-zone positioning
  useEffect(() => {
    let rafId = 0;
    const seeds = HERO_CARD_SLOTS.map((_, idx) => ({
      phaseX: idx * 1.37,
      phaseY: idx * 2.11,
      phaseR: idx * 0.89,
      speed: 0.36 + (idx % 5) * 0.06,
      baseTiltX: ((idx % 3) - 1) * 3.5,
      baseTiltY: (((idx + 1) % 3) - 1) * 4.5,
      baseRotZ: ((idx % 4) - 1.5) * 2.2,
    }));

    const onMove = (e) => {
      const w = window.innerWidth || 1440;
      const h = window.innerHeight || 900;
      pointerTarget.current.nx = (e.clientX / w - 0.5) * 2;
      pointerTarget.current.ny = (e.clientY / h - 0.5) * 2;
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    const start = performance.now();
    const tick = (now) => {
      const t = (now - start) * 0.001;
      const heroEl = heroRef.current;
      const w = heroEl ? heroEl.clientWidth : window.innerWidth || 1440;
      const h = heroEl ? heroEl.clientHeight : window.innerHeight || 900;
      const isSmall = w <= 820;

      pointerCurrent.current.nx +=
        (pointerTarget.current.nx - pointerCurrent.current.nx) * 0.1;
      pointerCurrent.current.ny +=
        (pointerTarget.current.ny - pointerCurrent.current.ny) * 0.1;

      const uWidth =
        mapRange(w, 650, 1440, 0.78, 1.0) *
        (w > 1440 ? mapRange(w, 1440, 2560, 1.0, 1.28) : 1.0);
      const uHeight = Math.max(0.68, Math.min(1.08, h / 900));
      const u = Math.min(uWidth, uHeight * 1.06);

      const halfW = w * 0.5;
      const halfH = h * 0.5;

      // Measure central hero safe-zone relative to hero center
      let safeHalfW = Math.min(265, w * 0.32);
      let safeTop = -290 * uHeight;
      let safeBottom = 250 * uHeight;
      if (landingRef.current && heroEl) {
        const lRect = landingRef.current.getBoundingClientRect();
        const hRect = heroEl.getBoundingClientRect();
        const centerY = hRect.top + halfH;
        safeTop = lRect.top - centerY - 14;
        safeBottom = lRect.bottom - centerY - 22;
        safeHalfW = Math.min(275, Math.max(210, w * 0.2));
      }

      const nodes = [];
      visibleSlots.forEach((slot, i) => {
        if (isSmall && slot.omitSmall) {
          nodes.push(null);
          return;
        }
        const fx = isSmall && slot.smallFx !== undefined ? slot.smallFx : slot.fx;
        const rawSize =
          isSmall && slot.smallSizePx !== undefined ? slot.smallSizePx : slot.sizePx;
        const perspScale = 15 / (15 - slot.z);
        const size = Math.round(rawSize * u * (0.94 + perspScale * 0.06));

        const s = seeds[i % seeds.length];
        const driftX = Math.sin(t * s.speed + s.phaseX) * 9;
        const driftY = Math.cos(t * s.speed * 0.85 + s.phaseY) * 9;
        const parallaxFactor = 10 + slot.z * 7;
        const px = -pointerCurrent.current.nx * parallaxFactor;
        const py = -pointerCurrent.current.ny * parallaxFactor;

        let x = fx * halfW + driftX + px;
        let y = -slot.fy * halfH + driftY + py;

        // Gentle viewport edge padding only for interior horizontal cards
        const pad = slot.pad || 0;
        if (slot.clamp === "x" && Math.abs(fx) < 0.9) {
          const limit = halfW - size * 0.5 - pad;
          if (x > limit) x = limit;
          if (x < -limit) x = -limit;
        }

        nodes.push({ x, y, size, slot, s });
      });

      // Resolve any overlap with central hero text & pairwise overlaps cleanly
      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          if (!a) continue;

          // Keep outside central hero text safe box
          const halfA = a.size * 0.5 + 14;
          const overlapX = safeHalfW + halfA - Math.abs(a.x);
          const safeCenterY = (safeTop + safeBottom) * 0.5;
          const safeHalfH = (safeBottom - safeTop) * 0.5;
          const overlapY = safeHalfH + halfA - Math.abs(a.y - safeCenterY);

          if (overlapX > 0 && overlapY > 0) {
            if (overlapY < overlapX && Math.abs(a.slot.fy) > 0.72) {
              a.y += a.y < safeCenterY ? -overlapY : overlapY;
            } else {
              a.x += a.x >= 0 ? overlapX : -overlapX;
            }
          }

          // Pairwise separation between neighboring cards
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            if (!b) continue;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.01;
            const minDist = (a.size + b.size) * 0.56;
            if (dist < minDist) {
              const push = (minDist - dist) * 0.5;
              const nx = dx / dist;
              const ny = dy / dist;
              a.x -= nx * push;
              a.y -= ny * push;
              b.x += nx * push;
              b.y += ny * push;
            }
          }
        }
      }

      nodes.forEach((n, i) => {
        const el = cardRefs.current[i];
        if (!el) return;
        if (!n) {
          el.style.display = "none";
          return;
        }
        el.style.display = "block";
        const { x, y, size, slot, s } = n;

        const rx =
          s.baseTiltX + Math.sin(t * 0.6 + s.phaseR) * 3.5 - pointerCurrent.current.ny * 4.5;
        const ry =
          s.baseTiltY + Math.cos(t * 0.55 + s.phaseR) * 3.5 + pointerCurrent.current.nx * 4.5;
        const rz = s.baseRotZ + Math.sin(t * 0.4 + s.phaseX) * 2;

        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.marginLeft = `${-size / 2}px`;
        el.style.marginTop = `${-size / 2}px`;
        el.style.zIndex = String(Math.round(10 + slot.z * 3));
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${(
          slot.z * 18
        ).toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(
          2
        )}deg) rotateZ(${rz.toFixed(2)}deg)`;
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, [visibleSlots]);

  const handleHoverLink = (e, themeId) => {
    setHoveredTheme(themeId);
    const linkRect = e.currentTarget.getBoundingClientRect();
    const linkCx = linkRect.left + linkRect.width * 0.5;
    const linkCy = linkRect.top + linkRect.height * 0.5;

    if (landingRef.current) {
      const lRect = landingRef.current.getBoundingClientRect();
      const posX = lRect.left + lRect.width * 0.5 - linkCx;
      const posY = lRect.bottom - linkCy;
      landingRef.current.style.setProperty("--mask-position-x", `${posX}px`);
      landingRef.current.style.setProperty("--mask-position-y", `${posY}px`);
      landingRef.current.style.setProperty("--mask-size", "1600px");
    }

    if (heroRef.current) {
      const hRect = heroRef.current.getBoundingClientRect();
      heroRef.current.style.setProperty("--reveal-x", `${linkCx - hRect.left}px`);
      heroRef.current.style.setProperty("--reveal-y", `${linkCy - hRect.top}px`);
      heroRef.current.style.setProperty("--reveal-radius", "1600px");
    }
  };

  const handleLeaveLink = () => {
    setHoveredTheme(null);
    if (landingRef.current) {
      landingRef.current.style.setProperty("--mask-size", "0px");
    }
    if (heroRef.current) {
      heroRef.current.style.setProperty("--reveal-radius", "0px");
    }
  };

  const activeThemeCfg = hoveredTheme !== null ? THEME_CONFIG[hoveredTheme] : null;

  return (
    <section
      ref={heroRef}
      className={`landing-hero ${hoveredTheme !== null ? "theme-active" : ""}`}
    >
      {/* Circular Reveal Background Scene */}
      <div className="landing-reveal-bg" aria-hidden="true">
        <RevealSceneCanvas
          themeId={hoveredTheme !== null ? hoveredTheme : 1}
          active={hoveredTheme !== null}
        />
      </div>

      {/* Desktop 3D Beveled Cards Stage */}
      <div className="landing-canvas">
        <div className="landing-cards-stage">
          {visibleSlots.map((slot, idx) => {
            const pair = cards[idx % cards.length];
            return (
              <div
                key={idx}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="hero-bevel-card"
                style={
                  activeThemeCfg
                    ? {
                        background: activeThemeCfg.cardTint,
                        borderColor: "rgba(255,255,255,0.22)",
                      }
                    : undefined
                }
              >
                <div className="hero-bevel-card-inner">
                  <img
                    src={pair.cover}
                    alt=""
                    loading="eager"
                    className="hero-bevel-card-img cover"
                  />
                  <img
                    src={pair.reveal}
                    alt=""
                    loading="eager"
                    className="hero-bevel-card-img reveal"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Fade to #151515 */}
      <div className="landing-hero-fade-bottom" aria-hidden="true" />

      {/* Hero Copy + Spotlight Mask Overlay */}
      <div
        ref={landingRef}
        className="landing"
        style={{
          transition: "--mask-size 0.52s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <HeroCenterCopy
          inverted={false}
          onHoverLink={handleHoverLink}
          onLeaveLink={handleLeaveLink}
        />
        <HeroCenterCopy inverted={true} />

        {/* Mobile Collage (<= 450px) */}
        <div className="mobile-card-collage" aria-hidden="true">
          {cards.slice(0, 6).map((pair) => (
            <div key={pair.id} className="mobile-card">
              <img src={pair.cover} alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
