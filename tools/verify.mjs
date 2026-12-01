// GIF 디코더로 인코더 결과를 왕복 검증한다: 디코딩한 각 프레임을 원본 raw 프레임과 비교(평균 오차).
// 사용: node verify.mjs <gif> <프레임폴더> <이름> <덤프할프레임번호> <덤프경로.rgb>
import fs from "node:fs";
import path from "node:path";
const [gifPath, dir, name, dumpIdx, dumpPath] = process.argv.slice(2);
const g = fs.readFileSync(gifPath);
let p = 0;
const u8 = () => g[p++], u16 = () => { const v = g[p] | (g[p + 1] << 8); p += 2; return v; };
if (g.toString("latin1", 0, 6) !== "GIF89a") throw new Error("헤더 아님");
p = 6;
const W = u16(), H = u16(), packed = u8(); u8(); u8();
const gsize = 2 << (packed & 7);
const pal = []; for (let i = 0; i < gsize; i++) pal.push([u8(), u8(), u8()]);
const canvas = new Uint8Array(W * H * 3);
let transp = -1, fi = 0, maxErr = 0, sumErr = 0;
const originals = fs.readdirSync(dir).filter(f => f.startsWith(name + "_") && f.endsWith(".rgb")).sort();
function lzwDecode(data, minCode, n) {
  const out = new Uint8Array(n); let o = 0;
  const clear = 1 << minCode, eoi = clear + 1;
  let size = minCode + 1, dict = [], prev = -1, bit = 0;
  const reset = () => { dict = []; for (let i = 0; i < clear; i++) dict[i] = [i]; dict[clear] = []; dict[eoi] = []; size = minCode + 1; prev = -1; };
  reset();
  while (true) {
    let code = 0;
    for (let i = 0; i < size; i++) { code |= ((data[(bit >> 3)] >> (bit & 7)) & 1) << i; bit++; }
    if (code === clear) { reset(); continue; }
    if (code === eoi) break;
    let entry;
    if (code < dict.length) entry = dict[code];
    else if (code === dict.length && prev >= 0) entry = dict[prev].concat(dict[prev][0]);
    else throw new Error("잘못된 코드 " + code);
    for (const v of entry) out[o++] = v;
    if (prev >= 0 && dict.length < 4096) dict.push(dict[prev].concat(entry[0]));
    if (dict.length === (1 << size) && size < 12) size++;
    prev = code;
  }
  if (o !== n) throw new Error(`픽셀 수 불일치 ${o} != ${n}`);
  return out;
}
while (p < g.length) {
  const b = u8();
  if (b === 0x3b) break;
  if (b === 0x21) {
    const label = u8();
    if (label === 0xf9) { u8(); const pk = u8(); u16(); const t = u8(); u8(); transp = (pk & 1) ? t : -1; }
    else { let s; while ((s = u8())) p += s; }
    continue;
  }
  if (b !== 0x2c) throw new Error("알 수 없는 블록 " + b);
  u16(); u16(); const fw = u16(), fh = u16(); u8();
  const minCode = u8(); const chunks = []; let s;
  while ((s = u8())) { chunks.push(g.subarray(p, p + s)); p += s; }
  const idx = lzwDecode(Buffer.concat(chunks), minCode, fw * fh);
  for (let i = 0; i < idx.length; i++) if (idx[i] !== transp) { const c = pal[idx[i]]; canvas.set(c, i * 3); }
  const orig = fs.readFileSync(path.join(dir, originals[fi]));
  let e = 0; for (let i = 0; i < canvas.length; i++) e += Math.abs(canvas[i] - orig[i]);
  e /= canvas.length; sumErr += e; maxErr = Math.max(maxErr, e);
  if (fi === +dumpIdx) fs.writeFileSync(dumpPath, canvas);
  fi++;
}
console.log(`${path.basename(gifPath)}: ${W}x${H}, ${fi}/${originals.length} 프레임 디코딩, 채널당 평균 오차 ${(sumErr / fi).toFixed(2)} (최대 ${maxErr.toFixed(2)}) / 255`);
