// 1장 타는 밀밭
export default {
  ch1_pre: `
@chapter 제1장|타는 밀밭
@bg village_after
@music calm
@fadein
해설：해 질 무렵의 밀밭.
@show nia left
니아：오빠, 이거 새야. 아직 날개는 하나.
@show elwin right
테오：나머지 하나는?
니아：저녁 먹고.
@hide nia
@bg village_burning
@music tension
@sfx warn
해설：마을 쪽에서 종소리가 울리고 연기가 솟는다.
@show gord left
징발관：섭정 각하의 명이다. 곡식은 전부, 남은 것은 태운다.
테오(angry)：그건 우리 겨울이야.
징발관：그럼 겨울을 나지 마라.
@hide gord
@show serin left
이솔：지나가던 치유사예요. 다치면 제가 붙들게요. 혼자 가지 마세요.
테오(angry)：니아, 집에 들어가 있어.
@hide all
`,

  ch1_start: `
@bg map
@show gord left angry
징발관(angry)：창고부터 비워라. 대드는 집은 지붕째 태워!
징발병[soldier]：대장, 마을 사람들이 문을 걸어 잠갔습니다.
징발관：그럼 문째 태우면 되겠지.
@hide all
`,

  ch1_turn2: `
@bg map
마을 사람：불이야! 짐은 버리고 아이들부터 데리고 나와!
@show serin left
이솔：집 앞에서 "방문"하면 사람들을 먼저 피하게 할 수 있어요.
@hide all
`,

  ch1_garret: `
@bg map
@show glenn right
가렛：……여기까지다. 마을은 못 태우겠다.
@show elwin left angry
테오(angry)：방금까지 저놈들 편이었잖아.
가렛：그랬지. 그래서 저놈들이 어디를 칠지 안다.
@show serin farleft
이솔：같이 가요. 지금은 한 사람이 아쉬워요.
테오(angry)：허튼짓하면 가만 안 둬.
가렛：앞은 내가 막지. 뒤를 봐라.
@hide all
`,

  ch1_surrender: `
@bg map
징발병[soldier]：그만… 창은 여기 두고 갈게.
@show serin left
이솔：내려놓았으면 됐어요. 가세요.
징발병[soldier]：…빵 값은 꼭 갚으마.
@show elwin right
테오(angry)：우리 겨울을 태우러 온 놈 말을 왜 들어.
이솔：저는 들을래요.
@hide all
`,

  ch1_village_a: `
@bg map
마을 사람：이 약이라도 가져가. 다치면 너희가 먼저 써.
@show elwin left
테오：문 잠그고 뒷길로 피해요.
@hide all
`,

  ch1_village_b: `
@bg map
마을 사람：겨울에 쓰려고 모은 돈이야. 태워지느니 네가 써라.
@show elwin left
테오：꼭 갚을게요.
@hide all
`,

  ch1_village_c: `
@bg map
마을 사람：할아버지가 남긴 힘의 씨앗이야. 지금은 네게 더 필요해.
@show elwin left
테오：고마워요. 어서 숲으로 가요.
@hide all
`,

  ch1_boss: `
@bg map
징발관：명령서에 네 목숨값은 안 적혀 있다.
@hide all
`,

  ch1_boss_elwin: `
@bg map
@show gord right
@show elwin left
징발관(smile)：대장장이 꼬마가 검을 들었구나.
테오(angry)：우리 밀을 내려놔.
@hide all
`,

  ch1_boss_death: `
@bg map
징발관：나는…… 시키는 대로…… 장교님이 뒤에 오신다……
@hide all
`,

  ch1_post: `
@bg village_after
@music sad
@fadein
@show elwin left
테오：끝났어. 니아, 이제 나와도 돼.
해설：대답보다 먼저 말발굽 소리가 왔다.
@show hagen right
브란：징발대를 친 마을이다. 남김없이 태워라.
@hide hagen
@sfx burn
@bg village_burning
테오(surprise)：니아!
@bg village_after
해설：불이 꺼졌을 때, 테오의 손에는 날개가 하나뿐인 나무 새가 남아 있었다.
@show elwin left sad
테오(sad)：……저녁 먹고 깎는다며.
@show abbot right
해설：등지기 노인이 다가와 꺼질 듯한 등불을 내밀었다.
노인：이 불은 보내지 못한 사람 손에서만 탄다.
테오(angry)：난 불 같은 건 관심 없어.
노인：네가 찾는 장교는 북쪽으로 갔다. 이 불을 끄러.
@show serin farright
이솔：제 스승님이에요. ……저도 같이 갈게요.
@if alive:glenn
@hide abbot
@show glenn farleft
가렛：갈 데라곤 북쪽뿐이다. 방패 하나는 들어 주지.
@end
@hide all
@fadeout
`,
};
