// 서장 축제의 밤 + 막간(왕도 광장의 선포)
export default {
  prologue: `
# 서장 축제의 밤
@chapter 서장|축제의 밤
@bg festival
@music calm
@fadein
해설：비스트라 왕국, 추수 축제의 밤.
해설：왕이 농노령을 없앤 뒤 세 번째 가을. 왕도의 등불은 밤새 꺼지지 않고, 사람들은 제 밭의 밀을 위해 잔을 들었다.
@show aldric left smile
@show elwin right
에드릭 왕(smile)：엘윈, 또 잔치에서 빠져나왔느냐?
엘윈(smile)：잔치에는 술 권하는 귀족뿐인걸요. 차라리 난간에서 광장의 모닥불을 보겠어요.
에드릭 왕：……그것도 좋지. 저들의 얼굴을 많이 봐 두어라. 올해의 밀은 저들의 것이다.
해설：왕은 가볍게 기침을 하며 난간을 붙잡았다.
엘윈(surprise)：아버지? 손이 아주 차가워요.
에드릭 왕：늙으면 가을바람에도 이렇단다. ——엘윈, 내일 너에게 할 말이 있다.
에드릭 왕：진작 말해 주었어야 할 일이다.
엘윈：지금은 안 되나요?
에드릭 왕(smile)：오늘 밤은 축제다. 하룻밤만 더, 웃기만 하는 아버지로 있게 해 다오.
@hide all

# 발더의 건배
해설：연회장의 음악이 멈추었다. 왕국 원수 발더 공작이 잔을 들었다.
@show aldric farleft
@show elwin left
@show valder right smile
발더(smile)：여러분, 잔을 드시오. 우리의 왕을 위해——
발더：폐하의 자비를 위하여. 그 자비가 북방의 칼을 막아 주기를.
해설：귀족들은 서로의 얼굴만 보았다. 고개를 숙이고 마시는 이도, 비웃음을 감추는 이도 있었다.
에드릭 왕：……그대를 위해서도 들겠네, 발더. 그동안 왕국의 검은 그대 손에 있었지.
발더：그렇습니다, 폐하. 언제나 그랬지요.
@show glenn farright
글렌：……전하, 원수께서 오늘 많이 취하셨습니다.
엘윈：저 사람은 취해야 진심을 말하지.
@hide all
@fadeout
@music stop

# 한밤의 경종
@bg black
@fadein
@wait 40
@sfx warn
@shake 4
해설：한밤중. 종탑의 경종이 갑자기 울렸다.
@sfx door
@shake 8
해설：북쪽 성문이 안에서 열렸다. 검은 독수리 깃발과 노르드란의 늑대 깃발이 잠든 왕도로 밀려들었다.
@music tension
@show glenn right angry
@show elwin left surprise
글렌(angry)：전하! 안에서 성문을 열었습니다. 반란군이 벌써 내성에 들어왔습니다!
엘윈(surprise)：아버지는?!
글렌：폐하는 아직 왕좌의 방에——전하, 기다리십시오! 전하!
@hide all

# 왕좌의 방
@bg throne_fire
@music boss
@sfx fire
해설：왕좌의 방은 불길에 휩싸여 있었다. 엘윈이 문을 박차고 들어선 순간——
@sfx sword
@flash red
@shake 6
해설：발더의 검이 왕의 가슴을 꿰뚫었다.
@show elwin left surprise
@show valder right
엘윈(surprise)：아버지——!!
발더：마침 잘 오셨소, 왕자. 아버지가 작별 인사를 하려던 참이오.
@show aldric farright sad
에드릭 왕(sad)：발더…… 어째서……
발더：그런 눈으로 보지 마시오, 형님. 농노를 풀어 주고, 귀족의 영지를 깎고, 북방의 늑대에게 머리 숙여 화친을 빌었소.
발더：당신은 그것을 자비라 부르지만 나는 망국이라 부르오. 왕국이 당신 손에 죽기 전에 왕을 바꾸는 것뿐이오.
엘윈(angry)：발더——!
에드릭 왕(sad)：엘윈…… 오지 마라…… 가거라…… 살아남아라……
@sfx death
@hide aldric
해설：왕이 쓰러졌다. 머리에서 벗겨진 왕관이 불타는 휘장 속으로 굴러 들어갔다.
@sfx burn
@show glenn farleft angry
엘윈(angry)：놓아, 글렌! 아버지는 아직 살아 계셔——발더를 죽이겠어!
글렌：……전하, 용서하십시오.
해설：글렌은 왕자를 붙들어 왕좌의 방에서 끌어냈다.
발더：쫓아라. 날이 밝기 전에 시체를 보아야겠다.
@hide all
@fadeout

# 비밀 통로
@bg passage
@music tension
@fadein
해설：왕실 예배당의 제단 아래에는 성 밖으로 이어지는 오래된 비밀 통로가 있었다.
@show glenn left
@show serin right surprise
셀린(surprise)：글렌 대장님! 그리고…… 전하? 이마에서 피가 나요!
글렌：셀린 수녀? 어째서 여기에 있소?
셀린：예배당에 불이 나서 성물을 꺼내러 왔어요…… 저도 데려가 주세요. 상처를 치료할 수 있어요.
글렌：……바짝 따라오시오. 소리 내지 말고.
@show elwin farleft angry
엘윈(angry)：글렌, 돌아가! 돌아가라고 명령한다!
엘윈(angry)：내 아버지야! 너는 근위대장이고, 지키겠다고 맹세했잖아!
글렌：……예. 맹세했습니다.
엘윈(angry)：그럼 돌아가게 해 줘! 죽더라도 아버지 곁에서 죽겠어!
셀린(sad)：전하…… 폐하의 마지막 말씀은 "살아남아라"였어요.
엘윈(sad)：……
@hide all
@fadeout

# 숲속
@bg forest_night
@music sad
@fadein
해설：비밀 통로의 끝은 왕실 사냥터의 숲이었다.
@show glenn left
@show nora right surprise
노라(surprise)：나왔다! ——글렌 대장님? 그리고…… 엘윈? 어쩌다 이렇게 다쳤어?
글렌：노라. 아버지는?
노라：아버지가 성에서 종이 울리면 옛 우물가를 지키랬어요. 독수리 병사들을 따돌리러 가셨어요. ……곧 따라오실 거예요.
노라：말은 준비했어요. 숲길은 제가 잘 알아요. 날이 밝기 전에 동쪽 산에 들 수 있어요.
@hide all
@show elwin left sad
해설：엘윈은 뒤를 돌아보았다. 먼 왕도가 어둠 속에서 타오르며 하늘 절반을 붉게 물들였다.
엘윈(sad)：아버지……
엘윈(angry)：발더. 나는 반드시 돌아온다.
엘윈(angry)：내 손으로 아버지의 왕관을 되찾고, 오늘 밤 흘린 피를 한 방울까지 갚게 하겠다!
@hide all
@fadeout
@music stop
`,

  interlude_proclaim: `
# 막간 왕도 광장의 선포
@bg capital_square
@music enemy
@fadein
해설：이튿날 새벽, 왕도 광장. 그을린 깃대에 검은 독수리 깃발이 올랐다.
@show valder left
@show grimm right
발더：비스트라의 백성들이여. 어젯밤 우리는 왕을 잃었소.
발더：범인은 왕의 친아들, 엘윈 왕자요.
발더：그는 축제의 밤에 아버지를 죽이고 왕위를 노리다 실패하자 근위대장 글렌과 달아났소.
발더：역적의 목을 바치는 자에게는 상금 일만. 역적을 숨기는 자는 같은 죄로 다스리겠소.
해설：광장은 죽은 듯 조용했다. 고개를 떨군 이도, 몰래 주먹을 쥔 이도 있었다.
그림(smile)：말씀 한번 근사하군, 공작. 노르드란에 약속한 것은 잊지 마시오.
발더：드릴 것은 한 치도 줄이지 않겠소, 그림 장군. ——단, 그 아이가 죽어야 하오.
그림(smile)：그럼 내 서리 늑대들에게 왕자의 피 냄새를 맡게 하지.
@hide all
@fadeout
`,
};
