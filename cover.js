// Draws the picture that WhatsApp, Facebook and Messenger show with the link.
window.drawCover = async (D, W) => {
  const bn = D.lang === 'bn', t = o => (o && (o[D.lang] || o.en || o.bn)) || '', w = k => (D.ui && D.ui[D.lang] && D.ui[D.lang][k]) || W[D.lang][k];
  const c = document.createElement('canvas'), x = c.getContext('2d'), im = new Image(); c.width = 1200; c.height = 630; im.src = 'assets/cover-base.jpg'; await im.decode();
  const names = [t(D.groom.short), t(D.bride.short)].map(s => s.trim()), S = bn ? 'Galada' : 'Alex', H = bn ? 'NotoBn' : 'Cinzel', and = bn ? 'ও' : '&';
  const e = (D.events || []).filter(e => e.on && e.date), m = e.find(e => e.id === D.main) || e[0]; let date = '';
  if (m) { const [y, mo, d] = m.date.split('-').map(Number); date = new Intl.DateTimeFormat(bn ? 'bn-BD' : 'en-GB', {timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric'}).format(new Date(Date.UTC(y, mo - 1, d))); if (!bn) date = date.toUpperCase(); }
  await Promise.all([[`100px ${S}`, names.join('') + and], [`600 24px ${H}`, w('inv') + date], ['italic 500 40px Cormorant', '&']].map(([f, s]) => document.fonts.load(f, s || 'A')));
  x.drawImage(im, 0, 0, 1200, 630); x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const put = (s, y, font, col, max, sp) => { if ('letterSpacing' in x) x.letterSpacing = sp || '0px'; x.font = font; x.fillStyle = col; x.fillText(s, 600, y, max); };
  // the names stay inside the middle square, because some apps crop the picture to a square
  let size = bn ? 100 : 128; for (const s of names) { x.font = `${size}px ${S}`; const v = x.measureText(s).width; if (v > 500) size = Math.max(56, size * 500 / v); }
  put(bn ? w('inv') : w('inv').toUpperCase(), 150, `600 ${bn ? 25 : 20}px ${H}`, '#6b4a3c', 540, bn ? '0px' : '3px');
  x.shadowColor = '#fff3df'; x.shadowBlur = 14; const line = (s, y) => { put(s, y, `${size}px ${S}`, '#4b1c27', 540); if (!bn) { x.strokeStyle = '#4b1c27'; x.lineWidth = 1.4; x.strokeText(s, 600, y, 540); } };
  const k = size * .33; line(names[0], 236 + k); put(and, 322 + (bn ? 6 : 8), bn ? '34px Galada' : 'italic 500 42px Cormorant', '#96691f', 200); line(names[1], 392 + k);
  x.shadowColor = 'transparent';
  if (date) { x.strokeStyle = '#b08a4a'; x.lineWidth = 1.5; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(600 + s * 26, 480); x.lineTo(600 + s * 150, 480); x.stroke(); } x.fillStyle = '#b08a4a'; x.save(); x.translate(600, 480); x.rotate(Math.PI / 4); x.fillRect(-5, -5, 10, 10); x.restore(); put(date, 520, `600 ${bn ? 27 : 22}px ${H}`, '#6b4a3c', 520, bn ? '0px' : '3px'); }
  let q = .88, b; do { b = await new Promise(y => c.toBlob(y, 'image/jpeg', q)); q -= .08; } while (b.size > 290000 && q > .5); return b;
};
window.coverKey = D => JSON.stringify([3, D.lang, D.groom.short, D.bride.short, D.main, (D.events || []).map(e => [e.id, e.on, e.date]), D.ui && D.ui.en && D.ui.en.inv, D.ui && D.ui.bn && D.ui.bn.inv]);
