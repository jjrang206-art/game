// 制作人员与素材来源（结局时自动滚动）
import { W, H } from '../core/renderer.js';
import { fill } from '../core/gfx.js';
import { drawText, drawTextScaled } from '../core/font.js';
import { images } from '../core/assets.js';
import { audio } from '../core/audio.js';

export const CREDITS = [
  ['title', '마지막 등지기'],
  ['sub', '데모'],
  ['gap'],
  ['head', '바탕 게임'],
  ['line', 'The Ashen Crown © 2026 MolayRo (MIT)'],
  ['gap'],
  ['head', '글꼴'],
  ['line', 'Fusion Pixel Font (TakWolf) · SIL OFL 1.1'],
  ['line', '에이투지체'],
  ['gap'],
  ['head', '효과음'],
  ['line', 'Level up sound: Bart Kelsey (CC-BY 3.0)'],
  ['line', 'OpenGameArt.org · StarNinjas (CC0)'],
  ['gap'],
  ['end', '해 주셔서 고맙습니다'],
];

export class CreditsScene {
  constructor(opts = {}) {
    this.ending = !!opts.ending;
    this.overlay = !this.ending;
    this.y = this.ending ? H + 10 : 30;
    this.t = 0;
  }
  enter() {
    if (this.ending) audio.playMusic('ending', { fade: 1.5 });
  }
  totalH() {
    let h = 0;
    for (const [k] of CREDITS) h += k === 'gap' ? 10 : k === 'title' ? 34 : 15;
    return h;
  }
  update(game) {
    this.t++;
    const input = game.input;
    const speed = input.fast() ? 2 : 0.35;
    if (this.ending) {
      this.y -= speed;
      if (game.autotest) this.y -= 6;
      if (this.y < -this.totalH() + 60) {
        this.y = -this.totalH() + 60;
        if (!this.finished && game.autotest && window.__autotest) { game.autotestNote('制作人员名单播放完毕：全流程通关'); window.__autotest.done = true; }
        this.finished = true;
      }
      if (this.finished && (input.confirm() || input.click() || input.cancel())) {
        import('./flowctl.js').then((m) => m.toTitle(game));
        this.finished = false;
        this.leaving = true;
      }
      return;
    }
    if (input.repeat('down') || input.mouse.wheel > 0) this.y -= 12;
    if (input.repeat('up') || input.mouse.wheel < 0) this.y += 12;
    this.y = Math.min(30, Math.max(-this.totalH() + 140, this.y));
    if (input.cancel() || input.confirm() || input.click()) { audio.sfx('cancel'); game.pop(); }
  }
  draw(ctx) {
    fill(ctx, 0, 0, W, H, '#07060b');
    const bg = images.bg_capital_dawn;
    if (this.ending && bg) { ctx.globalAlpha = 0.35; ctx.drawImage(bg, 0, 0); ctx.globalAlpha = 1; }
    let y = Math.round(this.y);
    for (const [k, v] of CREDITS) {
      if (k === 'gap') { y += 10; continue; }
      if (k === 'title') { drawTextScaled(ctx, v, W / 2, y, '#f8d070', 2, { align: 'center', outline: '#2a1004' }); y += 34; continue; }
      const col = k === 'head' ? '#f8c860' : k === 'sub' ? '#b89860' : k === 'end' ? '#fff4d8' : '#e8e4d8';
      drawText(ctx, v, W / 2, y, col, { align: 'center', shadow: '#000' });
      y += 15;
    }
    if (!this.ending) drawText(ctx, '↑↓ 滚动　Esc 返回', W / 2, H - 14, '#8a88a0', { align: 'center', shadow: '#000' });
    else if (this.finished && Math.floor(this.t / 30) % 2 === 0) drawText(ctx, '— 完 —　按任意键返回标题', W / 2, H - 16, '#f0d8a0', { align: 'center', shadow: '#000' });
  }
}
