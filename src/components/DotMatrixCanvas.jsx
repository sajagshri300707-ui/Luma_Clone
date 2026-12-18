import React, { useEffect, useRef } from "react";

const STOPS = [
  [186, 80, 232], // #ba50e8
  [233, 40, 109], // #e9286d
  [242, 108, 39], // #f26c27
  [234, 173, 36], // #eaad24
];

function mixTowardWhite(rgb, amount = 0.4) {
  return [
    Math.round(rgb[0] + (255 - rgb[0]) * amount),
    Math.round(rgb[1] + (255 - rgb[1]) * amount),
    Math.round(rgb[2] + (255 - rgb[2]) * amount),
  ];
}

function sampleSpectrum(t) {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (STOPS.length - 1);
  const idx = Math.min(STOPS.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  const a = STOPS[idx];
  const b = STOPS[idx + 1];
  const mixed = [
    a[0] + (b[0] - a[0]) * frac,
    a[1] + (b[1] - a[1]) * frac,
    a[2] + (b[2] - a[2]) * frac,
  ];
  return mixTowardWhite(mixed, 0.4);
}

const GLIDER = [
  [0, 1],
  [1, 2],
  [2, 0],
  [2, 1],
  [2, 2],
];

const R_PENTOMINO = [
  [0, 1],
  [0, 2],
  [1, 0],
  [1, 1],
  [2, 1],
];

const BLINKER = [
  [0, 0],
  [0, 1],
  [0, 2],
];

function seedLifePatterns(cols, rows) {
  const grid = new Uint8Array(cols * rows);
  const age = new Uint8Array(cols * rows);

  const stamp = (pattern, cx, cy, rot = 0) => {
    for (const [pr, pc] of pattern) {
      let r = pr;
      let c = pc;
      if (rot === 1) [r, c] = [pc, -pr];
      if (rot === 2) [r, c] = [-pr, -pc];
      if (rot === 3) [r, c] = [-pc, pr];
      const rr = ((cy + r) % rows + rows) % rows;
      const cc = ((cx + c) % cols + cols) % cols;
      const i = rr * cols + cc;
      grid[i] = 1;
      age[i] = 1;
    }
  };

  const count = Math.max(12, Math.floor((cols * rows) / 260));
  for (let k = 0; k < count; k++) {
    const cx = Math.floor(Math.random() * cols);
    const cy = Math.floor(Math.random() * rows);
    const pick = k % 3;
    const pattern = pick === 0 ? GLIDER : pick === 1 ? R_PENTOMINO : BLINKER;
    stamp(pattern, cx, cy, k % 4);
  }

  return { grid, age };
}

function stepLifeGrid(grid, age, cols, rows) {
  const next = new Uint8Array(cols * rows);
  const nextAge = new Uint8Array(cols * rows);

  for (let r = 0; r < rows; r++) {
    const rUp = (r - 1 + rows) % rows;
    const rDn = (r + 1) % rows;
    for (let c = 0; c < cols; c++) {
      const cL = (c - 1 + cols) % cols;
      const cR = (c + 1) % cols;
      const neighbors =
        grid[rUp * cols + cL] +
        grid[rUp * cols + c] +
        grid[rUp * cols + cR] +
        grid[r * cols + cL] +
        grid[r * cols + cR] +
        grid[rDn * cols + cL] +
        grid[rDn * cols + c] +
        grid[rDn * cols + cR];

      const idx = r * cols + c;
      const alive = grid[idx] === 1;
      if ((alive && (neighbors === 2 || neighbors === 3)) || (!alive && neighbors === 3)) {
        next[idx] = 1;
        nextAge[idx] = alive ? Math.min(255, age[idx] + 1) : 1;
      }
    }
  }

  // Keep energy gently alive if population drops too low
  let sum = 0;
  for (let i = 0; i < next.length; i++) sum += next[i];
  if (sum < Math.max(24, (cols * rows) * 0.012)) {
    const seeded = seedLifePatterns(cols, rows);
    for (let i = 0; i < next.length; i++) {
      if (seeded.grid[i]) {
        next[i] = 1;
        nextAge[i] = 1;
      }
    }
  }

  return { grid: next, age: nextAge };
}

export function DotMatrixCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const STEP_PX = 8;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let colColors = [];
    let state = { grid: new Uint8Array(0), age: new Uint8Array(0) };

    const initGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.max(10, Math.ceil(width / STEP_PX));
      rows = Math.max(10, Math.ceil(height / STEP_PX));
      colColors = Array.from({ length: cols }, (_, c) =>
        sampleSpectrum(cols > 1 ? c / (cols - 1) : 0.5)
      );
      state = seedLifePatterns(cols, rows);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let r = 0; r < rows; r++) {
        const y = r * STEP_PX + STEP_PX * 0.5;
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const alive = state.grid[idx] === 1;
          const cellAge = state.age[idx];
          const [cr, cg, cb] = colColors[c];

          let radius = 1.1;
          let alpha = 0.08;
          if (alive) {
            if (cellAge < 3) {
              radius = 1.7;
              alpha = 0.36;
            } else {
              radius = 1.3;
              alpha = 0.24;
            }
          }

          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(c * STEP_PX + STEP_PX * 0.5, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    initGrid();
    draw();

    const interval = window.setInterval(() => {
      state = stepLifeGrid(state.grid, state.age, cols, rows);
      draw();
    }, 160);

    const handleResize = () => {
      initGrid();
      draw();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="dot-matrix-canvas" aria-hidden="true" />;
}
