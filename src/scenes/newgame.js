// 新游戏：选择难度与模式
import { W, H } from '../core/renderer.js';
import { fill, drawWindow } from '../core/gfx.js';
import { drawText, wrapText } from '../core/font.js';
import { ListMenu } from '../ui/menu.js';
import { newGame } from './flowctl.js';
import { audio } from '../core/audio.js';

const DIFFS = [
  { value: 'easy', label: '쉬움', desc: '적이 약하고 수도 적어요. 돈과 물품이 넉넉해요(돈 ×1.5). 이야기를 즐기고 싶을 때.' },
  { value: 'normal', label: '보통', desc: '기본 난이도. 지형, 무기 상성, 치료를 잘 써야 해요.' },
  { value: 'hard', label: '어려움', desc: '적 레벨 +2, 두목도 더 강하고 적이 늘어요. 약한 아군부터 노려요. 돈 ×0.7.' },
];
const MODES = [
  { value: 'casual', label: '편한 모드', desc: '동료가 쓰러지면 후퇴했다가 장이 끝나면 돌아와요. 테오가 쓰러지면 패배.' },
  { value: 'classic', label: '정통 모드', desc: '쓰러진 동료는 영영 돌아오지 않고 이야기도 달라져요. 테오가 쓰러지면 패배.' },
];

export class NewGameScene {
  constructor() {
    this.overlay = true;
    this.step = 0;
    this.diff = null;
    this.menu = this.diffMenu();
  }
  diffMenu() {
    return new ListMenu(DIFFS.map((d) => ({ ...d })), { x: 24, y: 40, w: 90, visible: 3, index: 1, title: '난이도 선택' });
  }
  modeMenu() {
    return new ListMenu(MODES.map((d) => ({ ...d })), { x: 24, y: 40, w: 110, visible: 2, index: 1, title: '모드 선택' });
  }
  update(game) {
    const r = this.menu.update(game.input);
    if (!r) return;
    if (r.type === 'cancel') {
      if (this.step === 0) game.pop();
      else { this.step = 0; this.menu = this.diffMenu(); this.menu.setIndex(DIFFS.findIndex((d) => d.value === this.diff), true); }
      return;
    }
    if (r.type !== 'select') return;
    if (this.step === 0) {
      this.diff = r.item.value;
      this.step = 1;
      this.menu = this.modeMenu();
    } else {
      const mode = r.item.value;
      audio.stopMusic(1.2);
      newGame(game, this.diff, mode);
    }
  }
  draw(ctx, game) {
    ctx.globalAlpha = 0.6;
    fill(ctx, 0, 0, W, H, '#05040a');
    ctx.globalAlpha = 1;
    drawWindow(ctx, 16, 10, W - 32, 22, 'gold');
    drawText(ctx, this.step === 0 ? '새 게임 1단계: 난이도' : '새 게임 2단계: 모드', W / 2, 15, '#fff4d8', { align: 'center', shadow: '#2a1804' });
    this.menu.draw(ctx, game.frame);
    const it = this.menu.current();
    drawWindow(ctx, 136, 40, 168, 104, 'dark');
    drawText(ctx, it.label, 146, 47, '#f8d878', { shadow: '#000' });
    wrapText(it.desc, 150).forEach((l, i) => drawText(ctx, l, 146, 65 + i * 14, '#e8e0d0', { shadow: '#000' }));
    const note = this.step === 0 ? '난이도는 설정에서 바꾸면 다음 장부터 적용돼요.' : `선택한 난이도: ${DIFFS.find((d) => d.value === this.diff).label}　X 이전 단계`;
    drawWindow(ctx, 16, 150, W - 32, 22, 'dark');
    drawText(ctx, note, W / 2, 155, '#c8c0b0', { align: 'center', shadow: '#000' });
  }
}
