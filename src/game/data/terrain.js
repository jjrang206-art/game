// 地形表：防御、回避、每回合回复、不同移动类型的消耗（缺省 = 无法通过）
// 移动类型：foot 步行、armor 重甲、horse 骑马、fly 飞行
const ALL1 = { foot: 1, armor: 1, horse: 1, fly: 1 };

export const TERRAIN = {
  '.': { name: '평원', def: 0, avo: 0, cost: ALL1 },
  ',': { name: '풀밭', def: 0, avo: 0, cost: ALL1 },
  '"': { name: '길', def: 0, avo: 0, cost: ALL1 },
  'T': { name: '숲', def: 1, avo: 20, cost: { fly: 1 }, forest: true },
  'h': { name: '언덕', def: 1, avo: 10, cost: { foot: 2, armor: 3, horse: 3, fly: 1 } },
  '^': { name: '산', def: 2, avo: 30, cost: { foot: 4, fly: 1 } },
  'A': { name: '높은 산', def: 3, avo: 40, cost: { fly: 1 } },
  '~': { name: '강', def: 0, avo: 0, cost: { fly: 1 } },
  '_': { name: '여울', def: 0, avo: -10, cost: { foot: 3, horse: 4, fly: 1 } },
  '=': { name: '다리', def: 0, avo: 0, cost: ALL1 },
  'B': { name: '끊긴 다리', def: 0, avo: 0, cost: { fly: 1 } },
  '#': { name: '벽', def: 0, avo: 0, cost: {} },
  '+': { name: '바닥', def: 0, avo: 0, cost: ALL1 },
  'c': { name: '양탄자', def: 0, avo: 0, cost: ALL1 },
  '|': { name: '돌기둥', def: 1, avo: 20, cost: { foot: 2, armor: 2, horse: 3, fly: 2 } },
  'D': { name: '문', def: 0, avo: 0, cost: {}, door: true },
  'C': { name: '보물상자', def: 0, avo: 0, cost: ALL1, chest: true },
  'V': { name: '마을', def: 0, avo: 10, cost: ALL1, village: true },
  'H': { name: '민가', def: 0, avo: 0, cost: { fly: 1 } },
  'F': { name: '요새', def: 2, avo: 20, heal: 20, cost: { foot: 2, armor: 2, horse: 2, fly: 2 } },
  'G': { name: '성문', def: 3, avo: 20, heal: 10, cost: ALL1 },
  'K': { name: '왕좌', def: 3, avo: 20, heal: 10, cost: ALL1 },
  'S': { name: '계단', def: 0, avo: 0, cost: ALL1 },
  'x': { name: '절벽', def: 0, avo: 0, cost: { fly: 1 } },
  'r': { name: '폐허', def: 0, avo: 10, cost: { foot: 2, armor: 2, horse: 3, fly: 1 } },
  'f': { name: '울타리', def: 0, avo: 0, cost: { fly: 1 } },
  'a': { name: '제단', def: 1, avo: 10, cost: ALL1 },
  'P': { name: '감방', def: 0, avo: 0, cost: ALL1 },
};

// 雪地主题：雪原拖慢重甲和骑兵
const SNOW = {
  '.': { name: '설원', def: 0, avo: 0, cost: { foot: 1, armor: 2, horse: 2, fly: 1 } },
  ',': { name: '설원', def: 0, avo: 0, cost: { foot: 1, armor: 2, horse: 2, fly: 1 } },
  'T': { name: '눈 숲', def: 1, avo: 20, cost: { fly: 1 }, forest: true },
  '~': { name: '언 강', def: 0, avo: 0, cost: { fly: 1 } },
};

export function terrainOf(ch, theme) {
  if (theme === 'snow' && SNOW[ch]) return SNOW[ch];
  return TERRAIN[ch] || TERRAIN['.'];
}

// 门打开、村庄焚毁后地形字符的变化
export const OPENED = { D: '+', C: 'C', V: 'r' };
