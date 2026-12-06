// 操作说明与规则速查（分页）
import { W, H } from '../core/renderer.js';
import { fill, drawWindow, drawArrow } from '../core/gfx.js';
import { drawText, wrapText, textWidth } from '../core/font.js';
import { audio } from '../core/audio.js';

const PAGES = [
  { title: '기본 조작', rows: [
    ['방향키 / WASD', '커서 이동, 메뉴 고르기'],
    ['Z / 엔터 / 스페이스', '확인, 인물 고르기, 대사 넘기기'],
    ['X / Esc', '취소, 뒤로 (이야기 중에는 건너뛰기)'],
    ['C / I', '커서 위 인물의 상세 정보'],
    ['Tab / Q', '아직 행동하지 않은 아군으로 이동'],
    ['R', '적의 위협 범위 보기'],
    ['M 또는 빈 칸 선택', '지도 메뉴 (부대, 목표, 저장, 턴 끝내기)'],
    ['E', '턴 끝내기'],
    ['Shift / F', '누르고 있으면 빠르게'],
    ['마우스', '왼쪽 = 확인, 오른쪽 = 취소'],
    ['손가락', '톡 = 확인, 길게 누르기 = 취소'],
  ] },
  { title: '턴과 행동', rows: [
    ['아군 차례', '인물마다 한 번 이동하고 한 번 행동해요.'],
    ['이동 취소', '행동하기 전에 취소하면 원래 자리로 돌아가요.'],
    ['승리와 패배', '지도 메뉴의 "목표"에서 확인해요. 테오가 쓰러지면 패배.'],
  ] },
  { title: '전투', rows: [
    ['피해', '공격력에서 상대 방어(마법은 마법방어)와 지형 방어를 빼요.'],
    ['두 번 공격', '속도가 상대보다 4 이상 높으면 두 번 공격해요.'],
    ['상성', '검은 도끼에, 도끼는 창에, 창은 검에 강해요.'],
    ['지형', '나무와 집은 못 지나가요. 언덕은 방어와 회피를 올려요.'],
    ['마을', '입구에서 "방문"하면 물품을 얻어요. 적은 마을을 태워요.'],
  ] },
];

const TOP = 30;          // 第一行的 y
const BOTTOM = H - 20;   // 文字不能越过这里（下面是“翻页 / 返回”提示）

// 排版：键名列宽按本页最宽的键名定；一页放不下就自动拆成几屏（标题后标 1/2、2/2）
function layoutScreens() {
  const screens = [];
  for (const p of PAGES) {
    const keyW = Math.min(120, Math.max(...p.rows.map((r) => textWidth(r[0]))) + 10);
    const rows = p.rows.map(([k, v]) => {
      const keyLines = textWidth(k) > keyW - 6 ? wrapText(k, keyW - 6) : [k];
      const lines = wrapText(v, W - 40 - keyW);
      return { keyLines, lines, h: Math.max(keyLines.length, lines.length, 1) * 12 + 2 };
    });
    const parts = [];
    let cur = [];
    let y = TOP;
    for (const r of rows) {
      if (cur.length && y + r.h - 2 > BOTTOM) { parts.push(cur); cur = []; y = TOP; }
      cur.push(r);
      y += r.h;
    }
    if (cur.length) parts.push(cur);
    parts.forEach((rs, i) => screens.push({ title: parts.length > 1 ? `${p.title}（${i + 1}/${parts.length}）` : p.title, keyW, rows: rs }));
  }
  return screens;
}

export class HelpScene {
  constructor() { this.overlay = true; this.page = 0; this.screens = layoutScreens(); }
  update(game) {
    const input = game.input;
    const n = this.screens.length;
    if (input.repeat('left') || input.repeat('up')) { this.page = (this.page - 1 + n) % n; audio.sfx('page'); }
    if (input.repeat('right') || input.repeat('down') || input.confirm()) { this.page = (this.page + 1) % n; audio.sfx('page'); }
    if (input.click()) {
      if (input.mouse.x < W / 2) this.page = (this.page - 1 + n) % n; else this.page = (this.page + 1) % n;
      audio.sfx('page');
    }
    if (input.mouse.wheel) this.page = (this.page + Math.sign(input.mouse.wheel) + n) % n;
    if (input.cancel()) { audio.sfx('cancel'); game.pop(); }
  }
  draw(ctx, game) {
    ctx.globalAlpha = 0.75;
    fill(ctx, 0, 0, W, H, '#05040a');
    ctx.globalAlpha = 1;
    drawWindow(ctx, 6, 4, W - 12, H - 8, 'menu');
    const sc = this.screens[this.page];
    drawText(ctx, `도움말 · ${sc.title}`, 16, 10, '#f8e0a0', { shadow: '#000' });
    drawText(ctx, `${this.page + 1}/${this.screens.length}`, W - 16, 10, '#b8c0e0', { align: 'right', shadow: '#000' });
    fill(ctx, 14, 25, W - 28, 1, 'rgba(255,240,200,0.3)');
    let y = TOP;
    for (const r of sc.rows) {
      r.keyLines.forEach((l, i) => drawText(ctx, l, 18, y + i * 12, '#f8d878', { shadow: '#000' }));
      r.lines.forEach((l, i) => drawText(ctx, l, 18 + sc.keyW, y + i * 12, '#f0ece0', { shadow: '#000' }));
      y += r.h;
    }
    drawArrow(ctx, 12, H / 2, 'left');
    drawArrow(ctx, W - 12, H / 2, 'right');
    drawText(ctx, '←→ 넘기기　Esc 뒤로', W / 2, H - 18, '#a8b0d0', { align: 'center', shadow: '#000' });
  }
}
