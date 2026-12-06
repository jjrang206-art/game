// 职业表
// base：该职业 1 级通用基础值（敌军按等级自动成长时使用）
// growth：职业成长率（%）；角色升级时 = 职业成长 + 个人修正
// caps：职业能力上限；favored：职业专长（加点费用 1，其余 2）
// traits：职业特长（在 rules.js 中实现）
export const STATS = ['hp', 'str', 'mag', 'skl', 'spd', 'lck', 'def', 'res'];
export const STAT_NAMES = { hp: 'HP', str: '힘', mag: '마력', skl: '기술', spd: '속도', lck: '행운', def: '방어', res: '마법방어', mov: '이동' };

export const TRAITS = {
  leader:   { name: '통솔', desc: '주위 2칸 아군의 명중 +10, 회피 +5.' },
  charge:   { name: '돌격', desc: '4칸 이상 달리면 공격 +3.' },
  forest:   { name: '숲길', desc: '숲 이동 비용이 1, 숲에서 명중 +10.' },
  prayer:   { name: '기도', desc: '지팡이 회복량이 마력의 절반만큼 늘어난다.' },
  bulwark:  { name: '철벽', desc: '필살 무효, 받는 피해 -1.' },
  lockpick: { name: '자물쇠 따기', desc: '열쇠 없이 상자와 문을 연다. 회피 +10.' },
  scholar:  { name: '마도', desc: '마법 명중 +10, 필살 +5.' },
  sky:      { name: '비행', desc: '산과 물을 날아 넘지만 활에 약하다.' },
  armored:  { name: '중갑', desc: '갑옷 깨기 무기에 약하다.' },
  mounted:  { name: '기마', desc: '말 베기 무기에 약하다.' },
  noncombat:{ name: '민간인', desc: '공격할 수 없어 지켜 줘야 한다.' },
};

export const CLASSES = {
  lord: {
    name: '대장장이', moveType: 'foot', mov: 5, weapons: ['sword'], model: 'lord',
    base: { hp: 18, str: 5, mag: 1, skl: 6, spd: 7, lck: 5, def: 4, res: 2 },
    growth: { hp: 70, str: 40, mag: 5, skl: 45, spd: 45, lck: 40, def: 25, res: 20 },
    caps: { hp: 60, str: 20, mag: 12, skl: 22, spd: 22, lck: 25, def: 18, res: 16 },
    favored: ['str', 'skl', 'spd', 'lck'], traits: ['leader'],
    rec: ['spd', 'str', 'skl', 'def', 'hp'],
    desc: '밀밭 마을의 대장장이 조수. 공수가 고른 부대의 중심.',
  },
  cavalier: {
    name: '기사', moveType: 'horse', mov: 7, weapons: ['lance', 'sword'], model: 'cavalier',
    base: { hp: 20, str: 5, mag: 0, skl: 4, spd: 5, lck: 1, def: 5, res: 0 },
    growth: { hp: 70, str: 40, mag: 0, skl: 35, spd: 35, lck: 30, def: 30, res: 15 },
    caps: { hp: 60, str: 20, mag: 8, skl: 20, spd: 18, lck: 20, def: 20, res: 12 },
    favored: ['hp', 'str', 'def', 'skl'], traits: ['charge', 'mounted'],
    rec: ['str', 'def', 'spd', 'hp'],
    desc: '말을 타고 창과 검을 쓴다.',
  },
  hunter: {
    name: '사냥꾼', moveType: 'foot', mov: 5, weapons: ['bow'], model: 'hunter',
    base: { hp: 18, str: 5, mag: 0, skl: 6, spd: 5, lck: 2, def: 3, res: 1 },
    growth: { hp: 60, str: 40, mag: 0, skl: 50, spd: 40, lck: 35, def: 20, res: 15 },
    caps: { hp: 55, str: 18, mag: 8, skl: 24, spd: 20, lck: 22, def: 15, res: 12 },
    favored: ['str', 'skl', 'spd'], traits: ['forest'],
    rec: ['str', 'skl', 'spd', 'hp'],
    desc: '산의 사수. 원거리 전용, 비행 적에게 강하다.',
  },
  cleric: {
    name: '치유사', moveType: 'foot', mov: 5, weapons: ['staff', 'tome'], model: 'cleric',
    base: { hp: 16, str: 0, mag: 4, skl: 3, spd: 5, lck: 6, def: 1, res: 6 },
    growth: { hp: 50, str: 5, mag: 50, skl: 35, spd: 40, lck: 50, def: 10, res: 50 },
    caps: { hp: 50, str: 8, mag: 22, skl: 18, spd: 20, lck: 25, def: 12, res: 24 },
    favored: ['mag', 'spd', 'lck', 'res'], traits: ['prayer'],
    rec: ['mag', 'spd', 'hp', 'res'],
    desc: '떠돌이 치유사. 동료를 치료하고, 공격은 약하다.',
  },
  knight: {
    name: '중갑기사', moveType: 'armor', mov: 4, weapons: ['lance'], model: 'knight',
    base: { hp: 21, str: 6, mag: 0, skl: 3, spd: 1, lck: 0, def: 9, res: 0 },
    growth: { hp: 80, str: 45, mag: 0, skl: 30, spd: 15, lck: 25, def: 45, res: 10 },
    caps: { hp: 65, str: 22, mag: 6, skl: 18, spd: 12, lck: 18, def: 28, res: 12 },
    favored: ['hp', 'str', 'def'], traits: ['bulwark', 'armored'],
    rec: ['def', 'str', 'hp', 'spd'],
    desc: '단단하지만 마법에 약하다.',
  },
  thief: {
    name: '도적', moveType: 'foot', mov: 6, weapons: ['sword'], model: 'thief',
    base: { hp: 16, str: 3, mag: 0, skl: 5, spd: 8, lck: 3, def: 2, res: 1 },
    growth: { hp: 55, str: 30, mag: 5, skl: 50, spd: 60, lck: 45, def: 15, res: 20 },
    caps: { hp: 50, str: 16, mag: 8, skl: 24, spd: 25, lck: 25, def: 14, res: 14 },
    favored: ['skl', 'spd', 'lck'], traits: ['lockpick'],
    rec: ['spd', 'str', 'skl', 'lck'],
    desc: '날랜 도적. 열쇠 없이 상자와 문을 연다.',
  },
  mage: {
    name: '마법사', moveType: 'foot', mov: 5, weapons: ['tome'], model: 'mage',
    base: { hp: 16, str: 0, mag: 5, skl: 3, spd: 4, lck: 1, def: 1, res: 4 },
    growth: { hp: 50, str: 0, mag: 55, skl: 40, spd: 40, lck: 30, def: 10, res: 40 },
    caps: { hp: 50, str: 8, mag: 24, skl: 20, spd: 20, lck: 20, def: 12, res: 22 },
    favored: ['mag', 'skl', 'spd', 'res'], traits: ['scholar'],
    rec: ['mag', 'spd', 'skl', 'hp'],
    desc: '마법서를 쓰는 술사. 중갑 상대에 강하다.',
  },
  pegasus: {
    name: '천마기사', moveType: 'fly', mov: 7, weapons: ['lance'], model: 'pegasus',
    base: { hp: 16, str: 4, mag: 1, skl: 6, spd: 8, lck: 3, def: 3, res: 5 },
    growth: { hp: 55, str: 35, mag: 10, skl: 45, spd: 55, lck: 45, def: 15, res: 40 },
    caps: { hp: 52, str: 18, mag: 12, skl: 22, spd: 24, lck: 24, def: 14, res: 22 },
    favored: ['skl', 'spd', 'res', 'lck'], traits: ['sky'],
    rec: ['spd', 'str', 'skl', 'def'],
    desc: '천마 기사. 어디든 날지만 활에 약하다.',
  },
  // ---- 敌方职业 ----
  soldier: {
    name: '병사', moveType: 'foot', mov: 5, weapons: ['lance'], model: 'soldier',
    base: { hp: 20, str: 5, mag: 0, skl: 3, spd: 3, lck: 1, def: 4, res: 0 },
    growth: { hp: 70, str: 35, mag: 0, skl: 30, spd: 25, lck: 20, def: 25, res: 10 },
    caps: { hp: 60, str: 20, mag: 8, skl: 20, spd: 20, lck: 20, def: 20, res: 12 },
    favored: ['str', 'def'], traits: [], desc: '긴 창을 든 보병.',
  },
  fighter: {
    name: '전사', moveType: 'foot', mov: 5, weapons: ['axe'], model: 'fighter',
    base: { hp: 22, str: 6, mag: 0, skl: 2, spd: 4, lck: 0, def: 3, res: 0 },
    growth: { hp: 80, str: 50, mag: 0, skl: 30, spd: 30, lck: 20, def: 15, res: 5 },
    caps: { hp: 60, str: 22, mag: 6, skl: 18, spd: 18, lck: 18, def: 16, res: 10 },
    favored: ['hp', 'str'], traits: [], desc: '큰 도끼의 전사. 힘은 세나 명중이 낮다.',
  },
  mercenary: {
    name: '용병', moveType: 'foot', mov: 5, weapons: ['sword'], model: 'mercenary',
    base: { hp: 19, str: 5, mag: 0, skl: 7, spd: 7, lck: 2, def: 4, res: 0 },
    growth: { hp: 70, str: 40, mag: 0, skl: 45, spd: 40, lck: 25, def: 20, res: 15 },
    caps: { hp: 60, str: 20, mag: 8, skl: 22, spd: 22, lck: 20, def: 18, res: 14 },
    favored: ['skl', 'spd'], traits: [], desc: '검으로 먹고사는 용병.',
  },
  archer: {
    name: '궁병', moveType: 'foot', mov: 5, weapons: ['bow'], model: 'archer',
    base: { hp: 18, str: 5, mag: 0, skl: 5, spd: 4, lck: 1, def: 3, res: 0 },
    growth: { hp: 60, str: 40, mag: 0, skl: 45, spd: 35, lck: 25, def: 15, res: 15 },
    caps: { hp: 55, str: 18, mag: 8, skl: 22, spd: 20, lck: 20, def: 15, res: 12 },
    favored: ['skl'], traits: [], desc: '원거리 궁병. 붙은 적에게는 반격 못 한다.',
  },
  darkmage: {
    name: '암흑술사', moveType: 'foot', mov: 5, weapons: ['tome'], model: 'mage',
    base: { hp: 17, str: 0, mag: 5, skl: 3, spd: 3, lck: 0, def: 2, res: 5 },
    growth: { hp: 60, str: 0, mag: 50, skl: 35, spd: 30, lck: 20, def: 15, res: 40 },
    caps: { hp: 55, str: 8, mag: 22, skl: 18, spd: 18, lck: 18, def: 14, res: 22 },
    favored: ['mag', 'res'], traits: [], desc: '암흑 마법을 부리는 술사.',
  },
  priest: {
    name: '신관', moveType: 'foot', mov: 5, weapons: ['staff'], model: 'cleric',
    base: { hp: 16, str: 0, mag: 4, skl: 2, spd: 3, lck: 2, def: 1, res: 5 },
    growth: { hp: 50, str: 0, mag: 45, skl: 30, spd: 30, lck: 35, def: 10, res: 45 },
    caps: { hp: 50, str: 8, mag: 20, skl: 18, spd: 18, lck: 22, def: 12, res: 22 },
    favored: ['mag'], traits: [], desc: '적군을 치료하는 사제.',
  },
  wyvern: {
    name: '비룡기사', moveType: 'fly', mov: 7, weapons: ['axe', 'lance'], model: 'wyvern',
    base: { hp: 24, str: 7, mag: 0, skl: 4, spd: 5, lck: 0, def: 8, res: 0 },
    growth: { hp: 80, str: 45, mag: 0, skl: 35, spd: 30, lck: 20, def: 35, res: 5 },
    caps: { hp: 60, str: 22, mag: 6, skl: 20, spd: 18, lck: 18, def: 22, res: 10 },
    favored: ['str', 'def'], traits: ['sky'], desc: '비룡을 모는 북방 기사. 단단하지만 활에 약하다.',
  },
  general: {
    name: '장군', moveType: 'armor', mov: 4, weapons: ['axe', 'lance'], model: 'general',
    base: { hp: 28, str: 9, mag: 0, skl: 5, spd: 3, lck: 2, def: 12, res: 3 },
    growth: { hp: 85, str: 45, mag: 0, skl: 30, spd: 15, lck: 20, def: 40, res: 15 },
    caps: { hp: 65, str: 24, mag: 8, skl: 20, spd: 14, lck: 20, def: 30, res: 15 },
    favored: ['def'], traits: ['bulwark', 'armored'], desc: '백전노장의 중갑 장군.',
  },
  usurper: {
    name: '찬탈자', moveType: 'foot', mov: 5, weapons: ['sword', 'lance'], model: 'usurper',
    base: { hp: 40, str: 14, mag: 4, skl: 12, spd: 9, lck: 8, def: 12, res: 8 },
    growth: { hp: 80, str: 50, mag: 10, skl: 45, spd: 35, lck: 30, def: 40, res: 30 },
    caps: { hp: 70, str: 26, mag: 14, skl: 26, spd: 22, lck: 24, def: 26, res: 22 },
    favored: [], traits: [], desc: '왕을 죽이고 왕위를 빼앗은 검은 독수리 공작.',
  },
  civilian: {
    name: '촌장', moveType: 'foot', mov: 5, weapons: [], model: 'civilian',
    base: { hp: 18, str: 0, mag: 0, skl: 0, spd: 3, lck: 6, def: 2, res: 3 },
    growth: { hp: 0, str: 0, mag: 0, skl: 0, spd: 0, lck: 0, def: 0, res: 0 },
    caps: { hp: 30, str: 5, mag: 5, skl: 5, spd: 10, lck: 20, def: 10, res: 10 },
    favored: [], traits: ['noncombat'], desc: '돌시내 마을의 촌장.',
  },
};

export function hasTrait(unit, t) {
  const c = CLASSES[unit.cls];
  return !!(c && c.traits.includes(t));
}

// 敌方单位的职业名显示（例如敌方骑兵叫“骑兵”）
export const ENEMY_CLASS_NAMES = { cavalier: '기병', knight: '중갑병', pegasus: '천마기사', mage: '마도사', cleric: '신관' };
