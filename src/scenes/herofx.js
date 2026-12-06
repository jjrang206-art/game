// 시험용: battle1/attack.html 의 타격 연출을 옆모습 전투 장면에 옮긴 것.
// battle1 화면(1280x720)은 이 게임 좌표(320x180)의 정확히 4배라서, 화면 효과는 1/4,
// 인물 기준 거리·효과는 우리 검사 크기 비율 K 를 곱한다. 오른쪽에 선 공격자만 다룬다.
import { W } from '../core/renderer.js';
import { settings, speedMul } from '../core/settings.js';
import { sheets } from '../core/assets.js';

const K = 0.1 * 4 / 0.62 / 4;          // battle1 픽셀 → 이 게임 좌표 (인물 크기 비율)
const T_DASH = 0.55, T_HIT = 0.70, STOP = 0.24, T_BACK = 1.9, T_END = 2.45;
const PAPER = '#f3eee3', ACC = '#ff5a2c', INK = '#15110d';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const k = (t, a, b) => clamp((t - a) / (b - a));
const out = (x) => 1 - Math.pow(1 - x, 3);
const inn = (x) => x * x * x;
const lerp = (a, b, x) => a + (b - a) * x;

for (const [w, f] of [['800', 'bold'], ['600', 'semi']]) {
  new FontFace('A2', `url(font/${f}.ttf)`, { weight: w }).load().then((x) => document.fonts.add(x)).catch(console.error);
}

// 효과음 (출처: snd/CREDITS.md)
const SND = { ready: .5, swing: .5, slash: .45, hit: .9, crit: .9, clang: .3, die: .55, fall: .6 };
let ac = null, master = null;
const buf = {};
function initSound() {
  if (ac) { ac.resume(); return; }
  ac = new AudioContext();
  master = ac.createGain();
  master.connect(ac.createDynamicsCompressor()).connect(ac.destination);
  for (const n of Object.keys(SND)) {
    fetch(`snd/${n}.ogg`).then((r) => r.arrayBuffer()).then((b) => ac.decodeAudioData(b)).then((d) => { buf[n] = d; }).catch(console.error);
  }
}
initSound();
for (const ev of ['pointerdown', 'keydown']) window.addEventListener(ev, initSound);
function play(n, t) {
  (window.__cues ||= []).push([n, +t.toFixed(2)]);
  if (!buf[n] || ac.state !== 'running') return;
  master.gain.value = .38 * (settings.masterVol / 80) * (settings.sfxVol / 80);
  const src = ac.createBufferSource(), v = ac.createGain();
  src.buffer = buf[n]; v.gain.value = SND[n];
  src.connect(v).connect(master); src.start();
}
function cue(a, key, at, ...n) { if (a.t >= at && !a.done[key]) { a.done[key] = 1; n.forEach((x) => play(x, a.t)); } }

function pose(a, S, T, ground) {
  const t = a.t, dh = t - T_HIT;
  const wind = out(k(t, 0, T_DASH)) * (1 - k(t, T_DASH, T_DASH + .02));
  const dash = inn(k(t, T_DASH, T_HIT));
  const ret = out(k(t, T_BACK, T_BACK + .4));
  const struck = t >= T_HIT - .06 && t < T_BACK + .1;
  const raised = t >= .1 && t < T_HIT - .06;
  const knock = dh >= 0 ? out(k(dh, STOP, STOP + .35)) : 0;
  const frozen = dh >= 0 && dh < STOP;
  const dead = a.kill ? k(dh, STOP + .25, STOP + .9) : 0;
  const d = a.d;                                    // 공격자가 오른쪽이면 1, 왼쪽이면 -1 (가로 움직임은 모두 이 값을 곱한다)

  const home = S.baseX, strikeX = T.baseX + d * 225 * K;
  let hx = home + d * 55 * K * wind;
  if (t >= T_DASH) hx = lerp(lerp(home + d * 55 * K, strikeX, dash) - d * (dh > STOP ? out(k(dh, STOP, STOP + .4)) * 35 * K : 0), home, ret);
  const arc = -Math.sin(ret * Math.PI) * 90 * K;

  S.off = hx - S.baseX;
  S.frameName = a.frames[struck ? 'strike' : raised ? 'windup' : 'ready'];
  S.tf = { rot: d * (raised ? .06 * wind - .12 * dash : 0), dy: arc, sx: 1 + .02 * wind, sy: struck ? 1 : 1 - .05 * wind };

  if (a.miss) {                                      // 빗나감: 맞은 쪽이 한 걸음 비켜섰다 돌아온다, 멈춤·밀림·번쩍임 없음
    const side = dh >= 0 ? Math.sin(Math.PI * k(dh, 0, .7)) : 0;
    T.off = -d * 34 * K * side;
    T.tf = { rot: 0, dy: -side * 8 * K, sx: 1, sy: 1 };
    T.frameName = null; T.flash = 0; T.tint = 0; T.alpha = 1;
    Object.assign(a, { wind, dash, ret, knock: 0, frozen: false, dead: 0, dh, hx, arc, ground });
    return;
  }
  T.off = -d * knock * (a.kill ? 150 : 95) * K * (a.kill ? 1 : 1 - ret) + (frozen ? Math.sin(t * 160) * 9 * K : 0);
  const punch = dh >= 0 ? 1 - k(dh, STOP * .3, STOP + .3) : 0;                     // 맞는 순간 움찔(눌림), 돌지 않는다
  T.tf = { rot: 0, dy: a.kill ? dead * 60 * K : 0, sx: 1 + .05 * punch, sy: 1 - .07 * punch };
  const hurt = dh >= 0 && (t < T_BACK + .25 || a.kill);
  T.frameName = hurt ? a.hurtFrame : null;
  T.flash = dh >= 0 && dh < .06 ? 1 : 0;
  T.tint = dh >= .06 && dh < STOP + .15 ? .6 : 0;
  T.alpha = 1 - dead;

  Object.assign(a, { wind, dash, ret, knock, frozen, dead, dh, hx, arc, ground });
}

export function* heroStrike(scene, S, T, st) {
  const miss = !st.hit;
  const target = miss ? T.hp : st.who === 'att' ? st.defHp : st.attHp;
  const hurt = scene.animList(T.set, 'hurt');
  // 새 그림이 있는 쪽만 새 자세, 없으면(옛 도트) 원래 그림 그대로 두고 효과만 입힌다
  const frames = S.set === 'hero' ? { ready: 'hero_ready', windup: 'hero_windup', strike: 'hero_strike' }
    : S.set === 'bandit' ? { ready: 'bandit_ready', windup: 'bandit_windup', strike: 'bandit_strike' }
    : S.set === 'garret' ? { ready: 'garret_ready', windup: 'garret_windup', strike: 'garret_strike' }
    : S.set === 'chief' ? { ready: 'chief_ready', windup: 'chief_windup', strike: 'chief_strike' }
    : S.set === 'spearman' ? { ready: 'spearman_ready', windup: 'spearman_windup', strike: 'spearman_strike' } : { ready: null, windup: null, strike: null };
  const a = { t: 0, d: S.right ? 1 : -1, miss, crit: !!st.crit && !miss, kill: !miss && target <= 0, dmg: st.dmg, done: {}, S, T, frames,
    hurtFrame: { hero: 'hero_hurt', bandit: 'bandit_hurt', garret: 'garret_hurt', spearman: 'spearman_hurt', chief: 'chief_hurt', bowman: 'bowman_hurt', isol: 'isol_hurt' }[T.set] || (hurt ? hurt[0][0] : null) };
  scene.hfx = a;
  let hit = false;
  while (a.t < T_END) {
    a.t += (scene.speed() / speedMul()) / 60;   // 게임 속도 설정과 상관없이 battle1 시간 그대로, 빨리 감기는 유지
    pose(a, S, T, scene.ground);
    if (!hit && a.t >= T_HIT) { hit = true; T.hp = target; if (a.miss) scene.nums.push({ text: 'MISS', x: T.baseX, y: scene.ground - 60, t: 0, color: '#c8e0ff' }); }
    if (hit && !a.frozen && T.shownHp > target) T.shownHp = Math.max(target, T.shownHp - .45);
    cue(a, 'ready', .1, 'ready');
    cue(a, 'swing', T_DASH - .03, 'swing');
    if (a.miss) cue(a, 'whiff', T_HIT, 'swing');
    else cue(a, 'hit', T_HIT, ...(a.crit ? ['crit', 'clang', 'slash'] : ['hit', 'slash']));
    if (a.kill) { cue(a, 'die', T_HIT + .12, 'die'); cue(a, 'fall', T_HIT + STOP + .55, 'fall'); }
    yield;
  }
  S.off = 0; S.frameName = null; S.tf = null;
  T.tf = null; T.frameName = null; T.flash = 0; T.tint = 0;
  T.shownHp = target;
  T.off = 0; T.alpha = a.kill ? 0 : 1;
  scene.hfx = null;
}

// 배경·인물에만 걸리는 확대·밀기·흔들림 (아래 정보창은 움직이지 않는다)
export function camera(ctx, a) {
  const zoom = 1 + .09 * a.wind + .13 * (a.dh >= 0 ? 1 - k(a.t, T_BACK, T_BACK + .5) : a.dash);
  const amp = a.dh >= 0 ? (a.crit ? 40 : 24) / 4 * (1 - k(a.dh, 0, .6)) : 0;
  ctx.translate(160 + amp * Math.sin(a.t * 97), 100 + amp * .6 * Math.cos(a.t * 131));
  ctx.scale(zoom, zoom);
  ctx.translate(-160 + a.d * 70 / 4 * (a.dash - a.ret), -100);
}

// 인물 뒤: 어둡게, 그림자, 돌진 잔상
export function behind(ctx, scene, a) {
  const dark = .55 * Math.max(a.wind, a.dash * (1 - k(a.t, T_BACK, T_BACK + .4)));
  ctx.fillStyle = `rgba(6,8,24,${dark})`;
  ctx.fillRect(-60, -60, 440, 300);
  const { S } = a;
  if (a.t > T_DASH && a.t < T_HIT - .06) {
    const keep = { off: S.off, frameName: S.frameName, tf: S.tf, alpha: S.alpha };
    for (let i = 3; i > 0; i--) {
      Object.assign(S, { off: a.hx - S.baseX + a.d * i * 70 * K, frameName: a.frames.windup, tf: { rot: 0, dy: a.arc, sx: 1, sy: 1 }, alpha: .28 - i * .06 });
      scene.drawUnit(ctx, S);
    }
    Object.assign(S, keep);
  }
}

// battle1 의 도적 주변 좌표(타격점 350,385)를 지금 맞는 쪽 위치로 옮긴다
function atTarget(ctx, a, m) {
  ctx.translate(a.T.baseX, a.ground - 28);
  ctx.scale(m * a.d, m);                 // 왼쪽 공격자면 좌우를 뒤집는다
  ctx.translate(-350, -385);
}

function slash(ctx, a) {
  if (a.miss) return;
  const p = k(a.t, T_HIT - .07, T_HIT + .03), fade = 1 - k(a.t, T_HIT + STOP, T_HIT + STOP + .22);
  if (p <= 0 || fade <= 0) return;
  const P = [[640, 60], [260, 110], [304, 414]];
  const at = (u) => [0, 1].map((i) => (1 - u) * (1 - u) * P[0][i] + 2 * (1 - u) * u * P[1][i] + u * u * P[2][i]);
  const draw = (width, color, alpha) => {
    const end = out(p), N = 30, A = [], B = [];
    for (let i = 0; i <= N; i++) {
      const u = end * i / N, [x, y] = at(u), [x2, y2] = at(u + .01), dx = x2 - x, dy = y2 - y, L = Math.hypot(dx, dy) || 1,
        w = width * Math.pow(i / N, 1.6) * (i === N ? .15 : 1);
      A.push([x - dy / L * w, y + dx / L * w]); B.unshift([x + dy / L * w * .25, y - dx / L * w * .25]);
    }
    ctx.globalAlpha = alpha * fade; ctx.fillStyle = color; ctx.beginPath(); [...A, ...B].forEach((q) => ctx.lineTo(...q)); ctx.fill();
  };
  ctx.save(); atTarget(ctx, a, K); draw(a.crit ? 120 : 84, ACC, .9); draw(a.crit ? 50 : 34, PAPER, 1); ctx.restore();
}

function sparks(ctx, a) {
  const d = a.dh;
  if (a.miss || d < 0 || d > .9) return;
  const q = d < STOP ? d * .35 : STOP * .35 + (d - STOP);
  const n = a.crit ? 90 : 55;
  ctx.save(); atTarget(ctx, a, K * 1.15); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const r = (s) => Math.abs((Math.sin(i * 127.1 + s * 311.7) * 43758.5453) % 1);
    const ang = Math.PI + (r(1) - .5) * 3.4, v = 250 + r(2) * 1100;
    const life = .25 + r(3) * .5; if (q > life) continue;
    const x = 350 + Math.cos(ang) * v * q, y = 385 + Math.sin(ang) * v * q + 700 * q * q;
    ctx.strokeStyle = i % 3 ? (a.crit ? ACC : '#ffe9c2') : PAPER; ctx.globalAlpha = 1 - q / life;
    ctx.lineWidth = 2 + r(4) * 4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(ang) * v * .035, y - Math.sin(ang) * v * .035); ctx.stroke();
  }
  const ring = k(d, 0, .35);
  if (ring < 1) { ctx.globalAlpha = 1 - ring; ctx.strokeStyle = '#fff'; ctx.lineWidth = 14 * (1 - ring); ctx.beginPath(); ctx.arc(350, 385, 40 + out(ring) * 260, 0, 7); ctx.stroke(); }
  ctx.restore();
}

// 인물 앞: 칼 궤적, 불꽃, 쓰러질 때 흩어지는 조각
export function front(ctx, a) {
  slash(ctx, a);
  sparks(ctx, a);
  if (a.kill && a.dead > 0 && a.dead < 1) {
    ctx.save(); atTarget(ctx, a, K); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 60; i++) {
      const x = 350 - 140 + (i * 89) % 280, y = 555 - ((i * 57) % 420) - a.dead * (80 + (i % 9) * 30);
      ctx.globalAlpha = Math.sin(a.dead * Math.PI); ctx.fillStyle = i % 2 ? ACC : PAPER; ctx.fillRect(x, y, 5 + i % 5, 5 + i % 5);
    }
    ctx.restore();
  }
}

function text(ctx, str, x, y, size, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(o.scale || 1, o.scale || 1); ctx.globalAlpha = o.a ?? 1;
  ctx.font = `800 ${size}px A2`; ctx.textAlign = 'center';
  ctx.lineJoin = 'round'; ctx.lineWidth = size * .09; ctx.strokeStyle = INK; ctx.strokeText(str, 0, 0);
  ctx.fillStyle = o.c || PAPER; ctx.fillText(str, 0, 0); ctx.restore();
}

// 화면 전체: 속도선, 번쩍임, 피해 숫자 (정보창보다 먼저 그린다)
export function screen(ctx, a) {
  const t = a.t, dh = a.dh;
  const lines = Math.max(a.wind * .35, a.dash * (1 - k(dh, 0, .08)));
  if (lines > 0) {
    ctx.save(); if (a.d < 0) { ctx.translate(W, 0); ctx.scale(-1, 1); }
    ctx.scale(.25, .25); ctx.strokeStyle = '#fff'; ctx.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const y = (i * 173.3) % 496, len = 120 + (i * 91) % 340, x = ((i * 311 + t * (2600 + (i % 7) * 300)) % 1800) - 300;
      ctx.globalAlpha = lines * (.15 + (i % 5) * .07); ctx.lineWidth = 1 + (i % 4);
      ctx.beginPath(); ctx.moveTo(1280 - x, y); ctx.lineTo(1280 - x + len, y); ctx.stroke();
    }
    ctx.restore();
  }
  if (!a.miss && dh >= 0 && dh < .1) { ctx.globalAlpha = .42 * (1 - dh / .1); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, 180); ctx.globalAlpha = 1; }
  if (a.crit && t > .25 && t < T_HIT - .06) text(ctx, '치명타', 160, 36, 21, { c: ACC, scale: lerp(1.4, 1, out(k(t, .25, .4))) });
  if (!a.miss && dh >= 0 && t < T_BACK + .5) {
    const pop = dh < .12 ? lerp(1.45, 1, out(dh / .12)) : 1;
    text(ctx, String(a.dmg), a.d > 0 ? 66 : W - 66, (a.crit ? 76 : 66) - out(k(dh, STOP, 1)) * 15, a.crit ? 46 : 35, { c: a.crit ? ACC : PAPER, scale: pop, a: 1 - k(t, T_BACK + .2, T_BACK + .5) });
  }
}
