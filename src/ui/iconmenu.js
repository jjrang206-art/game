// 행동 메뉴: 인물 주변 칸에 아이콘을 둔다(용의 기사식). ListMenu와 같은 모양으로 쓸 수 있다.
// items: [{label, value, icon(아이콘 이름) 또는 glyph(직접 그린 그림 이름)}]
import { fill, drawWindow } from '../core/gfx.js';
import { drawText, textWidth } from '../core/font.js';
import { audio } from '../core/audio.js';
import { W, H } from '../core/renderer.js';
import { drawIcon } from '../scenes/map/hud.js';

const SLOT = {
  up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0],
  ur: [1, -1], dr: [1, 1], dl: [-1, 1], ul: [-1, -1],
  up2: [0, -2], right2: [2, 0], left2: [-2, 0], down2: [0, 2],
};
const FALLBACK = ['up', 'right', 'left', 'down', 'ur', 'dr', 'dl', 'ul', 'up2', 'right2', 'left2', 'down2'];
// 행동마다 선호하는 자리(자리가 막히면 다음 것, 그다음은 FALLBACK)
const PREFER = {
  attack: ['up', 'ur', 'ul'], surrender: ['ur', 'up'], staff: ['right', 'ur', 'dr'], talk: ['ul', 'left'],
  visit: ['ul', 'left', 'up'], seize: ['up', 'ul'], escape: ['up', 'ul'], chest: ['ul', 'left'], door: ['left', 'ul'],
  item: ['left', 'dl'], trade: ['dl', 'left'], supply: ['right', 'dr'], wait: ['down'],
};

// 아이콘 시트에 없는 것은 12x12 점 그림으로 직접 그린다(임시 그림)
const GLYPHS = {
  attack: ['..........##', '.........###', '........###.', '.......###..', '.#....###...', '..#..###....', '...####.....', '....###.....', '...#..#.....', '..#...##....', '.#..........', '............'],
  wait: ['kkkkkkkkkkkk', 'kbbbbbbbbbbk', 'kkkkkkkkkkkk', '.kllyyyyllk.', '..kllyyllk..', '...klyylk...', '....kyyk....', '....kyyk....', '...klyylk...', '..kllyyllk..', '.kllyyyyllk.', 'kkkkkkkkkkkk', 'kbbbbbbbbbbk', 'kkkkkkkkkkkk'],
  item: ['...kk..kk...', '....kkkk....', '...kyyyyk...', '....kbbk....', '..kkbbbbkk..', '.kbbbbbbbbk.', 'kbbbbbbbbbbk', 'kbbbBBBBbbbk', 'kbbBByyBBbbk', 'kbbbBBBBbbbk', 'kbbbbbbbbbbk', '.kbbbbbbbbk.', '..kkkkkkkk..'],
  supply: ['.kkkkkkkkkkkkkk.', '.kbbbbbbbbbbbbk.', '.kbyybyybyybbbbk', '.kbbbbbbbbbbbbk.', '.kBBBBBBBBBBBBk.', '..kkkk....kkkk..', '.kGggGk..kGggGk.', '.kgkkgk..kgkkgk.', '.kgkkgk..kgkkgk.', '.kGggGk..kGggGk.', '..kkkk....kkkk..'],
  surrender: ['..#.........', '..#######...', '..########..', '..#######...', '..#######...', '..#.........', '..#.........', '..#.........', '..#.........', '..#.........', '.####.......', '............'],
  visit: ['.....##.....', '....####....', '...######...', '..########..', '.##########.', '..########..', '..##....##..', '..##....##..', '..##.##.##..', '..##.##.##..', '..##.##.##..', '............'],
  trade: ['......#.....', '.......#....', '###########.', '.......#....', '......#.....', '............', '....#.......', '...#........', '.###########', '...#........', '....#.......', '............'],
  escape: ['............', '......#.....', '.......#....', '########.#..', '########..#.', '########.#..', '.......#....', '......#.....', '............', '............', '............', '............'],
  talk: ['............', '.##########.', '.#........#.', '.#.#.#.#..#.', '.#........#.', '.#........#.', '.##########.', '...##.......', '...#........', '..#.........', '............', '............'],
};

// 색 글자: k 윤곽 · w 흰색 · g 회색 · G 진회색 · b 갈색 · B 진갈색 · y 노랑 · l 하늘 · s 연한 모래 · r 빨강 · # 흰색(한 가지 색 그림)
const PAL = { k: '#2a1608', w: '#fff4d8', g: '#c4ccdc', G: '#6c7488', b: '#b8743a', B: '#7a4620', y: '#f8d048', l: '#a8dcf8', s: '#e8c890', r: '#d84830', '#': '#fff4d8' };
function drawGlyph(ctx, name, x, y) {
  const rows = GLYPHS[name];
  if (!rows) { fill(ctx, x + 2, y + 2, 8, 8, '#fff4d8'); return; }
  const h = rows.length;
  rows.forEach((row, r) => {
    const ox = Math.floor((16 - row.length) / 2), oy = Math.floor((16 - h) / 2);
    for (let c = 0; c < row.length; c++) { const col = PAL[row[c]]; if (col) fill(ctx, x + ox + c, y + oy + r, 1, 1, col); }
  });
}

export class IconMenu {
  // getPos(): 인물 칸의 지금 화면 위치 {x, y}(왼쪽 위), 지도가 움직여도 따라간다. finalPos: 자리를 정할 때 쓸 멈춘 뒤의 위치
  // step: 한 칸의 화면 크기, blocked(dx, dy): 그 칸을 쓸 수 없으면 true
  constructor(items, getPos, step, blocked = () => false, opts = {}) {
    this.items = items;
    this.index = opts.index ?? 0;
    this.sound = opts.sound ?? true;
    this.cancelable = opts.cancelable ?? true;
    this.title = null;
    this.visible = items.length;
    this.hoverIndex = -1;
    this.step = step;
    this.box = Math.min(20, step - 2);
    this.getPos = getPos;
    const fp = opts.finalPos || getPos();
    this.cx = fp.x + step / 2;   // 자리를 정할 때만 쓰는 인물 칸의 가운데
    this.cy = fp.y + step / 2;
    this.places = this.layout(items, blocked);
    this._sync();
  }

  // 지도가 움직이면 아이콘도 따라간다
  _sync() {
    const p0 = this.getPos();
    this.cx = p0.x + this.step / 2;
    this.cy = p0.y + this.step / 2;
    for (const p of this.places) { p.x = this.cx + p.dx * this.step - this.box / 2; p.y = this.cy + p.dy * this.step - this.box / 2; }
    this._bounds();
  }

  // 아이콘마다 자리를 정한다. 화면 밖이거나 다른 인물이 선 칸은 피한다
  layout(items, blocked) {
    const used = new Set();
    const ok = (name) => {
      if (used.has(name)) return false;
      const [dx, dy] = SLOT[name];
      const x = this.cx + dx * this.step - this.box / 2, y = this.cy + dy * this.step - this.box / 2;
      if (x < 1 || y < 1 || x + this.box > W - 1 || y + this.box > H - 1) return false;
      return !blocked(dx, dy);
    };
    const out = new Array(items.length);
    const order = items.map((_, i) => i).sort((a, b) => (items[a].value === 'wait' ? -1 : 0) - (items[b].value === 'wait' ? -1 : 0));
    for (const i of order) {
      const pick = [...(PREFER[items[i].value] || []), ...FALLBACK].find(ok)
        || FALLBACK.find((n) => !used.has(n));  // 자리가 모자라면 막힌 칸에라도 둔다
      used.add(pick);
      const [dx, dy] = SLOT[pick];
      out[i] = { dx, dy, x: this.cx + dx * this.step - this.box / 2, y: this.cy + dy * this.step - this.box / 2 };
    }
    return out;
  }

  _bounds() {
    const xs = this.places.map((p) => p.x), ys = this.places.map((p) => p.y);
    this.x = Math.min(...xs); this.y = Math.min(...ys);
    this.w = Math.max(...xs) + this.box - this.x; this.h = Math.max(...ys) + this.box - this.y;
  }

  current() { return this.items[this.index]; }

  setIndex(i, silent = false) {
    if (i === this.index) return;
    this.index = i;
    if (!silent && this.sound) audio.sfx('cursor');
  }

  // i번째 아이콘의 가운데(320x180 화면 좌표). 터치 검사에서 누를 자리를 찾는 데 쓴다
  itemCenter(i) { this._sync(); const p = this.places[i]; return [p.x + this.box / 2, p.y + this.box / 2]; }

  hitTest(mx, my) {
    this._sync();
    for (let i = 0; i < this.places.length; i++) {
      const p = this.places[i];
      if (mx >= p.x - 1 && mx < p.x + this.box + 1 && my >= p.y - 1 && my < p.y + this.box + 1) return i;
    }
    return -1;
  }

  // 누른 방향으로 가장 가까운 아이콘
  _go(dirx, diry) {
    const cur = this.places[this.index];
    let best = -1, bd = 1e9;
    this.places.forEach((p, i) => {
      if (i === this.index) return;
      const ax = (p.dx - cur.dx) * dirx + (p.dy - cur.dy) * diry;
      if (ax <= 0) return;
      const perp = Math.abs((p.dx - cur.dx) * diry) + Math.abs((p.dy - cur.dy) * dirx);
      const d = ax + perp * 1.5;
      if (d < bd) { bd = d; best = i; }
    });
    if (best >= 0) this.setIndex(best);
  }

  // 반환: {type: 'select'|'cancel'|'blocked', item}
  update(input) {
    this._sync();
    if (input.repeat('up')) this._go(0, -1);
    if (input.repeat('down')) this._go(0, 1);
    if (input.repeat('left')) this._go(-1, 0);
    if (input.repeat('right')) this._go(1, 0);
    const m = input.mouse;
    const hit = this.hitTest(m.x, m.y);
    this.hoverIndex = hit;
    if (hit >= 0 && m.moved && hit !== this.index) this.setIndex(hit);
    if (input.confirm() || (input.click() && hit >= 0)) {
      if (input.click() && hit >= 0) this.setIndex(hit, true);
      const it = this.current();
      if (it.enabled === false) { if (this.sound) audio.sfx('error'); return { type: 'blocked', item: it }; }
      if (this.sound) audio.sfx('confirm');
      return { type: 'select', item: it, index: this.index };
    }
    if (input.cancel() && this.cancelable) {
      if (this.sound) audio.sfx('cancel');
      return { type: 'cancel' };
    }
    return null;
  }

  draw(ctx, frame = 0) {
    this._sync();
    this.items.forEach((it, i) => {
      const p = this.places[i];
      const sel = i === this.index;
      const bob = sel ? (Math.floor(frame / 8) % 2) : 0;
      const x = p.x, y = p.y - bob, b = this.box;
      fill(ctx, x - 1, y - 1, b + 2, b + 2, sel ? '#fff2a0' : '#3a1808');
      fill(ctx, x, y, b, b, sel ? '#e8742c' : '#b04818');
      fill(ctx, x + 1, y + 1, b - 2, 1, 'rgba(255,220,160,0.5)');
      if (it.glyph) drawGlyph(ctx, it.glyph, x + (b - 16) / 2, y + (b - 16) / 2);
      else drawIcon(ctx, it.icon, x + (b - 16) / 2, y + (b - 16) / 2);
    });
    // 고른 아이콘의 이름은 항상 전체 글자로 보여 준다
    const it = this.current();
    if (!it) return;
    const tw = textWidth(it.label) + 6;
    const lx = Math.max(2, Math.min(W - 2 - tw, this.cx - tw / 2));
    const top = Math.min(this.y, this.cy - this.step / 2);                   // 인물 머리나 맨 위 아이콘 위
    const bottom = Math.max(this.y + this.h, this.cy + this.step / 2);
    const ly = top - 15 >= 2 ? top - 15 : Math.min(H - 15, bottom + 2);
    fill(ctx, lx - 1, ly - 1, tw + 2, 14, '#e8d8a0');
    fill(ctx, lx, ly, tw, 12, '#1c1838');
    drawText(ctx, it.label, lx + tw / 2, ly, '#ffffff', { align: 'center', shadow: '#000' });
  }
}
