// 전사 유언(정통 모드) / 후퇴 대사(편한 모드) / 게임 오버
export default {
  death_glenn: `
@bg map
글렌(sad)：전하…… 이 늙은 신하가…… 먼저 갑니다……
글렌(sad)：돌아보지 마시고…… 앞으로…… 가십시오……
@hide all
`,

  retreat_glenn: `
@bg map
글렌：늙은 뼈가 말을 안 듣는군요…… 전하, 잠시 물러나겠습니다!
@hide all
`,

  death_nora: `
@bg map
노라(sad)：아버지…… 미안해요……
노라(sad)：이번에는…… 못 따라갈 것 같아요……
@hide all
`,

  retreat_nora: `
@bg map
노라：젠장, 다리에 화살을 맞았어…… 먼저 빠질게!
@hide all
`,

  death_serin: `
@bg map
이솔(sad)：미안해요…… 끝까지 붙들어 주지 못해서……
@hide all
`,

  retreat_serin: `
@bg map
이솔：손이 떨려서 더는 안 되겠어요. 잠깐 물러날게요!
@hide all
`,

  death_doran: `
@bg map
도란：이번에도…… 나는…… 비키지 않았습니다……
@hide all
`,

  retreat_doran: `
@bg map
도란：……방패가 갈라졌습니다. 먼저 물러납니다.
@hide all
`,

  death_sid: `
@bg map
시드(sad)：하…… 이번 장사는…… 크게 밑졌네……
시드(sad)：왕자…… 나한테 진 빚…… 꼭…… 갚아……
@hide all
`,

  retreat_sid: `
@bg map
시드：못 이기면 튄다——이게 내 특기야!
@hide all
`,

  death_mira: `
@bg map
미라(sad)：죄송해요…… 전하……
미라(sad)：아직…… 못 읽은 책이…… 많은데……
@hide all
`,

  retreat_mira: `
@bg map
미라：마력이 다 됐어요…… 저, 저는 뒤로 물러날게요!
@hide all
`,

  death_vera: `
@bg map
베라(sad)：서리 날개의 맹세…… 나는…… 지켰을까……
@hide all
`,

  retreat_vera: `
@bg map
베라：천마가 다쳤어! 먼저 전장에서 빠질게!
@hide all
`,

  gameover_elwin: `
@bg map
테오(sad)：니아…… 미안해……
@fadeout
@music stop
@bg black
@fadein
해설：테오가 쓰러졌다. 등불을 들 사람은 아직 오지 않았다.
`,

  gameover_martha: `
@bg map
마샤：얘들아…… 어서…… 동쪽으로…… 뛰어……
엘윈(surprise)：마샤——!
@fadeout
@music stop
@bg black
@fadein
해설：촌장이 쓰러졌다. 기둥을 잃은 피난민들은 뿔뿔이 흩어져 끝내 검은 강을 건너지 못했다.
`,
};
