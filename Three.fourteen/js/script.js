const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ナビ：スクロールで背景を付ける */
const nav = $('#nav');
addEventListener('scroll', () => document.body.style.setProperty('--p', (scrollY / (document.body.scrollHeight - innerHeight || 1)).toFixed(3)), { passive: true });
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > innerHeight * 0.8), { passive: true });

/* ヒーロー映像：ソースがあれば再生、なければ写真を表示 */
const vid = $('#heroVideo');
if (vid.querySelector('source')) vid.addEventListener('playing', () => vid.classList.add('has-video'));

/* ヒーローを少しスクロールしたら、すぐ下のセクションへ */
const next = $('#concept');
let lock = false;
const go = y => { lock = true; scrollTo({ top: y, behavior: 'smooth' }); setTimeout(() => lock = false, 1000); };
addEventListener('wheel', e => {
  if (lock) return e.preventDefault();
  const top = next.offsetTop - 40;
  if (e.deltaY > 0 && scrollY < top - 20 && scrollY < innerHeight) { e.preventDefault(); go(top); }
  else if (e.deltaY < 0 && scrollY > 0 && scrollY <= top + 60) { e.preventDefault(); go(0); }
}, { passive: false });
let ty = 0;
addEventListener('touchstart', e => ty = e.touches[0].clientY, { passive: true });
addEventListener('touchend', e => {
  const d = ty - e.changedTouches[0].clientY;
  if (!lock && d > 40 && scrollY < innerHeight * 0.5) go(next.offsetTop - 40);
});

/* スクロールで要素をふわっと表示 + 14時間リング */
const ringBar = $('#ringBar'), count = $('#count');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  if (e.target.classList.contains('ring')) {
    ringBar.style.strokeDashoffset = 540 * (1 - 14 / 24);
    let n = 0; const t = setInterval(() => { count.textContent = ++n; if (n >= 14) clearInterval(t); }, 130);
  }
  io.unobserve(e.target);
}), { threshold: .2 });
$$('.reveal').forEach(el => io.observe(el));

/* 目覚めシミュレーター */
const sim = $('#sim'), pA = $('#pAlarm'), pT = $('#pTouch'), txt = $('#simTxt');
const copy = {
  alarm: '突然の大音量。体は「危険」と受け取り、心拍は跳ね上がる。起きた直後から、どっと疲れた気分に。',
  touch: 'つま先に触れる、やわらかな質感。心拍はなだらかに上がり、気づけば自然に目が覚めている。'
};
function mode(m) {
  sim.dataset.mode = m;
  $$('button', sim).forEach(b => b.classList.toggle('on', b.dataset.m === m));
  [pA, pT].forEach(p => p.classList.remove('draw'));
  void sim.offsetWidth;
  (m === 'alarm' ? pA : pT).classList.add('draw');
  txt.textContent = t(copy[m]);
}
$$('button', sim).forEach(b => b.onclick = () => mode(b.dataset.m));
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { mode('touch'); o.disconnect(); } }, { threshold: .5 }).observe(sim);

/* マットの質感ホットスポット */
const tex = {
  velvet: ['Velvet', 'ベルベット：上から押すと、しっとり沈むやさしい圧。', 'images/tex-velvet.jpg'],
  coir: ['Coir', 'コイア：ざらりとした繊維が、足裏をほどよく刺激。', 'images/tex-coir.jpg'],
  wool: ['Wool Ball', 'ウールボール：ぎゅっと握るようなスクイーズ感。', 'images/tex-wool.jpg']
};
let curTex = 'velvet';
function paintTex() {
  const [n, tx, src] = tex[curTex];
  $$('.hot').forEach(x => x.classList.toggle('on', x.dataset.t === curTex));
  $('#texName').textContent = n; $('#texTxt').textContent = t(tx); $('#texImg').src = src;
}
$$('.hot').forEach(h => h.onclick = () => { curTex = h.dataset.t; paintTex(); });

/* 3歩で「おはよう」 */
const blob = $('#blob'), bt = $('#blobTxt'), msg = $('#stepMsg');
const stages = [['感覚的な移動', 'まずは、足裏でやわらかさを感じて。'], ['行動の点灯', 'スイッチが入りました。']];
let step = 0;
function paintStep() {
  blob.className = 'blob' + (step ? ' s' + step : '');
  bt.textContent = step === 0 ? t('踏んでみて') : step < 3 ? 'Step ' + step : t('おはよう。');
  msg.textContent = step === 0 ? t('3回、足を置いてみてください。') : step < 3 ? stages[step - 1].map(t).join(' — ') : t('今日の14時間が、はじまります。（もう一度で最初から）');
}
blob.addEventListener('pointerdown', e => {
  const r = document.createElement('div');
  r.className = 'ripple'; r.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;width:40px;height:40px`;
  document.body.append(r); setTimeout(() => r.remove(), 1300);
  step = step >= 3 ? 0 : step + 1;
  paintStep();
});

/* 言語切り替え時に動的な文も更新 */
document.addEventListener('langchange', () => {
  if (txt.textContent) txt.textContent = t(copy[sim.dataset.mode]);
  paintTex(); paintStep();
});
setLang(lang);
