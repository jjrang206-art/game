// 设置：音量、亮度、显示、CRT、文字与演出速度、难度（即时预览，自动保存）
import { W, H } from '../core/renderer.js';
import { fill, drawWindow, drawPointer, drawArrow } from '../core/gfx.js';
import { drawText, wrapText } from '../core/font.js';
import { settings, setSetting, resetSettings, DEFAULTS } from '../core/settings.js';
import { audio } from '../core/audio.js';
import { DIFFICULTY_NAMES } from '../game/campaign.js';
import { ConfirmDialog } from './confirm.js';

function slider(key, label, min, max, step, desc, fmt = (v) => v + '%') {
  return { key, label, type: 'slider', min, max, step, desc, fmt };
}
function choice(key, label, options, desc) {
  return { key, label, type: 'choice', options, desc };
}

export class SettingsScene {
  constructor() {
    this.overlay = true;
    this.index = 0;
    this.scroll = 0;
    this.visible = 8;
    this.dragging = null;
  }

  enter(game) {
    this.game = game;
    const inGame = !!game.campaign;
    this.rows = [
      slider('masterVol', '전체 음량', 0, 100, 10, '모든 소리의 음량이에요.'),
      slider('musicVol', '음악 음량', 0, 100, 10, '배경 음악의 음량이에요.'),
      slider('sfxVol', '효과음 음량', 0, 100, 10, '메뉴와 전투 효과음의 음량이에요. 바꾸면 미리 들려줘요.'),
      slider('brightness', '화면 밝기', 60, 140, 5, '화면 전체 밝기예요. 바로 적용돼요.'),
      { key: '_fullscreen', label: '화면 모드', type: 'fullscreen', desc: '창 / 전체 화면을 바꿔요(F11도 가능).' },
      choice('pixelPerfect', '정수 배율', [[true, '켬'], [false, '끔']], 'CRT를 껐을 때 정수 배로 키워 가장 선명해요. 끄면 창에 꽉 채워요.'),
      choice('crt', 'CRT 필터', [[true, '켬'], [false, '끔']], '브라운관 TV 흉내예요(주사선, 휘어짐, 어두운 모서리, 번짐). 끄면 선명해져요.'),
      slider('crtStrength', 'CRT 세기', 0, 100, 5, '주사선 진하기, 화면 휘어짐, 모서리 어둠의 세기예요.'),
      slider('crtGlow', '번짐과 색 어긋남', 0, 100, 5, '빛 번짐과 RGB 어긋남의 세기예요.'),
      choice('textSpeed', '글자 속도', [[0, '느림'], [1, '보통'], [2, '빠름'], [3, '즉시']], '대사가 한 글자씩 나오는 속도예요. Shift를 누르면 빨리 넘겨요.'),
      choice('battleAnim', '전투 장면', [[1, '전체'], [0, '간단']], '전체: 옆에서 보는 전투. 간단: 지도 위에서 공격. 전투 중 Shift 빠르게, X/Esc 건너뛰기.'),
      choice('gameSpeed', '게임 속도', [[0, '보통'], [1, '빠름'], [2, '아주 빠름']], '지도 이동, 적 행동, 전투 장면의 속도예요.'),
      choice('confirmEnd', '턴 끝 확인', [[true, '켬'], [false, '끔']], '행동 안 한 인물이 있을 때 턴을 끝내면 물어봐요.'),
      { key: '_difficulty', label: '난이도', type: 'difficulty', desc: inGame ? '바꾸면 다음 장부터 적용돼요(지금 장은 그대로).' : '난이도는 "새 게임"에서 골라요.' },
      { key: '_reset', label: '기본값으로', type: 'action', desc: '모든 설정을 처음 값으로 되돌려요.' },
      { key: '_back', label: '돌아가기', type: 'action', desc: '설정은 자동 저장되고 다시 켜도 유지돼요.' },
    ];
  }

  valueText(r) {
    if (r.type === 'slider') return r.fmt(settings[r.key]);
    if (r.type === 'choice') { const o = r.options.find((x) => x[0] === settings[r.key]); return o ? o[1] : '?'; }
    if (r.type === 'fullscreen') return document.fullscreenElement ? '전체 화면' : '창';
    if (r.type === 'difficulty') {
      const c = this.game.campaign;
      if (!c) return '—';
      const cur = DIFFICULTY_NAMES[c.difficulty];
      if (c.pendingDifficulty && c.pendingDifficulty !== c.difficulty) return `${cur} → ${DIFFICULTY_NAMES[c.pendingDifficulty]}`;
      return cur;
    }
    return '';
  }

  adjust(r, dir) {
    if (r.type === 'slider') {
      const v = Math.max(r.min, Math.min(r.max, settings[r.key] + dir * r.step));
      if (v !== settings[r.key]) {
        setSetting(r.key, v);
        this.after(r);
      }
    } else if (r.type === 'choice') {
      const i = r.options.findIndex((o) => o[0] === settings[r.key]);
      const n = r.options.length;
      const ni = (i + dir + n) % n;
      setSetting(r.key, r.options[ni][0]);
      this.after(r);
    } else if (r.type === 'fullscreen') {
      toggleFullscreen();
      audio.sfx('confirm');
    } else if (r.type === 'difficulty') {
      const c = this.game.campaign;
      if (!c) { audio.sfx('error'); return; }
      const order = ['easy', 'normal', 'hard'];
      const cur = c.pendingDifficulty || c.difficulty;
      const ni = (order.indexOf(cur) + dir + 3) % 3;
      c.pendingDifficulty = order[ni] === c.difficulty ? null : order[ni];
      audio.sfx('cursor');
    }
  }

  after(r) {
    if (r.key.endsWith('Vol')) { audio.applyVolumes(); audio.sfx(r.key === 'musicVol' ? 'cursor' : 'confirm'); }
    else audio.sfx('cursor');
  }

  activate(r) {
    if (r.key === '_back') { audio.sfx('cancel'); this.game.pop(); return; }
    if (r.key === '_reset') {
      this.game.push(new ConfirmDialog('모든 설정을 기본값으로 되돌릴까요?', (yes) => { if (yes) { resetSettings(); audio.applyVolumes(); } }));
      return;
    }
    this.adjust(r, 1);
  }

  rowRect(i) {
    const r = i - this.scroll;
    return { x: 20, y: 30 + r * 13, w: W - 40, h: 13 };
  }

  update(game) {
    const input = game.input;
    const n = this.rows.length;
    if (input.repeat('up')) { this.index = (this.index - 1 + n) % n; audio.sfx('cursor'); }
    if (input.repeat('down')) { this.index = (this.index + 1) % n; audio.sfx('cursor'); }
    if (input.mouse.wheel) { this.scroll = Math.max(0, Math.min(n - this.visible, this.scroll + Math.sign(input.mouse.wheel))); }
    const r = this.rows[this.index];
    if (input.repeat('left')) this.adjust(r, -1);
    if (input.repeat('right')) this.adjust(r, 1);
    // 鼠标
    const m = input.mouse;
    let hover = -1;
    for (let i = this.scroll; i < Math.min(n, this.scroll + this.visible); i++) {
      const rr = this.rowRect(i);
      if (m.x >= rr.x && m.x < rr.x + rr.w && m.y >= rr.y && m.y < rr.y + rr.h) hover = i;
    }
    if (hover >= 0 && m.moved && hover !== this.index) this.index = hover;
    if (m.left && this.dragging == null && hover >= 0 && this.rows[hover].type === 'slider' && m.x >= 150) this.dragging = hover;
    if (!m.left) this.dragging = null;
    if (this.dragging != null) {
      const row = this.rows[this.dragging];
      const frac = Math.max(0, Math.min(1, (m.x - 172) / 100));
      const v = Math.round((row.min + frac * (row.max - row.min)) / row.step) * row.step;
      if (v !== settings[row.key]) { setSetting(row.key, v); if (row.key.endsWith('Vol')) audio.applyVolumes(); }
    }
    if (input.click() && hover >= 0) {
      const row = this.rows[hover];
      if (row.type === 'action') this.activate(row);
      else if (row.type !== 'slider') this.adjust(row, m.x < 222 ? -1 : 1);
    }
    if (input.confirm()) this.activate(r);
    if (input.cancel()) { audio.sfx('cancel'); game.pop(); return; }
    if (this.index < this.scroll) this.scroll = this.index;
    if (this.index >= this.scroll + this.visible) this.scroll = this.index - this.visible + 1;
  }

  draw(ctx, game) {
    ctx.globalAlpha = 0.7;
    fill(ctx, 0, 0, W, H, '#05040a');
    ctx.globalAlpha = 1;
    drawWindow(ctx, 12, 6, W - 24, 150, 'menu');
    drawText(ctx, '설정', 24, 12, '#f8e0a0', { shadow: '#000' });
    drawText(ctx, '←→ 조절　Enter 바꾸기　Esc 뒤로', W - 24, 12, '#b8c0e0', { align: 'right', shadow: '#000' });
    for (let i = this.scroll; i < Math.min(this.rows.length, this.scroll + this.visible); i++) {
      const r = this.rows[i];
      const rr = this.rowRect(i);
      const sel = i === this.index;
      if (sel) { ctx.globalAlpha = 0.25; fill(ctx, rr.x, rr.y, rr.w, rr.h, '#fff2c0'); ctx.globalAlpha = 1; drawPointer(ctx, rr.x + 10, rr.y + 6, game.frame); }
      drawText(ctx, r.label, rr.x + 16, rr.y + 1, '#ffffff', { shadow: '#0b0a16' });
      if (r.type === 'slider') {
        const v = settings[r.key];
        const frac = (v - r.min) / (r.max - r.min);
        fill(ctx, 172, rr.y + 5, 100, 3, '#0b0a16');
        fill(ctx, 172, rr.y + 5, Math.round(100 * frac), 3, '#f0c860');
        fill(ctx, 170 + Math.round(100 * frac), rr.y + 2, 4, 9, '#fff8e0');
        drawText(ctx, this.valueText(r), rr.x + rr.w - 6, rr.y + 1, '#f8e8b0', { align: 'right', shadow: '#000' });
      } else if (r.type !== 'action') {
        const t = this.valueText(r);
        drawArrow(ctx, 178, rr.y + 6, 'left', sel ? '#f8e8b0' : '#8a88a0');
        drawText(ctx, t, 222, rr.y + 1, '#f8e8b0', { align: 'center', shadow: '#000' });
        drawArrow(ctx, 264, rr.y + 6, 'right', sel ? '#f8e8b0' : '#8a88a0');
      }
    }
    if (this.scroll > 0) drawArrow(ctx, W / 2, 26, 'up');
    if (this.scroll + this.visible < this.rows.length) drawArrow(ctx, W / 2, 148, 'down');
    const r = this.rows[this.index];
    drawWindow(ctx, 12, 146, W - 24, 32, 'dark');
    wrapText(r.desc, W - 48).slice(0, 2).forEach((l, i) => drawText(ctx, l, 22, 150 + i * 13, '#e8e0c8', { shadow: '#000' }));
  }
}

export function toggleFullscreen() {
  try {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  } catch (e) { /* 忽略 */ }
}

export { DEFAULTS };
