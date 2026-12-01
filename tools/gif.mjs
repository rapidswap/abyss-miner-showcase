// 직접 작성한 GIF89a 인코더 (외부 패키지 없음).
// 사용: node gif.mjs <프레임폴더> <이름> <폭> <높이> <지연cs> <출력.gif> [건너뛸프레임수]
// 프레임: <이름>_000.rgb ... (raw RGB8). 전역 팔레트 255색(중앙값 분할) + 투명 인덱스 255 로 프레임 차분.
import fs from "node:fs";
import path from "node:path";

const [dir, name, W, H, delay, outPath, skipArg] = process.argv.slice(2);
const w = +W, h = +H, delayCs = +delay, skip = +(skipArg || 0);
const files = fs.readdirSync(dir).filter(f => f.startsWith(name + "_") && f.endsWith(".rgb")).sort().slice(skip);
const frames = files.map(f => fs.readFileSync(path.join(dir, f)));
if (!frames.length) throw new Error("프레임 없음: " + name);

// --- 팔레트: 모든 프레임에서 표본을 뽑아 중앙값 분할
const sample = [];
for (const fr of frames) for (let i = 0; i < w * h; i += 13) sample.push([fr[i * 3], fr[i * 3 + 1], fr[i * 3 + 2]]);
function split(boxes, target) {
  while (boxes.length < target) {
    let bi = -1, best = -1, ch = 0;
    boxes.forEach((b, i) => {
      if (b.length < 2) return;
      for (let c = 0; c < 3; c++) {
        let lo = 255, hi = 0;
        for (const p of b) { if (p[c] < lo) lo = p[c]; if (p[c] > hi) hi = p[c]; }
        const r = (hi - lo) * Math.sqrt(b.length);
        if (r > best) { best = r; bi = i; ch = c; }
      }
    });
    if (bi < 0) break;
    const b = boxes[bi].sort((a, c) => a[ch] - c[ch]);
    const mid = b.length >> 1;
    boxes.splice(bi, 1, b.slice(0, mid), b.slice(mid));
  }
  return boxes.map(b => {
    const s = [0, 0, 0];
    for (const p of b) { s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; }
    return s.map(v => Math.round(v / b.length));
  });
}
const pal = split([sample], 255);
while (pal.length < 256) pal.push([0, 0, 0]);
const TRANSP = 255;

const cache = new Int16Array(1 << 18).fill(-1);
function nearest(r, g, b) {
  const key = ((r >> 2) << 12) | ((g >> 2) << 6) | (b >> 2);
  const c = cache[key];
  if (c >= 0) return c;
  let bi = 0, bd = 1e9;
  for (let i = 0; i < 255; i++) {
    const p = pal[i];
    const d = 2 * (p[0] - r) ** 2 + 4 * (p[1] - g) ** 2 + 3 * (p[2] - b) ** 2;
    if (d < bd) { bd = d; bi = i; }
  }
  cache[key] = bi;
  return bi;
}

// --- LZW (GIF 변형, 최대 12비트)
function lzw(idx, minCode = 8) {
  const clear = 1 << minCode, eoi = clear + 1;
  let size = minCode + 1, next = eoi + 1, dict = new Map();
  const out = [];
  let cur = 0, bits = 0;
  const emit = c => { cur |= c << bits; bits += size; while (bits >= 8) { out.push(cur & 255); cur >>>= 8; bits -= 8; } };
  emit(clear);
  let prefix = idx[0];
  for (let i = 1; i < idx.length; i++) {
    const k = idx[i], key = prefix * 256 + k, v = dict.get(key);
    if (v !== undefined) { prefix = v; continue; }
    emit(prefix);
    if (next < 4096) {
      dict.set(key, next++);
      if (next > (1 << size) && size < 12) size++;
    } else {
      emit(clear);
      dict = new Map(); size = minCode + 1; next = eoi + 1;
    }
    prefix = k;
  }
  emit(prefix);
  emit(eoi);
  if (bits > 0) out.push(cur & 255);
  return out;
}

const bytes = [];
const u16 = v => bytes.push(v & 255, (v >> 8) & 255);
bytes.push(...Buffer.from("GIF89a"));
u16(w); u16(h); bytes.push(0xf7, 0, 0);
for (const p of pal) bytes.push(...p);
bytes.push(0x21, 0xff, 0x0b, ...Buffer.from("NETSCAPE2.0"), 3, 1, 0, 0, 0);   // 무한 반복

let prev = null;
for (const fr of frames) {
  const idx = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) idx[i] = nearest(fr[i * 3], fr[i * 3 + 1], fr[i * 3 + 2]);
  const enc = new Uint8Array(idx);
  if (prev) for (let i = 0; i < w * h; i++) if (idx[i] === prev[i]) enc[i] = TRANSP;
  prev = idx;
  bytes.push(0x21, 0xf9, 4, (1 << 2) | 1); u16(delayCs); bytes.push(TRANSP, 0);
  bytes.push(0x2c); u16(0); u16(0); u16(w); u16(h); bytes.push(0);
  bytes.push(8);
  const data = lzw(enc);
  for (let i = 0; i < data.length; i += 255) {
    const chunk = data.slice(i, i + 255);
    bytes.push(chunk.length, ...chunk);
  }
  bytes.push(0);
}
bytes.push(0x3b);
fs.writeFileSync(outPath, Buffer.from(bytes));
console.log(`${outPath}: ${frames.length} frames, ${(bytes.length / 1024 / 1024).toFixed(2)} MB`);
