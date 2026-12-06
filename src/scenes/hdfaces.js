// 시험: 새 얼굴 그림 (faces/, tools/art/cut_faces.py 로 만듦). ?hi 에서만, ?oldfaces 면 옛 그림.
const Q = new URLSearchParams(location.search);
const IMG = {};
if (!Q.has('lo') && !Q.has('oldfaces')) {
  fetch('faces/list.json').then((r) => r.json()).then((names) => {
    for (const n of names) {
      const img = new Image();
      img.onload = () => { IMG[n] = img; };
      img.src = `faces/${n}.png`;
    }
  });
}

// 이름 없는 적은 모두 'soldier' 얼굴이라, 병과별 새 얼굴로 나눈다
export function faceOf(u) {
  const id = u.portrait || 'soldier';
  return id === 'soldier' && IMG[`${u.model}_normal`] ? u.model : id;
}

function paint(ctx, img, x, y, size, flip, alpha, dim) {
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.globalAlpha *= alpha;
  if (dim) ctx.filter = `brightness(${1 - dim})`;
  if (flip) { ctx.translate(x + size, y); ctx.scale(-1, 1); ctx.drawImage(img, 0, 0, size, size); }
  else ctx.drawImage(img, x, y, size, size);
  ctx.restore();
}

export function drawHdFace(ctx, id, expr, variant, x, y, flip, alpha = 1, dim = 0) {
  const base = IMG[`${id}_${expr || 'normal'}`] ? `${id}_${expr || 'normal'}` : `${id}_normal`;
  const img = (variant && IMG[`${base}_${variant}`]) || IMG[base];
  if (!img) return false;
  paint(ctx, img, x, y, 80, flip, alpha, dim);
  return true;
}

export function drawHdMini(ctx, id, x, y) {
  const img = IMG[`${id}_mini`];
  if (!img) return false;
  paint(ctx, img, x, y, 32, false, 1, 0);
  return true;
}
