/* 言語辞書：[日本語, 한국어, English]  ※HTML内の日本語をキーに置き換えます */
const D = [
['つま先は軽く、一日は満ちたりて。','발끝은 가볍게, 하루는 알차게.','Light on your toes, full of day.'],
['ベッドの上で、<br>時間が溶けていく朝に。','침대 위에서<br>시간이 녹아내리는 아침에.','Mornings that melt<br>away in bed.'],
['無気力感','무기력감','Helplessness'],
['一人で暮らすほど、何をしても同じ気がして、日常への関心が薄れていく。','혼자 지내다 보면 무엇을 해도 똑같다는 생각에 일상에 대한 관심이 옅어진다.','Living alone, nothing seems to matter, and interest in daily life fades.'],
['きっかけがない','계기가 없다','No trigger'],
['起きる理由がないまま、無意識にスマホへ。体を動かす動機が生まれない。','일어날 이유 없이 무의식적으로 스마트폰에 손이 간다. 몸을 움직일 동기가 생기지 않는다.','With no reason to get up, we drift to our phones. Nothing moves us.'],
['時間の浪費','시간의 낭비','Wasted time'],
['一日中ベッドで過ごした夜、「何もできなかった」という後悔だけが残る。','하루 종일 침대에서 보낸 밤, ‘아무것도 못 했다’는 후회만 남는다.','After a day in bed, only the regret of “doing nothing” remains.'],
['ベッドで起きる <em>Nudge</em> になるブランド。','침대에서 일어나게 하는 <em>Nudge</em>가 되는 브랜드.','A brand that becomes the <em>Nudge</em> out of bed.'],
['意志の力ではなく、空間の“感覚”でそっと背中を押す。<br>無理に起こさず、自然に動きたくなる——それが Three. Fourteen のマットです。','의지력이 아니라 공간의 ‘감각’으로 살며시 등을 밀어줍니다.<br>억지로 깨우지 않고, 자연스럽게 움직이고 싶어지게. 그것이 Three. Fourteen의 매트입니다.','Not willpower, but the sensations of a space gently nudge you.<br>No forced wake-ups—you simply want to move. That is the Three. Fourteen mat.'],
['<span>3</span> のステップで、<br><span>14</span> 時間を取り戻す。','<span>3</span>단계로,<br><span>14</span>시간을 되찾다.','Win back <span>14</span> hours<br>in <span>3</span> steps.'],
['感覚的な移動','감각적 이동','Sensory movement'],
['足裏に触れるやわらかさが、最初の一歩を誘う。','발바닥에 닿는 부드러움이 첫걸음을 이끈다.','Softness under your feet invites the first step.'],
['行動の点灯','행동의 점등','Action switches on'],
['脳に静かにスイッチが入り、「起きてみようか」が生まれる。','뇌에 조용히 스위치가 켜지고 ‘일어나 볼까’가 생겨난다.','A quiet switch flips in the brain: “maybe I’ll get up.”'],
['日常の色彩化','일상의 색채화','Colouring the day'],
['無彩色だった朝が、色を取り戻していく。','무채색이던 아침이 색을 되찾는다.','A greyscale morning regains its colour.'],
['14時間 ＝ 睡眠を除いた一日の活動時間','14시간 ＝ 수면을 뺀 하루의 활동 시간','14 hours = the waking hours of a day'],
['驚かせて起こすか、<br>心地よさで目覚めるか。','놀라게 해서 깨울까,<br>편안함으로 깨어날까.','Startled awake,<br>or woken by comfort?'],
['音のアラーム','소리 알람','Sound alarm'],
['足裏からの目覚め','발바닥으로 깨어나기','Waking through your soles'],
['音は“危険信号”になる','소리는 ‘위험 신호’가 된다','Sound becomes a “danger signal”'],
['突然の大音量は交感神経を急に高め、心拍や血圧、ストレスホルモンを押し上げるとされ、起床直後のだるさ（睡眠慣性）の一因になります。','갑작스러운 큰 소리는 교감신경을 급격히 높여 심박·혈압·스트레스 호르몬을 끌어올리고, 기상 직후의 나른함(수면 관성)의 한 원인이 된다고 알려져 있습니다.','A sudden loud noise is known to spike the sympathetic nervous system—raising heart rate, blood pressure and stress hormones—and adds to morning grogginess (sleep inertia).'],
['足裏は覚醒のセンサー','발바닥은 각성 센서','Soles are wake-up sensors'],
['足裏には触覚センサーが高密度に集まり、適度な圧や凹凸が脳の覚醒ネットワーク（ARAS）をおだやかに活性化すると知られています。','발바닥에는 촉각 수용기가 밀집해 있어, 적당한 압력과 요철이 뇌의 각성 네트워크(ARAS)를 부드럽게 깨운다고 알려져 있습니다.','Soles are packed with touch receptors; gentle pressure and texture are known to softly activate the brain’s arousal network (ARAS).'],
['冷たい床を、やわらかく緩衝','차가운 바닥을 부드럽게 완충','Cushioning the cold floor'],
['起床直後の冷覚刺激は交感神経を緊張させます。ベロア・ウール等の素材が、睡眠から活動への橋渡しになります。','기상 직후의 냉각 자극은 교감신경을 긴장시킵니다. 벨벳·울 같은 소재가 수면에서 활동으로 이어주는 다리가 됩니다.','Cold floors right after waking tense the sympathetic nerves. Velvet and wool bridge sleep and activity.'],
['C触覚線維と心の安定','C촉각 섬유와 마음의 안정','C-tactile fibres and calm'],
['やわらかく温かい刺激をゆっくり感じ取る神経が、安心感を伝えます。質感が“感情のクッション”に。','부드럽고 따뜻한 자극을 천천히 느끼는 신경이 안도감을 전합니다. 질감이 ‘감정의 쿠션’이 됩니다.','Nerves that sense slow, warm, soft touch convey reassurance. Texture becomes an “emotional cushion”.'],
['※ デザインの考え方であり、医療効果を保証するものではありません。','※ 디자인의 관점이며, 의학적 효과를 보증하는 것은 아닙니다.','* A design perspective; no medical effect is guaranteed.'],
['最初の“感覚のナッジ”。','첫 번째 ‘감각의 넛지’.','The first “sensory nudge”.'],
['パンチニードルと手作業で仕立てた、ひとつのマットに複数の質感。足が床に触れた瞬間、体を気持ちよく目覚めさせる「覚醒スイッチ」になります。','펀치니들과 손작업으로 완성한 하나의 매트, 여러 가지 질감. 발이 바닥에 닿는 순간 몸을 기분 좋게 깨우는 ‘각성 스위치’가 됩니다.','One mat, many textures—made with punch needle and hand work. The moment your foot lands, it becomes an “arousal switch” that wakes the body pleasantly.'],
['写真上の ● をタップして質感を見る','사진 위 ●를 눌러 질감 보기','Tap ● on the photo to feel the textures'],
['#D1B4BC<br>夜明けの薄紅','#D1B4BC<br>새벽의 옅은 분홍','#D1B4BC<br>Pale dawn rose'],
['#44552D<br>朝の草地','#44552D<br>아침의 풀밭','#44552D<br>Morning meadow'],
['Film を見る','Film 보기','Watch the film'],
/* 以下は JS から使う文 */
['踏んでみて','밟아 보세요','Step on it'],
['3回、足を置いてみてください。','세 번, 발을 내디뎌 보세요.','Place your foot down three times.'],
['まずは、足裏でやわらかさを感じて。','발바닥으로 부드러움을 느껴 보세요.','Feel the softness through your soles.'],
['スイッチが入りました。','스위치가 켜졌어요.','The switch is on.'],
['おはよう。','좋은 아침.','Good morning.'],
['今日の14時間が、はじまります。（もう一度で最初から）','오늘의 14시간이 시작됩니다. (한 번 더 누르면 처음부터)','Your 14 hours begin. (Tap again to restart)'],
['突然の大音量。体は「危険」と受け取り、心拍は跳ね上がる。起きた直後から、どっと疲れた気分に。','갑작스러운 큰 소리. 몸은 ‘위험’으로 받아들이고 심박이 치솟는다. 일어나자마자 피곤하다.','A sudden blast. The body reads it as danger and the heart rate spikes—you wake already tired.'],
['つま先に触れる、やわらかな質感。心拍はなだらかに上がり、気づけば自然に目が覚めている。','발끝에 닿는 부드러운 질감. 심박은 완만하게 오르고, 어느새 자연스럽게 눈이 떠진다.','Soft texture under your toes. The heart rate rises gently, and you find yourself awake.'],
['ベルベット：上から押すと、しっとり沈むやさしい圧。','벨벳: 누르면 촉촉하게 가라앉는 다정한 압력.','Velvet: a tender pressure that sinks in softly.'],
['コイア：ざらりとした繊維が、足裏をほどよく刺激。','코이어: 까슬한 섬유가 발바닥을 적당히 자극해요.','Coir: coarse fibres give the soles a pleasant nudge.'],
['ウールボール：ぎゅっと握るようなスクイーズ感。','울볼: 꼭 쥐는 듯한 스퀴즈 느낌.','Wool Ball: a squeezable, hand-clasp feel.']
];
const IDX = { ja: 0, ko: 1, en: 2 };
const MAP = new Map(D.map(r => [r[0], r]));
let lang = 'ko';
try { lang = localStorage.getItem('lang') || 'ko'; } catch (e) {}
const t = ja => (MAP.get(ja) || [ja, ja, ja])[IDX[lang]];

const targets = [];
document.querySelectorAll('body *').forEach(el => {
  const k = el.innerHTML.trim();
  if (MAP.has(k)) { el.dataset.ja = k; targets.push(el); }
});
function setLang(l) {
  lang = l;
  try { localStorage.setItem('lang', l); } catch (e) {}
  document.documentElement.lang = l;
  targets.forEach(el => el.innerHTML = t(el.dataset.ja));
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  document.dispatchEvent(new Event('langchange'));
}
document.querySelectorAll('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
