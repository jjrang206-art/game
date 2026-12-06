// 角色详情：能力 / 物品 / 简介 三页；我方角色可在此手动加点
import { faceOf } from './hdfaces.js';
import { W, H } from '../core/renderer.js';
import { fill, drawWindow, drawBar, drawPointer } from '../core/gfx.js';
import { drawText, wrapText } from '../core/font.js';
import { audio } from '../core/audio.js';
import { CLASSES, STAT_NAMES, TRAITS } from '../game/data/classes.js';
import { ITEMS } from '../game/data/items.js';
import * as R from '../game/rules.js';
import bios from '../game/story/bios.js';
import { drawPortrait } from './story.js';
import { className, drawIcon } from './map/hud.js';
import { ConfirmDialog } from './confirm.js';

const STAT_KEYS = ['hp', 'str', 'mag', 'skl', 'spd', 'lck', 'def', 'res'];
const ALLOC_ROWS = ['hp', 'str', 'mag', 'skl', 'spd', 'lck', 'def', 'res', 'mov'];

export class UnitInfoScene {
  // opts: {state, list(可切换的单位列表), campaign, onChange}
  constructor(u, opts = {}) {
    this.overlay = true;
    this.u = u;
    this.opts = opts;
    this.page = 0;
    this.alloc = opts.startAlloc ? { pending: {}, row: 0 } : null;   // {pending, row}. startAlloc: 레벨업 직후 배분 전용
  }

  // 배분 화면을 끝낸다. 레벨업 직후 배분 전용이면 이 화면도 닫는다
  endAlloc(game) {
    this.alloc = null;
    if (this.opts.startAlloc) { game.remove(this); if (this.opts.onClose) this.opts.onClose(); }
  }

  canAlloc() { return this.u.team === 'player' && !this.u.escort && (this.u.points || 0) > 0; }

  update(game) {
    const input = game.input;
    if (this.alloc) { this.updateAlloc(game); return; }
    if (input.repeat('left')) { this.page = (this.page + 2) % 3; audio.sfx('page'); }
    if (input.repeat('right')) { this.page = (this.page + 1) % 3; audio.sfx('page'); }
    const list = this.opts.list;
    if (list && list.length > 1) {
      const i = list.indexOf(this.u);
      if (input.repeat('up')) { this.u = list[(i - 1 + list.length) % list.length]; audio.sfx('cursor'); }
      if (input.repeat('down')) { this.u = list[(i + 1) % list.length]; audio.sfx('cursor'); }
    }
    const m = input.mouse;
    if (input.click()) {
      if (this.page === 0 && this.canAlloc() && m.x >= 236 && m.x < 312 && m.y >= 150 && m.y < 170) { this.openAlloc(); return; }
      if (m.y < 20) { this.page = m.x < W / 2 ? (this.page + 2) % 3 : (this.page + 1) % 3; audio.sfx('page'); return; }
    }
    if (input.confirm() && this.page === 0 && this.canAlloc()) { this.openAlloc(); return; }
    if (input.cancel() || input.pressed('info')) { audio.sfx('cancel'); game.remove(this); if (this.opts.onClose) this.opts.onClose(); }
  }

  openAlloc() {
    audio.sfx('confirm');
    this.alloc = { pending: {}, row: 0 };
  }

  updateAlloc(game) {
    const input = game.input;
    const A = this.alloc;
    const u = this.u;
    const rows = ALLOC_ROWS.length + 3; // + 推荐 / 确认 / 取消
    if (input.repeat('up')) { A.row = (A.row - 1 + rows) % rows; audio.sfx('cursor'); }
    if (input.repeat('down')) { A.row = (A.row + 1) % rows; audio.sfx('cursor'); }
    const m = input.mouse;
    let hover = -1;
    for (let i = 0; i < rows; i++) {
      const r = allocRowRect(i);
      if (m.x >= r.x && m.x < r.x + r.w && m.y >= r.y && m.y < r.y + r.h) hover = i;
    }
    if (hover >= 0 && m.moved) A.row = hover;
    const s = ALLOC_ROWS[A.row];
    const inc = () => {
      const why = R.allocBlock(u, s, A.pending);
      if (why) { audio.sfx('error'); game.showToast(why); return; }
      A.pending[s] = (A.pending[s] || 0) + R.allocGain(s);
      audio.sfx('statup');
    };
    const dec = () => {
      if (!A.pending[s]) { audio.sfx('error'); return; }
      A.pending[s] -= R.allocGain(s);
      if (!A.pending[s]) delete A.pending[s];
      audio.sfx('cancel');
    };
    if (s) {
      if (input.repeat('right')) inc();
      if (input.repeat('left')) dec();
      if (input.click() && hover === A.row) { if (m.x >= 280) inc(); else if (m.x >= 250) dec(); }
    }
    const act = (i) => {
      const k = i - ALLOC_ROWS.length;
      if (k === 0) { A.pending = R.recommendAlloc(u); audio.sfx('confirm'); }
      else if (k === 1) {
        if (!Object.keys(A.pending).length) { audio.sfx('error'); return; }
        R.applyAlloc(u, A.pending);
        audio.sfx('levelup');
        game.showToast(`${u.name}의 능력이 올랐다`);
        if (this.opts.onChange) this.opts.onChange(u);
        this.endAlloc(game);
      } else if (k === 2) { audio.sfx('cancel'); this.endAlloc(game); }
    };
    if (input.confirm() || (input.click() && hover >= ALLOC_ROWS.length)) {
      if (A.row >= ALLOC_ROWS.length) act(A.row);
      else inc();
    }
    if (input.cancel()) {
      if (Object.keys(A.pending).length) game.push(new ConfirmDialog('이번 배분을 그만둘까요?', (yes) => { if (yes) this.endAlloc(game); }));
      else { audio.sfx('cancel'); this.endAlloc(game); }
    }
  }

  draw(ctx, game) {
    const u = this.u;
    ctx.globalAlpha = 0.8; fill(ctx, 0, 0, W, H, '#05040a'); ctx.globalAlpha = 1;
    // 左栏：头像与基本信息
    const style = u.team === 'enemy' ? 'red' : u.team === 'player' ? 'blue' : 'green';
    drawWindow(ctx, 2, 2, 112, 176, style);
    drawPortrait(ctx, faceOf(u), 'normal', 18, 6, false);
    drawText(ctx, u.name, 58, 90, '#ffffff', { align: 'center', shadow: '#000' });
    drawText(ctx, className(u), 58, 105, '#f8e0a0', { align: 'center', shadow: '#000' });
    drawText(ctx, `Lv ${u.lv}`, 12, 122, '#c8d8ff', { shadow: '#000' });
    drawText(ctx, u.team === 'player' && u.lv < R.MAX_LEVEL ? `EXP ${u.exp}` : 'EXP --', 104, 122, '#c8d8ff', { align: 'right', shadow: '#000' });
    drawText(ctx, `HP ${u.hp}/${u.mhp}`, 12, 138, '#ffffff', { shadow: '#000' });
    drawBar(ctx, 12, 154, 90, 3, u.hp / u.mhp, '#78d060');
    if (u.team === 'player' && !u.escort) drawText(ctx, `잠재력 ${u.points || 0}`, 12, 161, u.points ? '#f8d040' : '#8a88a0', { shadow: '#000' });
    if (u.boss) drawText(ctx, '두목', 104, 161, '#f8d040', { align: 'right', shadow: '#000' });
    // 右栏
    drawWindow(ctx, 116, 2, W - 118, 176, 'menu');
    if (this.alloc) { this.drawAlloc(ctx, game); return; }
    const tabs = ['능력', '물품', '소개'];
    tabs.forEach((t, i) => drawText(ctx, t, 150 + i * 56, 6, i === this.page ? '#f8e0a0' : '#8a90b0', { align: 'center', shadow: '#000' }));
    fill(ctx, 124 + this.page * 56, 19, 52, 1, '#f8e0a0');
    if (this.page === 0) this.drawStats(ctx, game);
    else if (this.page === 1) this.drawItems(ctx);
    else this.drawBio(ctx);
    drawText(ctx, '←→ 넘기기' + (this.opts.list && this.opts.list.length > 1 ? '  ↑↓ 인물' : '') + '  X 뒤로', 214, H - 14, '#8a90b0', { align: 'center', shadow: '#000' });
  }

  drawStats(ctx, game) {
    const u = this.u;
    STAT_KEYS.forEach((k, i) => {
      const col = i < 4 ? 0 : 1, row = i % 4;
      const x = 124 + col * 98, y = 26 + row * 18;
      const v = k === 'hp' ? u.mhp : R.stat(u, k);
      const cap = R.capOf(u, k);
      drawText(ctx, STAT_NAMES[k], x, y, '#c8d8ff', { shadow: '#000' });
      drawText(ctx, String(v), x + 60, y, v >= cap ? '#80ff80' : '#ffffff', { align: 'right', shadow: '#000' });
      drawBar(ctx, x + 64, y + 5, 26, 2, v / cap, '#f0c860', '#20243a');
    });
    const w = R.equipped(u);
    const wid = w ? w.id : null;
    const d = wid ? ITEMS[wid] : null;
    const atk = d ? (d.magic ? R.stat(u, 'mag') : R.stat(u, 'str')) + d.mt : 0;
    const hit = d ? d.hit + R.stat(u, 'skl') * 2 + Math.floor(R.stat(u, 'lck') / 2) : 0;
    const avo = R.attackSpeed(u, wid) * 2 + R.stat(u, 'lck');
    const crit = d ? (d.crit || 0) + Math.floor(R.stat(u, 'skl') / 2) : 0;
    const rows = [['이동', u.mov], ['공격', d ? atk : '--'], ['명중', d ? hit : '--'], ['회피', avo], ['필살', d ? crit : '--'], ['민첩', R.attackSpeed(u, wid)]];
    rows.forEach(([k, v], i) => {
      const x = 124 + (i % 3) * 64, y = 102 + Math.floor(i / 3) * 16;
      drawText(ctx, k, x, y, '#f8e0a0', { shadow: '#000' });
      drawText(ctx, String(v), x + 52, y, '#ffffff', { align: 'right', shadow: '#000' });
    });
    const traits = CLASSES[u.cls].traits.map((t) => TRAITS[t] && TRAITS[t].name).filter(Boolean);
    drawText(ctx, '특기: ' + (traits.join(', ') || '없음'), 124, 136, '#e8e4d8', { shadow: '#000' });
    if (this.canAlloc()) {
      drawWindow(ctx, 236, 150, 76, 20, 'gold');
      drawText(ctx, 'Z 배분', 274, 154, '#fff4d8', { align: 'center', shadow: '#2a1804' });
    } else if (u.team === 'player' && !u.escort) {
      drawText(ctx, '레벨이 오르면 잠재력 획득', 124, 152, '#8a88a0', { shadow: '#000' });
    }
  }

  drawItems(ctx) {
    const u = this.u;
    u.items.forEach((it, i) => {
      const d = ITEMS[it.id];
      const y = 24 + i * 25;
      drawIcon(ctx, d.icon, 124, y - 2);
      drawText(ctx, d.name, 142, y, R.canUse(u, it.id) || d.type === 'item' ? '#ffffff' : '#9a98a8', { shadow: '#000' });
      if (R.equipIndex(u) === i && R.isAttackWeapon(it.id)) drawText(ctx, '장착', W - 8, y, '#f8d040', { align: 'right', shadow: '#000' });
      let info = '';
      if (d.type === 'item') info = d.uses ? `${it.uses}/${d.uses}` : '';
      else if (d.type === 'staff') info = `회복 ${d.heal}+`;
      else info = `위력 ${d.mt}  명중 ${d.hit}  거리 ${d.rng[0]}-${d.rng[1]}`;
      if (d.type === 'item') drawText(ctx, info, W - 8, y, '#f8e8b0', { align: 'right', shadow: '#000' });
      else drawText(ctx, info, 142, y + 12, '#f8e8b0', { shadow: '#000' }); // 한국어는 길어서 둘째 줄에
    });
    if (!u.items.length) drawText(ctx, '(물품 없음)', 140, 30, '#8a88a0', { shadow: '#000' });
    const c = CLASSES[u.cls];
    drawText(ctx, '쓰는 무기: ' + (c.weapons.map((w) => ({ sword: '검', lance: '창', axe: '도끼', bow: '활', tome: '마법', staff: '지팡이' })[w]).join(', ') || '없음'), 124, 150, '#c8d8ff', { shadow: '#000' });
  }

  drawBio(ctx) {
    const u = this.u;
    const c = CLASSES[u.cls];
    let y = 23;
    const bio = bios[u.id];
    if (bio) { for (const l of wrapText(bio, W - 134)) { drawText(ctx, l, 124, y, '#f0ece0', { shadow: '#000' }); y += 12; } y += 3; }
    for (const l of wrapText(`[${c.name}] ${c.desc}`, W - 134)) { drawText(ctx, l, 124, y, '#c8d8ff', { shadow: '#000' }); y += 12; }
    for (const t of c.traits) {
      const tr = TRAITS[t];
      if (!tr) continue;
      for (const l of wrapText(`[${tr.name}] ${tr.desc}`, W - 134)) { drawText(ctx, l, 124, y, '#f8e0a0', { shadow: '#000' }); y += 12; }
    }
  }

  drawAlloc(ctx, game) {
    const u = this.u;
    const A = this.alloc;
    const pts = (u.points || 0) - R.pendingCost(u, A.pending);
    drawText(ctx, `남은 잠재력 ${pts}`, 124, 6, '#f8d040', { shadow: '#000' });
    drawText(ctx, '비용', 224, 6, '#8a90b0', { shadow: '#000' });
    drawText(ctx, '한도', W - 38, 6, '#8a90b0', { align: 'right', shadow: '#000' });
    ALLOC_ROWS.forEach((k, i) => {
      const y = allocRowRect(i).y + 1;
      const sel = A.row === i;
      if (sel) { ctx.globalAlpha = 0.25; fill(ctx, 120, y - 1, W - 124, 12, '#fff2c0'); ctx.globalAlpha = 1; drawPointer(ctx, 128, y + 5, game.frame); }
      const cur = k === 'hp' ? u.mhp : u[k];
      const add = A.pending[k] || 0;
      const fav = CLASSES[u.cls].favored.includes(k);
      drawText(ctx, STAT_NAMES[k] + (fav ? '★' : ''), 136, y, fav ? '#f8e0a0' : '#c8d8ff', { shadow: '#000' });
      drawText(ctx, String(cur), 204, y, '#ffffff', { align: 'right', shadow: '#000' });
      if (add) drawText(ctx, '+' + add, 207, y, '#80ff80', { shadow: '#000' });
      drawText(ctx, `${R.allocCost(u, k)}점`, 224, y, '#a8b0d0', { shadow: '#000' });
      const used = (u.alloc && u.alloc[k]) || 0;
      drawText(ctx, `${used + add}/${R.ALLOC_LIMIT[k]}`, W - 44, y, '#8a90b0', { align: 'right', shadow: '#000' });
      drawText(ctx, '－', W - 36, y, add ? '#ffb0a0' : '#5a5870', { shadow: '#000' });
      drawText(ctx, '＋', W - 20, y, R.allocBlock(u, k, A.pending) ? '#5a5870' : '#80ff80', { shadow: '#000' });
    });
    ['추천 배분', '확인', '취소'].forEach((t, j) => {
      const i = ALLOC_ROWS.length + j;
      const r = allocRowRect(i);
      drawWindow(ctx, r.x, r.y, r.w, r.h, A.row === i ? 'gold' : 'dark');
      drawText(ctx, t, r.x + r.w / 2, r.y + 3, '#ffffff', { align: 'center', shadow: '#000' });
    });
    const s = ALLOC_ROWS[A.row];
    const why = s ? R.allocBlock(u, s, A.pending) : null;
    const tips = ['추천: 직업에 맞춰 자동 배분. 확인 전에 고칠 수 있어요.', '확인하면 배분이 영구히 적용됩니다.', '이번 배분을 취소합니다.'];
    const tip = s ? (why ? `올릴 수 없음: ${why}` : '★은 특기. 비용만큼 쓰면 +1 (HP는 +2)') : tips[A.row - ALLOC_ROWS.length];
    wrapText(tip, W - 132).slice(0, 2).forEach((l, i) => drawText(ctx, l, 124, 152 + i * 12, why ? '#ffb0a0' : '#a8b0d0', { shadow: '#000' }));
  }
}

function allocRowRect(i) {
  if (i < ALLOC_ROWS.length) return { x: 120, y: 19 + i * 12, w: W - 124, h: 12 };
  const j = i - ALLOC_ROWS.length;
  return { x: 124 + j * 64, y: 129, w: 60, h: 18 };
}
