// 武器与道具
// 武器：type 剑sword 枪lance 斧axe 弓bow 魔法tome 杖staff
// mt 威力、hit 命中、crit 必杀、wt 重量、rng [最小, 最大] 射程（杖的 'mag' 表示 魔力÷2）
// eff 特效：fly 飞行、armor 重甲、horse 骑马（威力×3）
// lock：专属角色
export const WEAPON_TYPES = { sword: '검', lance: '창', axe: '도끼', bow: '활', tome: '마법', staff: '지팡이' };

export const ITEMS = {
  // ---- 剑 ----
  iron_sword:   { name: '철검', type: 'sword', mt: 5, hit: 90, crit: 0, wt: 5, rng: [1, 1], price: 460, icon: 'sword_iron', desc: '쇠로 만든 검. 가볍고 다루기 쉽다.' },
  steel_sword:  { name: '강철검', type: 'sword', mt: 8, hit: 75, crit: 0, wt: 10, rng: [1, 2], reach: true, price: 800, icon: 'sword_steel', desc: '강철 검. 세지만 무겁다. 길어서 2칸까지 닿는다.' },
  killer_sword: { name: '살수검', type: 'sword', mt: 7, hit: 75, crit: 30, wt: 7, rng: [1, 1], price: 1300, icon: 'sword_killer', desc: '급소를 노리기 쉬운 검. 필살률이 높다.' },
  silver_sword: { name: '은검', type: 'sword', mt: 12, hit: 80, crit: 0, wt: 8, rng: [1, 2], reach: true, price: 1800, icon: 'sword_silver', desc: '은으로 벼린 명검. 길어서 2칸까지 닿는다.' },
  rapier:       { name: '대장간의 검', type: 'sword', mt: 6, hit: 95, crit: 10, wt: 3, rng: [1, 1], eff: ['armor', 'horse'], lock: 'elwin', price: 0, icon: 'sword_rapier', desc: '테오가 직접 두드려 만든 검. 중갑과 기병에 강하다. 테오 전용.' },
  holy_sword:   { name: '백록 성검', type: 'sword', mt: 13, hit: 90, crit: 10, wt: 6, rng: [1, 1], eff: ['armor', 'horse'], lock: 'elwin', bonus: { def: 3, res: 3 }, price: 0, icon: 'sword_holy', desc: '건국왕의 검. 들면 방어·마법방어 +3. 엘윈 전용.' },
  // ---- 枪 ----
  iron_lance:   { name: '철창', type: 'lance', mt: 7, hit: 80, crit: 0, wt: 8, rng: [1, 2], reach: true, price: 560, icon: 'lance_iron', desc: '쇠로 만든 긴 창. 2칸까지 닿는다.' },
  steel_lance:  { name: '강철창', type: 'lance', mt: 10, hit: 70, crit: 0, wt: 13, rng: [1, 2], reach: true, price: 900, icon: 'lance_steel', desc: '강철 창. 세지만 무겁다. 2칸까지 닿는다.' },
  javelin:      { name: '투창', type: 'lance', mt: 6, hit: 65, crit: 0, wt: 11, rng: [1, 2], price: 700, icon: 'lance_javelin', desc: '던질 수 있는 짧은 창. 거리 1~2.' },
  horseslayer:  { name: '참마창', type: 'lance', mt: 7, hit: 70, crit: 0, wt: 13, rng: [1, 2], reach: true, eff: ['horse'], price: 1100, icon: 'lance_horseslayer', desc: '기병에게 강한 긴 창. 2칸까지 닿는다.' },
  silver_lance: { name: '은창', type: 'lance', mt: 14, hit: 75, crit: 0, wt: 10, rng: [1, 2], reach: true, price: 2000, icon: 'lance_silver', desc: '은으로 벼린 명창. 2칸까지 닿는다.' },
  // ---- 斧 ----
  iron_axe:     { name: '철도끼', type: 'axe', mt: 8, hit: 75, crit: 0, wt: 10, rng: [1, 1], price: 400, icon: 'axe_iron', desc: '쇠로 만든 도끼.' },
  steel_axe:    { name: '강철도끼', type: 'axe', mt: 11, hit: 65, crit: 0, wt: 15, rng: [1, 1], price: 700, icon: 'axe_steel', desc: '강철 도끼. 세지만 무겁다.' },
  hand_axe:     { name: '손도끼', type: 'axe', mt: 7, hit: 60, crit: 0, wt: 12, rng: [1, 2], price: 650, icon: 'axe_hand', desc: '던질 수 있는 도끼. 거리 1~2.' },
  hammer:       { name: '파갑 망치', type: 'axe', mt: 10, hit: 55, crit: 0, wt: 15, rng: [1, 1], eff: ['armor'], price: 900, icon: 'axe_hammer', desc: '중갑에게 강한 전투 망치.' },
  // ---- 弓 ----
  iron_bow:     { name: '철궁', type: 'bow', mt: 6, hit: 85, crit: 0, wt: 5, rng: [2, 2], eff: ['fly'], price: 540, icon: 'bow_iron', desc: '쇠 활. 비행 적에게 강하다.' },
  steel_bow:    { name: '강철궁', type: 'bow', mt: 9, hit: 70, crit: 0, wt: 9, rng: [2, 2], eff: ['fly'], price: 900, icon: 'bow_steel', desc: '강철 활. 비행 적에게 강하다.' },
  longbow:      { name: '장궁', type: 'bow', mt: 5, hit: 65, crit: 0, wt: 10, rng: [2, 3], eff: ['fly'], price: 1500, icon: 'bow_long', desc: '거리 2~3의 긴 활. 비행 적에게 강하다.' },
  // ---- 魔法 ----
  fire:         { name: '화염', type: 'tome', magic: true, mt: 5, hit: 90, crit: 0, wt: 4, rng: [1, 2], price: 560, icon: 'tome_fire', spell: 'fire', desc: '불길을 부르는 마법서. 거리 1~2.' },
  thunder:      { name: '번개', type: 'tome', magic: true, mt: 8, hit: 80, crit: 5, wt: 6, rng: [1, 2], price: 900, icon: 'tome_thunder', spell: 'thunder', desc: '벼락을 부르는 마법서. 거리 1~2.' },
  dark:         { name: '암흑의 서', type: 'tome', magic: true, mt: 7, hit: 75, crit: 0, wt: 7, rng: [1, 2], price: 800, icon: 'tome_dark', spell: 'dark', desc: '암흑 마법이 적힌 금서. 거리 1~2.' },
  starlight:    { name: '별빛', type: 'tome', magic: true, mt: 11, hit: 85, crit: 5, wt: 5, rng: [1, 2], lock: 'mira', price: 0, icon: 'tome_light', spell: 'light', desc: '궁정 마도사의 비전 마법. 미라 전용.' },
  // ---- 杖 ----
  heal_staff:   { name: '치유 지팡이', type: 'staff', heal: 10, hit: 100, wt: 0, rng: [1, 3], price: 600, icon: 'staff_heal', desc: '3칸 안의 동료 HP를 10 + 마력만큼 회복.' },
  mend_staff:   { name: '회복 지팡이', type: 'staff', heal: 20, hit: 100, wt: 0, rng: [1, 1], price: 1000, icon: 'staff_mend', desc: '옆의 동료 HP를 20 + 마력만큼 회복.' },
  physic_staff: { name: '원격 지팡이', type: 'staff', heal: 10, hit: 100, wt: 0, rng: [1, 'mag'], price: 1800, icon: 'staff_physic', desc: '먼 곳의 동료 치료. 거리 1~마력의 절반, 회복 10 + 마력.' },
  // 이솔의 약한 공격(시험값)
  staff_light:  { name: '지팡이 빛', type: 'tome', magic: true, mt: -2, hit: 85, crit: 0, wt: 0, rng: [1, 2], lock: 'serin', price: 0, icon: 'staff_heal', spell: 'light', desc: '지팡이 끝의 빛. 약하지만 2칸까지 닿는다. 이솔 전용.' },
  // ---- 道具 ----
  vulnerary:    { name: '상처약', type: 'item', uses: 3, heal: 10, price: 300, icon: 'vulnerary', desc: 'HP를 10 회복. 3번 쓸 수 있다.' },
  elixir:       { name: '영약', type: 'item', uses: 2, heal: 99, price: 1500, icon: 'elixir', desc: 'HP를 모두 회복. 2번 쓸 수 있다.' },
  door_key:     { name: '문 열쇠', type: 'item', uses: 1, key: 'door', price: 50, icon: 'door_key', desc: '문 하나를 연다.' },
  chest_key:    { name: '상자 열쇠', type: 'item', uses: 1, key: 'chest', price: 150, icon: 'chest_key', desc: '보물 상자 하나를 연다.' },
  seed_str:     { name: '힘의 씨앗', type: 'item', uses: 1, boost: { str: 2 }, price: 0, icon: 'seed_str', desc: '힘이 영구히 +2.' },
  seed_mag:     { name: '마력의 씨앗', type: 'item', uses: 1, boost: { mag: 2 }, price: 0, icon: 'seed_mag', desc: '마력이 영구히 +2.' },
  book_skl:     { name: '비전서', type: 'item', uses: 1, boost: { skl: 2 }, price: 0, icon: 'book_skl', desc: '기술이 영구히 +2.' },
  feather_spd:  { name: '질풍 깃털', type: 'item', uses: 1, boost: { spd: 2 }, price: 0, icon: 'feather_spd', desc: '속도가 영구히 +2.' },
  clover_lck:   { name: '네잎클로버', type: 'item', uses: 1, boost: { lck: 2 }, price: 0, icon: 'clover_lck', desc: '행운이 영구히 +2.' },
  shield_def:   { name: '수호 방패', type: 'item', uses: 1, boost: { def: 2 }, price: 0, icon: 'shield_def', desc: '방어가 영구히 +2.' },
  talisman_res: { name: '부적', type: 'item', uses: 1, boost: { res: 2 }, price: 0, icon: 'talisman_res', desc: '마법방어가 영구히 +2.' },
  robe_hp:      { name: '천사의 옷', type: 'item', uses: 1, boost: { hp: 7 }, price: 0, icon: 'robe_hp', desc: '최대 HP가 영구히 +7.' },
};

export function itemDef(id) { return ITEMS[id]; }
export function isWeapon(id) {
  const d = ITEMS[id];
  return !!d && d.type !== 'item' && d.type !== 'staff';
}
export function isStaff(id) { const d = ITEMS[id]; return !!d && d.type === 'staff'; }
export function makeItem(id, uses) {
  const d = ITEMS[id];
  if (!d) throw new Error('알 수 없는 물품 ' + id);
  return { id, uses: uses != null ? uses : (d.uses || 0) };
}
