(() => {
'use strict';
const app = document.getElementById('app'), root = document.documentElement;
const PREVIEW = new URLSearchParams(location.search).has('preview') && window.parent !== window;
let D = window.INVITE, lang, opened = PREVIEW, audio = null, form = {}, auto = 0;
const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;
lang = D.lang;

const word = k => { const o = D.ui && D.ui[lang] && D.ui[lang][k]; return o || window.INVITE_UI[lang][k]; };
const EVENTS = ['mehndi', 'nikah'], list = () => D.events.filter(e => e.on && EVENTS.includes(e.id)), pick = l => l.find(e => e.id === D.main) || l.find(e => e.id === 'nikah') || l[0];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const raw = o => (o && (o[lang] || o.en || o.bn)) || '';
const t = o => esc(raw(o)), u = k => esc(word(k));
const dg = v => lang === 'bn' ? String(v).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]) : String(v);
const safeImg = s => PREVIEW && /^blob:/.test(s || '') ? s : /^(data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+|(?!\w+:|\/\/)[^"'<>]+)$/.test(s || '') ? s : '';
const safeUrl = s => /^https?:\/\//i.test(s || '') ? s : '';
const parts = e => (e.date || '').split('-').map(Number);
const wall = e => { const [y, m, d] = parts(e); return y ? new Date(Date.UTC(y, m - 1, d)) : null; };
const instant = e => e.date ? new Date(`${e.date}T${e.time || '00:00'}:00+06:00`) : null; // Bangladesh time
const fmt = (e, o) => { const w = wall(e); return w ? esc(new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-GB', {timeZone:'UTC', ...o}).format(w)) : ''; };
const time = e => {
  if (!e.time) return '';
  const [h, m] = e.time.split(':').map(Number), c = `${h % 12 || 12}:${String(m).padStart(2, '0')}`;
  if (lang === 'en') return `${c} ${h < 12 ? 'AM' : 'PM'}`;
  return `${h < 4 ? 'রাত' : h < 6 ? 'ভোর' : h < 12 ? 'সকাল' : h < 15 ? 'দুপুর' : h < 18 ? 'বিকাল' : h < 20 ? 'সন্ধ্যা' : 'রাত'} ${dg(c)}`;
};
const initial = o => { const s = raw(o).trim(); if (!s) return ''; return esc(window.Intl && Intl.Segmenter ? [...new Intl.Segmenter(lang).segment(s)][0].segment : [...s][0]); };
const div = '<img class="divider" src="assets/divider.webp" alt="">';
const head = (a, b) => `<div class="rv"><p class="eyebrow">${u(a)}</p><h2>${u(b)}</h2>${div}</div>`;

function calLink(e) {
  const s = instant(e); if (!s) return null;
  const z = d => d.toISOString().replace(/[-:]|\.\d{3}/g, ''), end = new Date(+s + 3 * 36e5);
  const title = `${raw(e.name)} – ${raw(D.groom.short)} & ${raw(D.bride.short)}`, loc = [raw(e.venue), raw(e.address)].filter(Boolean).join(', ');
  if (/iPhone|iPad|Macintosh/.test(navigator.userAgent)) {
    const q = v => v.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Invitation//EN','BEGIN:VEVENT',`UID:${e.id}-${z(s)}@invitation`,`DTSTAMP:${z(s)}`,`DTSTART:${z(s)}`,`DTEND:${z(end)}`,`SUMMARY:${q(title)}`,`LOCATION:${q(loc)}`,'END:VEVENT','END:VCALENDAR'].join('\r\n'));
  }
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({action:'TEMPLATE', text:title, dates:`${z(s)}/${z(end)}`, location:loc});
}
const calBtn = (e, k, c) => { const l = calLink(e); return l ? `<a class="btn ${c}" href="${esc(l)}" target="_blank" rel="noopener">${u(k)}</a>` : ''; };

function render() {
  root.lang = lang;
  const evs = list(), main = pick(evs);
  const and = lang === 'bn' ? 'ও' : '&amp;', g = t(D.groom.short), b = t(D.bride.short), mono = initial(D.groom.short) + initial(D.bride.short);
  const long = Math.max(raw(D.groom.short).length, raw(D.bride.short).length) > (lang === 'bn' ? 6 : 8) ? ' long' : '';
  document.title = `${raw(D.groom.short)} & ${raw(D.bride.short)}`;
  // both names share one size, so the two columns match
  const wide = [D.groom, D.bride].some(p => raw(p.full).split(/\s+/).some(w => w.length > 9)) ? ' class="long"' : '';
  const person = (p, img, role, of) => `<div><img src="assets/${img}.webp" alt=""><p class="eyebrow">${u(role)}</p><h3${wide}>${t(p.full).trim().split(/\s+/).join('<br>')}</h3><p class="it">${u(of)}</p><p>${t(p.father)}</p><p class="with">${raw(p.father) && raw(p.mother) ? and : ''}</p><p>${t(p.mother)}</p></div>`;
  const pics = ['lantern', 'nikah', 'couple'], hp = safeImg(D.couplePhoto);
  app.innerHTML = `
${opened ? '' : `<div id="cover"><canvas class="drape" aria-hidden="true"></canvas><div class="env"><div class="body"></div>
 <div class="flapwrap"><div class="flap"></div></div><img class="side" src="assets/side.webp" alt=""><img class="side r" src="assets/side.webp" alt="">
 <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" vector-effect="non-scaling-stroke"><path d="M0 0L50 47L100 0" stroke="#8c652c" stroke-width="5" vector-effect="non-scaling-stroke"/><path d="M0 0L50 47L100 0" stroke="#f3e2bd" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path d="M0 100L42 54M100 100L58 54" stroke="#f4e6c8" stroke-width="1.5" vector-effect="non-scaling-stroke"/></g></svg>
 <div class="envtext"><p class="eyebrow">${u('inv')}</p><p class="script">${g} ${and} ${b}</p><button class="btn" data-open>${u('tap')}</button></div>
 <button class="seal" data-open aria-label="${u('tap')}"><b>${mono}</b></button></div></div>`}
<main>
<section class="hero"><div class="scene"><img src="${hp ? esc(hp) : 'assets/scene.webp?v=2'}" alt="">${CALM || hp ? '' : '<video src="assets/scene.mp4?v=2" muted loop playsinline preload="auto" disablepictureinpicture tabindex="-1" aria-hidden="true"></video>'}</div><div class="in names"><div class="crest"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="46" fill="none" stroke="#a87a32" stroke-width="1.6"/><g fill="#b98f4a"><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(45.8 103.7) rotate(254)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(36.2 99.3) rotate(335)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(27.8 92.9) rotate(280)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(21.2 84.6) rotate(362)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(16.6 75.1) rotate(307)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(14.3 64.8) rotate(388)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(14.4 54.2) rotate(333)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(16.9 44.0) rotate(414)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(21.7 34.5) rotate(360)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(28.5 26.5) rotate(441)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(37.0 20.2) rotate(386)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(46.7 16.0) rotate(467)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(77.8 17.6) rotate(259)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(87.0 22.8) rotate(340)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(94.8 29.9) rotate(285)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(100.8 38.7) rotate(366)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(104.6 48.6) rotate(312)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(106.0 59.0) rotate(393)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(105.0 69.6) rotate(338)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(101.6 79.6) rotate(419)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(96.0 88.6) rotate(364)"/><path d="M0 0C-3-4-2.6-10 0-14C2.6-10 3-4 0 0Z" transform="translate(88.6 96.0) rotate(446)"/></g><g fill="#fbeedd" stroke="#a87a32" stroke-width="1"><path d="M60 118C50 114 49 104 52 100C56 102 58 105 60 109C62 105 64 102 68 100C71 104 70 114 60 118Z"/><path d="M60 118C55 112 56 103 60 99C64 103 65 112 60 118Z"/></g></svg><b>${initial(D.groom.short)}</b><b>${initial(D.bride.short)}</b></div><h1 class="script${long}">${g}</h1><p class="amp">${and}</p><p class="script${long}" role="heading" aria-level="1">${b}</p></div></section>
${D.verse.on ? `<section class="verse"><img src="assets/arch.webp" alt="">
 <div class="in rv"><p class="eyebrow">${u('bis')}</p><p class="bism" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>${div}<p class="it">${t(D.verse.text)}</p><p class="eyebrow">${t(D.verse.ref)}</p></div></section>` : ''}
<div class="vines">
${main ? `<section><div class="rv"><h2>${t(main.name)}</h2><p class="eyebrow">${u('save')}</p>
 ${main.date ? `<p class="script day">${fmt(main, {weekday:'long'})}</p><p class="num">${fmt(main, {day:'numeric'})}</p><p class="eyebrow">${fmt(main, {month:'long', year:'numeric'})}</p><p class="it" style="margin:4px 0 20px">${time(main)}</p>${calBtn(main, 'keep', '')}
 <div class="count" id="count">${['d','h','m','s'].map(k => `<div><b data-c="${k}">–</b><span>${u(k)}</span></div>`).join('')}</div>` : `<p class="it">${u('tba')}</p>`}</div></section>` : ''}
${D.letter.on ? `<section class="letter"><div class="frame rv">${['a','b','c','d'].map(k => `<img class="${k}" src="assets/corner.webp" alt="">`).join('')}<h2>${u('love')}</h2><p class="it">${t(D.letter.text)}</p><p class="script">${g} ${and} ${b}</p></div></section>` : ''}
<section><p class="eyebrow rv">${u('fam')}</p><div class="fam rv">${person(D.groom, 'groom', 'groom', 'son')}${person(D.bride, 'bride', 'bride', 'dau')}</div><p class="it rv">${t(D.request)}</p></section>
${D.story.on && D.story.items.length ? `<section>${head('began', 'story')}<div>${D.story.items.map((s, i) => { const p = safeImg(s.photo), a = pics[i % 3]; return `<article class="st rv"><div class="pic">${p ? `<img src="${esc(p)}" alt="">` : `<img class="${a === 'couple' ? '' : 'art'}" src="assets/${a}.webp${a === 'couple' ? '?v=2' : ''}" alt="">`}</div><div class="card">${s.year ? `<span class="yr">${esc(dg(s.year))}</span>` : ''}<h3>${t(s.title)}</h3><p class="it">${t(s.text)}</p><img class="spray" src="assets/spray.webp" alt=""></div></article>`; }).join('')}</div></section>` : ''}
${evs.length ? `<section>${head('join', 'cel')}${evs.map(e => `<article class="ev rv"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M2 99V22C2 12 32 12 50 1C68 12 98 12 98 22V99Z" fill="#fdf6e8" stroke="#bd8f42" stroke-width="4" vector-effect="non-scaling-stroke"/><path d="M5 97V23C5 15 34 14 50 4C66 14 95 15 95 23V97Z" fill="none" stroke="#d8b87d" vector-effect="non-scaling-stroke"/></svg>
 <img class="ic" src="assets/${e.id}.webp" alt=""><p class="eyebrow">${e.date ? `${fmt(e, {weekday:'long'})}${e.time ? ' · ' + time(e) : ''}` : u('tba')}</p><h3>${t(e.name)}</h3><p class="eyebrow">${fmt(e, {day:'numeric', month:'long', year:'numeric'})}</p><p class="v">${t(e.venue)}</p><p class="it">${t(e.address)}</p>
 ${safeUrl(e.map) ? `<a class="btn" href="${esc(e.map)}" target="_blank" rel="noopener">${u('dir')}</a>` : ''}${calBtn(e, 'cal', 'alt')}<img class="f" src="assets/spray.webp" alt=""><img class="f r" src="assets/spray.webp" alt=""></article>`).join('')}</section>` : ''}
${D.gift.on ? `<section class="gift">${head('grat', 'gift')}<svg class="rv" viewBox="0 0 130 120" aria-hidden="true"><path d="M16 52h98v62H16z" fill="#6f3b47"/><path d="M56 52h18v62H56z" fill="#c79a4b"/><path d="M60 52h5v62h-5z" fill="#f3dba0"/><g class="lid"><path d="M10 36h110v20H10z" fill="#87505b"/><path d="M56 36h18v20H56z" fill="#c79a4b"/><path d="M65 36C44 40 24 28 34 14S62 18 65 36C68 18 86 0 96 14S86 40 65 36Z" fill="#c79a4b" stroke="#8c652c" stroke-width="1.5"/><circle cx="65" cy="33" r="7" fill="#f3dba0" stroke="#8c652c"/></g></svg><p class="it rv">${t(D.gift.text)}</p></section>` : ''}
${D.rsvp.on ? `<section>${head('need', 'will')}${D.rsvp.deadline ? `<p class="it" style="margin-top:10px">${u('by')} ${fmt({date:D.rsvp.deadline}, {day:'numeric', month:'long', year:'numeric'})}</p>` : ''}
 <form class="rs rv" id="rsvp" novalidate><div class="mono"><span><b>${initial(D.groom.short)}</b><i>${and}</i><b>${initial(D.bride.short)}</b><img class="r1" src="assets/rose.webp" alt=""><img class="r2" src="assets/rose-w.webp" alt=""></span></div>
 <fieldset><legend>${u('reply')}</legend>${['yes','no'].map(k => `<label><input type="radio" name="reply" value="${k}">${u(k)}</label>`).join('')}</fieldset>
 ${D.rsvp.groomPhone && D.rsvp.bridePhone ? `<fieldset><legend>${u('to')}</legend>${['bf','gf'].map((k, i) => `<label><input type="radio" name="to" value="${k}"${i ? '' : ' checked'}>${u(k)}</label>`).join('')}</fieldset>` : ''}
 <label class="lb" for="rn">${u('name')}</label><input id="rn" type="text" name="name" maxlength="80" autocomplete="name" placeholder="${u('from')}">
 <label class="lb" for="rw">${u('wish')}</label><textarea id="rw" name="wish" rows="2" maxlength="500" placeholder="${u('wph')}"></textarea>
 <p class="err" role="alert"></p><button class="btn alt">${u('send')}</button><p class="note">${u('note')}</p></form></section>` : ''}
${D.wishes.length ? `<section>${head('from2', 'notes')}<div class="wishes" tabindex="0" role="region" aria-label="${u('notes')}">${D.wishes.map(w => `<div class="card"><p class="it">${esc(w.text)}</p><p class="script">${esc(w.name)}</p></div>`).join('')}</div></section>` : ''}
</div>
<section class="end"><img src="assets/arch.webp" alt=""><div class="in rv"><p class="it">${u('see')}</p><p class="script">${g} ${and} ${b}</p>${div}</div></section>
</main>
<div class="drift" aria-hidden="true">${Array.from({length: 6}, (_, i) => `<i style="left:${(i * 37 + 8) % 92}%;width:${9 + i % 4 * 2}px;height:${12 + i % 4 * 2}px;animation-duration:${9 + i * 5 % 8}s;animation-delay:-${(i * 2.3 % 13).toFixed(1)}s;--dx:${(i % 2 ? -1 : 1) * (30 + i * 11 % 50)}px"></i>`).join('')}</div>
<div class="tools"><button data-auto aria-label="${u('auto')}" aria-pressed="false"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="go" d="M10 3v12m-5-5l5 5 5-5"/><path class="st0" d="M7 4v12M13 4v12"/></svg></button>${song() ? `<button data-music aria-label="${u('music')}" aria-pressed="false"></button>` : ''}</div>`;
  document.body.classList.toggle('locked', !opened);
  app.querySelector('main').inert = !opened;
  observe(); tick(); musicIcon(); restore(); scene(); stage = opened ? null : drape(document.querySelector('#cover .drape'));
}
// the moving first page: shown once it really plays, paused when out of view
let sceneIO, verseIO;
function scene() {
  const v = app.querySelector('.scene video'), vs = app.querySelector('.verse'); if (sceneIO) sceneIO.disconnect();
  if (verseIO) verseIO.disconnect(); if (vs && 'IntersectionObserver' in window) { verseIO = new IntersectionObserver(e => vs.classList.toggle('live', e[e.length - 1].isIntersecting)); verseIO.observe(vs); }
  if (!v || !opened || document.getElementById('cover')) return; v.muted = true; v.defaultMuted = true;
  v.addEventListener('timeupdate', () => { if (v.currentTime > .05) v.classList.add('on'); }); const go = () => { const p = v.play(); if (p) p.catch(() => {}); };
  sceneIO = new IntersectionObserver(e => e[e.length - 1].isIntersecting ? go() : v.pause()); sceneIO.observe(v);
}
// the curtain: two lace panels that are gathered, tied back with flowers, then drawn aside
let stage = null;
function drape(cv) {
  if (!cv) return null;
  const load = n => { const i = new Image(); i.onload = () => { if (!from) paint(0); }; i.src = `assets/${n}.webp${n === 'scene' ? '?v=2' : ''}`; return i; };
  const x = cv.getContext('2d'); let from = 0, W = 0, H = 0;
  const lace = load('curtain'), top = load('valance'), rose = load('spray');
  const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v, ease = v => { v = clamp(v); return v * v * (3 - 2 * v); }, mix = (a, b, k) => a + (b - a) * k;
  const TIE = .46, N = 140;
  // one long, even motion: gathered to the tie, then on to the sides, never stopping half way
  const glide = v => { v = clamp(v); return v * v * v * (v * (v * 6 - 15) + 10); };
  function panel(t) {
    const p = (t - 2.3) / 4.6, q = glide((t - 5.6) / 3), edge = [];
    for (let i = 0; i <= N; i++) {
      const v = i / N, k = glide(p * 1.22 - (v - TIE) * (v - TIE) * .75); // the cloth away from the tie follows a little later
      const goal = v < TIE ? mix(.47, .085, ease(v / TIE) * .55 + v / TIE * .45) : mix(.085, .27, ease((v - TIE) / (1 - TIE)) * .6 + (v - TIE) / (1 - TIE) * .4);
      edge.push(mix(.535, goal, k) * W);
    }
    const shift = -q * W * .36, out = -W * .015 + shift, step = H / N;
    const outline = () => { x.moveTo(edge[0] + shift, 0); for (let i = 1; i < N; i++) x.quadraticCurveTo(edge[i] + shift, i * step, (edge[i] + edge[i + 1]) / 2 + shift, (i + .5) * step); x.lineTo(edge[N] + shift, H); };
    x.globalAlpha = 1 - glide((t - 7.3) / 1.3);
    if (lace.complete && lace.naturalWidth) {
      const sh = lace.naturalHeight / N;
      x.save(); x.beginPath(); outline(); x.lineTo(out, H); x.lineTo(out, 0); x.clip();
      for (let i = 0; i < N; i++) x.drawImage(lace, 0, i * sh, lace.naturalWidth, sh, out, i * step, Math.max(edge[i], edge[i + 1]) + shift - out + 1, step + 1);
      x.restore();
    }
    x.beginPath(); outline(); x.lineWidth = 9; x.strokeStyle = 'rgba(122,86,62,.10)'; x.stroke(); x.lineWidth = 2; x.strokeStyle = 'rgba(122,86,62,.34)'; x.stroke();
    const a = glide((p - .3) * 1.8) * x.globalAlpha;
    if (a) {
      const ty = TIE * H, tx = edge[Math.round(TIE * N)] + shift;
      x.globalAlpha = a; x.lineCap = 'round'; x.beginPath(); x.moveTo(out, ty - H * .022); x.quadraticCurveTo(tx * .5, ty + H * .022, tx + 3, ty);
      x.lineWidth = 6; x.strokeStyle = '#a57c3c'; x.stroke(); x.lineWidth = 2; x.strokeStyle = '#f0d9a0'; x.stroke();
      if (rose.complete && rose.naturalWidth) { const w = Math.min(W * .34, 150), h = w * rose.naturalHeight / rose.naturalWidth; x.drawImage(rose, tx - w * .62, ty - h * .5, w, h); }
    }
    x.globalAlpha = 1;
  }
  function paint(t) {
    W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return;
    const d = Math.min(devicePixelRatio || 1, 1.5); if (cv.width !== Math.round(W * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H);
    panel(t); x.save(); x.translate(W, 0); x.scale(-1, 1); panel(t); x.restore();
    // the upper drapes and chandelier sit exactly where the first page has them
    if (top.complete && top.naturalWidth) {
      const box = Math.min(Math.max(H, 600), 880), s = Math.max(W / 864, box / 1530), ox = (W - 864 * s) * .5, oy = (box - 1530 * s) * .62;
      x.drawImage(top, ox, oy, 864 * s, top.naturalHeight * s);
    }
  }
  paint(0);
  return {open() { from = performance.now(); const step = now => { if (!cv.isConnected) return; const t = (now - from) / 1000; paint(t); if (t < 8.8) requestAnimationFrame(step); }; requestAnimationFrame(step); }};
}
// petals fly out from a point on the screen
function burst(x, y, n = 16) {
  if (CALM) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i'), a = Math.random() * 6.28, d = 50 + Math.random() * 110; p.className = 'bit'; p.style.cssText = `left:${x}px;top:${y}px`; document.body.append(p);
    p.animate([{transform: 'translate(0,0) scale(.3)', opacity: 1}, {transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 40}px) rotate(${a * 90}deg)`, opacity: 1, offset: .4}, {transform: `translate(${Math.cos(a) * d * 1.3}px,${Math.sin(a) * d + 150}px) rotate(${a * 200}deg)`, opacity: 0}], {duration: 2200 + Math.random() * 1400, easing: 'ease-out'}).onfinish = () => p.remove();
  }
}
// the scroll button is only offered at the top, so it does not sit on the text
addEventListener('scroll', () => { const b = app.querySelector('[data-auto]'); if (b) b.classList.toggle('off', !auto && scrollY > innerHeight * .6); }, {passive: true});
const mid = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
// slow automatic scrolling, off as soon as the guest touches the page
function autoScroll(on) {
  cancelAnimationFrame(auto); auto = 0; const b = app.querySelector('[data-auto]'); if (b) { b.setAttribute('aria-pressed', !!on); if (!on) b.classList.toggle('off', scrollY > innerHeight * .6); } if (!on) return;
  let y = scrollY, last = 0;
  const step = n => {
    const d = Math.min(.05, last ? (n - last) / 1000 : 0); last = n; y += d * 70; scrollTo({top: y, behavior: 'instant'});
    if (y >= document.documentElement.scrollHeight - innerHeight) return autoScroll(false);
    auto = requestAnimationFrame(step);
  };
  auto = requestAnimationFrame(step);
}
['wheel', 'touchstart', 'keydown'].forEach(k => addEventListener(k, e => { if (auto && (k === 'wheel' || !(e.target.closest && e.target.closest('[data-auto]')))) autoScroll(false); }, {passive: true}));

let io;
function observe() {
  const els = app.querySelectorAll('.rv');
  if (PREVIEW || !('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in-view'));
  root.classList.add('js'); io && io.disconnect();
  io = new IntersectionObserver(a => a.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } }), {rootMargin:'0px 0px 12% 0px'});
  els.forEach(e => io.observe(e));
}
function tick() {
  const c = document.getElementById('count'); if (!c) return;
  const m = pick(list());
  let s = Math.max(0, Math.floor((instant(m) - Date.now()) / 1000));
  const v = {d:Math.floor(s / 86400), h:Math.floor(s / 3600) % 24, m:Math.floor(s / 60) % 60, s:s % 60};
  c.querySelectorAll('[data-c]').forEach(b => { b.textContent = dg(String(v[b.dataset.c]).padStart(2, '0')); });
}
setInterval(tick, 1000);
let fade = 0, resume = false;
// quiet while the guest is in another app or tab
document.addEventListener('visibilitychange', () => { if (!audio) return; if (document.hidden) { resume = !audio.paused; audio.pause(); } else if (resume) { resume = false; play(); } });
function musicIcon() {
  const b = app.querySelector('[data-music]'); if (!b) return;
  const on = !!audio && !audio.paused; b.setAttribute('aria-pressed', on);
  b.innerHTML = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 8v4h3l4 3V5L6 8z" fill="currentColor"/>${on ? '<path d="M13 7.5q2 2.500 0 5M15.500 5q4 5 0 10"/>' : '<path d="M13.500 8l4 4m0-4l-4 4"/>'}</svg>`;
}
const song = () => D.music === 'none' ? '' : safeImg(D.music || 'assets/music-1.mp3');
function play() {
  if (!song() || PREVIEW) return;
  if (!audio) { audio = new Audio(song()); audio.loop = true; ['play', 'pause', 'error'].forEach(e => audio.addEventListener(e, musicIcon)); }
  const full = Math.max(.1, Math.min(1, (+D.volume || 70) / 100)); audio.volume = 0;
  audio.play().catch(() => musicIcon());
  clearInterval(fade); fade = setInterval(() => { audio.volume = Math.min(full, audio.volume + full / 25); if (audio.volume >= full) clearInterval(fade); }, 100);
}
function keep() { const f = document.getElementById('rsvp'); if (f) form = Object.fromEntries(new FormData(f)); }
function restore() { const f = document.getElementById('rsvp'); if (f) for (const k in form) if (f.elements[k]) f.elements[k].value = form[k]; }
const phone = p => { const d = String(p || '').replace(/[০-৯]/g, c => '০১২৩৪৫৬৭৮৯'.indexOf(c)).replace(/\D/g, '').replace(/^00/, ''); return /^01\d{9}$/.test(d) ? '88' + d : d; };

app.addEventListener('click', e => {
  if (e.target.closest('[data-open]') && !opened) {
    opened = true; const c = document.getElementById('cover'); c.classList.add('open'); play(); scrollTo(0, 0);
    const quick = CALM, h = app.querySelector('.hero'); h.classList.add('wait'); burst(...mid(c.querySelector('.seal')), 12);
    let over = false; const done = () => { if (over) return; over = true; c.remove(); document.body.classList.remove('locked'); app.querySelector('main').inert = false; scene(); };
    setTimeout(() => h.classList.remove('wait'), quick ? 0 : 6700);
    if (!quick && stage) stage.open();
    setTimeout(done, quick ? 100 : 8700);
  } else if (e.target.closest('[data-auto]')) { autoScroll(!auto);
  } else if (e.target.closest('[data-music]')) { audio && !audio.paused ? audio.pause() : play(); }
});
app.addEventListener('submit', e => {
  e.preventDefault(); keep();
  const err = e.target.querySelector('.err'), to = form.to || (D.rsvp.bridePhone ? 'bf' : 'gf');
  if (!form.reply || !(form.name || '').trim()) { err.textContent = word('need1'); return; }
  const n = phone(to === 'gf' ? D.rsvp.groomPhone : D.rsvp.bridePhone);
  if (!n) { err.textContent = word('nophone'); return; }
  err.textContent = '';
  const msg = [`${raw(D.groom.short)} & ${raw(D.bride.short)}`, `${word('reply')}: ${word(form.reply)}`, `${word('name')}: ${form.name.trim()}`, (form.wish || '').trim()].filter(Boolean).join('\n');
  const url = `https://wa.me/${n}?text=${encodeURIComponent(msg)}`; if (!PREVIEW) location.href = url; else window.open(url, '_blank', 'noopener');
});
if (PREVIEW) addEventListener('message', e => {
  if (e.source !== window.parent || (e.origin !== location.origin && e.origin !== 'null')) return;
  if (e.data && e.data.invite) { D = e.data.invite; if (e.data.lang) lang = e.data.lang; const y = scrollY; keep(); render(); scrollTo(0, y); }
});
// get everything ready before the first tap, so nothing pops in later
(async () => {
  const pics = PREVIEW ? [] : ['curtain', 'valance', 'rose', 'rose-w', 'spray', 'seal', 'side', 'scene', 'vine', 'vine-r', 'arch', 'corner', 'spray', 'divider'].map(n => { const i = new Image(); i.src = `assets/${n}.webp${n === 'scene' ? '?v=2' : ''}`; return i.decode().catch(() => {}); });
  const fonts = document.fonts ? Promise.all((D.lang === 'bn' || lang === 'bn' ? ['17px NotoBn', '40px Galada', '20px Cinzel'] : ['19px Cormorant', '40px Alex', '20px Cinzel', '600 20px Cinzel']).map(f => document.fonts.load(f, lang === 'bn' ? 'কনে' : 'Ab').catch(() => {}))) : 0;
  await Promise.race([Promise.all([...pics.slice(0, 4), fonts]), new Promise(y => setTimeout(y, 6000))]);
  render(); if (!PREVIEW && song()) { audio = new Audio(); audio.preload = 'auto'; audio.src = song(); audio.loop = true; ['play', 'pause', 'error'].forEach(e => audio.addEventListener(e, musicIcon)); }
  if (PREVIEW) window.parent.postMessage('invite-ready', '*');
})();
})();
