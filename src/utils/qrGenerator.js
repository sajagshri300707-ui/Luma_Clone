// Zero-dependency ISO/IEC 18004 Byte-mode QR code generator (Versions 1-7, ECC Level M)

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function polyMul(p, q) {
  const res = new Uint8Array(p.length + q.length - 1);
  for (let i = 0; i < p.length; i++) {
    for (let j = 0; j < q.length; j++) {
      res[i + j] ^= gfMul(p[i], q[j]);
    }
  }
  return res;
}

function rsGeneratorPoly(ecCount) {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < ecCount; i++) {
    poly = polyMul(poly, new Uint8Array([1, GF_EXP[i]]));
  }
  return poly;
}

function rsComputeEc(data, ecCount) {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(data.length + ecCount);
  res.set(data, 0);
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

// Level M version parameters: [version, totalDataBytes, ecPerBlock, blocks]
const VERSION_SPEC_M = [
  { v: 1, data: 16, ec: 10, blocks: 1, align: [] },
  { v: 2, data: 28, ec: 16, blocks: 1, align: [6, 18] },
  { v: 3, data: 44, ec: 26, blocks: 1, align: [6, 22] },
  { v: 4, data: 64, ec: 18, blocks: 2, align: [6, 26] },
  { v: 5, data: 86, ec: 24, blocks: 2, align: [6, 30] },
  { v: 6, data: 108, ec: 16, blocks: 4, align: [6, 34] },
  { v: 7, data: 124, ec: 18, blocks: 4, align: [6, 22, 38] },
];

// Format info strings for Level M (00) across masks 0..7 (precomputed 15-bit BCH ^ 0x5412)
const FORMAT_BITS_M = [
  0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0,
];

function encodeBytePayload(text) {
  const bytes = new TextEncoder().encode(text);
  const spec =
    VERSION_SPEC_M.find((s) => bytes.length + 2 <= s.data) ||
    VERSION_SPEC_M[VERSION_SPEC_M.length - 1];
  const clipped = bytes.slice(0, spec.data - 2);

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };

  pushBits(0b0100, 4); // Byte mode
  pushBits(clipped.length, 8);
  for (const b of clipped) pushBits(b, 8);

  const maxBits = spec.data * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
    dataBytes.push(val);
  }
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (dataBytes.length < spec.data) {
    dataBytes.push(padBytes[padIdx % 2]);
    padIdx++;
  }

  // Split into blocks and compute ECC
  const blockSize = Math.floor(spec.data / spec.blocks);
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let b = 0; b < spec.blocks; b++) {
    const chunk = new Uint8Array(dataBytes.slice(offset, offset + blockSize));
    offset += blockSize;
    dataBlocks.push(chunk);
    ecBlocks.push(rsComputeEc(chunk, spec.ec));
  }

  const finalBytes = [];
  for (let i = 0; i < blockSize; i++) {
    for (let b = 0; b < spec.blocks; b++) finalBytes.push(dataBlocks[b][i]);
  }
  for (let i = 0; i < spec.ec; i++) {
    for (let b = 0; b < spec.blocks; b++) finalBytes.push(ecBlocks[b][i]);
  }

  return { spec, codewords: finalBytes };
}

function buildMatrix(spec) {
  const size = spec.v * 4 + 17;
  const grid = Array.from({ length: size }, () => Array(size).fill(null));
  const reserved = Array.from({ length: size }, () => Array(size).fill(false));

  const setModule = (r, c, val, isFunc = true) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    grid[r][c] = val;
    if (isFunc) reserved[r][c] = true;
  };

  // Finder patterns
  const placeFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const inOuter = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        const inSep = dr === -1 || dr === 7 || dc === -1 || dc === 7;
        setModule(r, c, !inSep && (inOuter || inInner), true);
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing strips
  for (let i = 8; i < size - 8; i++) {
    setModule(6, i, i % 2 === 0, true);
    setModule(i, 6, i % 2 === 0, true);
  }

  // Dark module
  setModule(size - 8, 8, true, true);

  // Alignment patterns (skip only the 3 finder pattern corners)
  const centers = spec.align;
  for (const r0 of centers) {
    for (const c0 of centers) {
      const overlapsFinder =
        (r0 < 9 && c0 < 9) ||
        (r0 < 9 && c0 >= size - 8) ||
        (r0 >= size - 8 && c0 < 9);
      if (overlapsFinder) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const on = Math.max(Math.abs(dr), Math.abs(dc)) === 2 || (dr === 0 && dc === 0);
          setModule(r0 + dr, c0 + dc, on, true);
        }
      }
    }
  }

  // Reserve format info cells
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      reserved[8][i] = true;
      reserved[i][8] = true;
    }
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][size - 1 - i] = true;
    reserved[size - 1 - i][8] = true;
  }

  // Version 7 version information blocks if needed
  if (spec.v >= 7) {
    const verBits = 0x07c94; // V7 BCH(18,6)
    for (let i = 0; i < 18; i++) {
      const bit = Boolean((verBits >> i) & 1);
      const a = Math.floor(i / 3);
      const b = (i % 3) + size - 11;
      setModule(a, b, bit, true);
      setModule(b, a, bit, true);
    }
  }

  return { size, grid, reserved };
}

function applyMaskAndFormat(baseGrid, reserved, size, maskId) {
  const mat = baseGrid.map((row) => [...row]);
  const maskFn = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_r, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ][maskId];

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!reserved[r][c] && maskFn(r, c)) {
        mat[r][c] = !mat[r][c];
      }
    }
  }

  const fbits = FORMAT_BITS_M[maskId];
  for (let i = 0; i < 15; i++) {
    const bit = Boolean((fbits >> (14 - i)) & 1);
    if (i < 6) mat[8][i] = bit;
    else if (i < 8) mat[8][i + 1] = bit;
    else mat[8][size - 15 + i] = bit;

    if (i < 8) mat[size - 1 - i][8] = bit;
    else if (i === 8) mat[7][8] = bit;
    else mat[14 - i][8] = bit;
  }

  return mat;
}

export function generateQrMatrix(text) {
  const { spec, codewords } = encodeBytePayload(String(text || "https://luma.com"));
  const { size, grid, reserved } = buildMatrix(spec);

  // Place data bits in standard zig-zag
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  let col = size - 1;
  let upward = true;

  while (col > 0) {
    if (col === 6) col--;
    for (let i = 0; i < size; i++) {
      const r = upward ? size - 1 - i : i;
      for (const dc of [0, -1]) {
        const c = col + dc;
        if (!reserved[r][c]) {
          let bit = false;
          if (bitIdx < totalBits) {
            const byteVal = codewords[bitIdx >> 3];
            bit = Boolean((byteVal >> (7 - (bitIdx & 7))) & 1);
            bitIdx++;
          }
          grid[r][c] = bit;
        }
      }
    }
    col -= 2;
    upward = !upward;
  }

  // Evaluate mask 0..7 penalty briefly (balance dark/light + runs)
  let bestMat = null;
  let bestScore = Infinity;
  for (let m = 0; m < 8; m++) {
    const cand = applyMaskAndFormat(grid, reserved, size, m);
    let dark = 0;
    let penalty = 0;
    for (let r = 0; r < size; r++) {
      let runLen = 1;
      for (let c = 0; c < size; c++) {
        if (cand[r][c]) dark++;
        if (c > 0 && cand[r][c] === cand[r][c - 1]) {
          runLen++;
          if (runLen === 5) penalty += 3;
          else if (runLen > 5) penalty += 1;
        } else {
          runLen = 1;
        }
      }
    }
    const pct = (dark * 100) / (size * size);
    penalty += Math.abs(pct - 50) * 2;
    if (penalty < bestScore) {
      bestScore = penalty;
      bestMat = cand;
    }
  }

  return bestMat;
}
