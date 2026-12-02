const C = window.CHURCH;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const link = (label, href, cls) => { const n = el('a', cls, label); n.href = href; if (/^https?:/.test(href)) { n.target = '_blank'; n.rel = 'noopener'; } return n; };
const safeUrl = u => /^https:\/\//i.test(u || '') ? u : '';

/* header, menu, footer links */
const menu = $('#menu');
menu.onclick = () => { const o = document.body.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
$$('.year').forEach(n => n.textContent = new Date().getFullYear());
const links = { facebook: C.facebookPage, academyfb: C.academyFacebook, youtube: C.youtubeChannel, phone: 'tel:+' + C.phoneInternational, email: 'mailto:' + C.email, whatsapp: 'https://wa.me/' + C.phoneInternational };
$$('[data-link]').forEach(n => {
  const k = n.dataset.link;
  if (!links[k]) { n.hidden = true; return; }
  n.href = links[k];
  if (k === 'phone') n.textContent = C.phone;
  if (k === 'email') n.textContent = C.email;
});

/* church logo: uses assets/logo.png (or .jpg/.webp/.svg), or the link in content.js (logoUrl). Falls back to the built-in cross icon. */
(function () {
  const list = [];
  if (C.logoUrl) list.push(C.logoUrl);
  ['png', 'jpg', 'jpeg', 'webp', 'svg'].forEach(e => list.push(`assets/logo.${e}`));
  (function next(i) {
    if (i >= list.length) return $$('.brand').forEach(b => b.classList.add('nologo'));   /* no logo uploaded: show the built-in cross icon */
    const img = new Image();
    img.onload = () => {
      $$('.brand').forEach(b => {
        const old = $('svg', b); if (!old) return;
        const logo = el('img', 'logo'); logo.src = img.src; logo.alt = 'Kenya Redeemed Church logo';
        const wrap = el('span', 'logo3d'); wrap.style.setProperty('--logo', `url("${img.src}")`); wrap.append(logo);
        old.replaceWith(wrap);
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(hover: hover)').matches) {   /* gentle 3D tilt that follows the pointer */
          b.addEventListener('pointermove', ev => { const r = wrap.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5; wrap.style.transform = `rotateX(${Math.max(-25, Math.min(25, -y * 28))}deg) rotateY(${Math.max(-25, Math.min(25, x * 28))}deg)`; });
          b.addEventListener('pointerleave', () => wrap.style.transform = '');
        }
        if (C.logoHideText) { const t = $('span', b); if (t) t.hidden = true; }
      });
      const fav = $('link[rel="icon"]'); if (fav) { fav.removeAttribute('type'); fav.href = img.src; }
    };
    img.onerror = () => next(i + 1);
    img.src = list[i];
  })(0);
})();

/* WhatsApp icon on every WhatsApp button */
$$('a.btn[href*="wa.me"], button[value="whatsapp"], footer [data-link="whatsapp"]').forEach(n => { const i = el('span', 'wa-ico'); i.setAttribute('aria-hidden', 'true'); n.prepend(i); n.classList.add('has-wa'); });

/* photos: shows assets/photos/<name>.jpg when the file exists */
function tryImage(name, done, fail) {
  const ext = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
  const list = [];
  const custom = C.photoUrls && C.photoUrls[name];
  if (custom) list.push(custom);              /* your own link from content.js comes first */
  ext.forEach(e => list.push(`assets/photos/${name}.${e}`));
  (function next(i) {
    if (i >= list.length) return fail && fail();
    const img = new Image();
    img.onload = () => done(img); img.onerror = () => next(i + 1);
    img.src = list[i];
  })(0);
}
$$('[data-photo]').forEach(f => tryImage(f.dataset.photo, img => {
  img.alt = f.dataset.label; f.replaceChildren(img); f.classList.add('filled');
  if (f.classList.contains('portrait')) {
    const who = (C.leaderNames && C.leaderNames[f.dataset.photo]) || '';
    const role = f.dataset.label.replace(/\s+\d+$/, '');   /* "Senior Pastor 1" shows as "Senior Pastor" */
    const cap = el('figcaption');
    cap.textContent = who || role;   /* name only; the role shows only when no name is typed */
    f.append(cap);
  }
  if (f.classList.contains('zoom')) {
    f.tabIndex = 0; f.setAttribute('role', 'button');
    const open = () => {
      const big = el('img'); big.src = img.src; big.alt = img.alt;
      const own = C.photoCaptions && C.photoCaptions[f.dataset.photo];            /* your own caption for this photo */
      const text = own || (C.showPhotoCaptions === false ? '' : img.alt);          /* otherwise the default label, unless switched off */
      show(...(text ? [big, el('p', '', text)] : [big]));
    };
    f.onclick = open; f.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(); } };
  }
}, () => {
  if (C.showEmptyPhotoSlots || f.closest('.phero')) return;   /* page tops keep their icon */
  const box = f.parentElement; f.classList.add('gone');
  if (box.classList.contains('shots') && $$('.ph:not(.gone)', box).length === 0) (box.closest('.album') || box.closest('section')).hidden = true;
}));
const heroBox = $('[data-hero]');
if (heroBox) {
  /* cover: a video (assets/photos/home-hero.mp4 or .webm, best), else a picture or GIF (assets/home-hero.jpg/.png/.webp/.gif or a link in photoUrls) */
  const name = heroBox.dataset.hero, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const showPicture = () => tryImage(name, img => {
    heroBox.style.backgroundImage = `url("${img.src}")`; heroBox.classList.add('on');
    if (/\.gif(\?|$)/i.test(img.src)) heroBox.classList.add('gif');
  });
  const vids = still ? [] : [C.heroVideoUrl, `assets/photos/${name}.mp4`, `assets/photos/${name}.webm`, `assets/${name}.mp4`, `assets/${name}.webm`].filter(Boolean).map(u => /^https?:/.test(u) || !C.heroVersion ? u : u + '?v=' + encodeURIComponent(C.heroVersion));
  const hero = heroBox.closest('.hero'); if (hero && vids.length) hero.classList.add('vidwait');   /* no 3D scene flash while the video loads */
  (function nextVideo(i) {
    if (i >= vids.length) { if (hero) hero.classList.remove('vidwait'); return showPicture(); }
    const v = document.createElement('video');
    v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
    v.onloadeddata = () => { heroBox.replaceChildren(v); heroBox.classList.add('on', 'vid'); v.play().catch(() => {}); };
    v.onerror = () => nextVideo(i + 1);
    v.src = vids[i];
  })(0);
}

/* pop-up viewer */
const viewer = $('#viewer');
function show(...nodes) { $('#viewbody').replaceChildren(...nodes); viewer.showModal(); }
viewer.addEventListener('close', () => $('#viewbody').replaceChildren());
viewer.addEventListener('click', ev => { if (ev.target === viewer) viewer.close(); });

/* service times and next service, in Nairobi time (UTC+3) */
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const clock = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; };
const grid = $('#services');
/* one card per day: a day with two or more services lists them all in one "main service" card */
if (grid) [...new Set(C.services.map(s => s.day))].forEach(day => {
  const list = C.services.filter(s => s.day === day), c = el('article', 'card time');
  const when = s => `${clock(s.start)} – ${clock(s.end)}`;
  const today = new Date(Date.now() + 3 * 3600e3).getUTCDay() === day;   /* Nairobi time */
  if (today) c.classList.add('today');
  const medal = el('span', 'medal'); medal.setAttribute('aria-hidden', 'true');
  medal.innerHTML = { 0: '<svg viewBox="0 0 24 24"><path d="M12 3v18M6 9h12"/></svg>', 3: '<svg viewBox="0 0 24 24"><path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>', 5: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/></svg>' }[day] || '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  c.append(medal, el('span', 'day', today ? DAYS[day] + ' · Today' : DAYS[day]));
  if (list.length === 1) c.append(el('strong', '', when(list[0])), el('h3', '', list[0].name), el('p', '', list[0].text));
  else {
    c.classList.add('main-day'); c.append(el('h3', '', `${DAYS[day]} Main Service`));
    list.forEach(s => { const part = el('div', 'part'); part.append(el('h4', '', s.name), el('strong', '', when(s)), el('p', '', s.text)); c.append(part); });
  }
  grid.append(c);
});
function nextService() {
  const d = new Date(Date.now() + 3 * 3600e3), now = d.getUTCDay() * 1440 + d.getUTCHours() * 60 + d.getUTCMinutes();
  let best;
  for (const s of C.services) {
    const a = s.day * 1440 + mins(s.start), z = s.day * 1440 + mins(s.end);
    if (now >= a && now < z) return { s, on: true };
    const wait = (a - now + 10080) % 10080;
    if (!best || wait < best.wait) best = { s, wait };
  }
  return best;
}
const nextBox = $('#next');
function tick() {
  const n = nextService(); if (!nextBox || !n) return;
  const parts = [el('span', 'badge' + (n.on ? ' on' : ''), n.on ? 'Service time now' : 'Next service'), el('h2', '', n.s.name), el('p', '', `${DAYS[n.s.day]}, ${clock(n.s.start)} (Nairobi time)`)];
  if (!n.on) {
    const row = el('div', 'count');
    [[Math.floor(n.wait / 1440), 'days'], [Math.floor(n.wait % 1440 / 60), 'hours'], [n.wait % 60, 'minutes']].forEach(([v, l]) => { const b = el('div'); b.append(el('b', '', v), el('span', '', l)); row.append(b); });
    parts.push(row);
  }
  if (location.pathname.split('/').pop() !== 'live.html') parts.push(link(n.on ? 'Join live' : 'Open live page', 'live.html', 'btn primary'));
  nextBox.replaceChildren(...parts);
}
tick(); setInterval(tick, 30000);

/* video helpers */
const ytId = u => (String(u).match(/(?:youtu\.be\/|[?&]v=|\/live\/|\/embed\/|\/shorts\/)([\w-]{11})/) || [])[1];
const isFb = u => /^https:\/\/([\w-]+\.)?(facebook\.com|fb\.watch)\//i.test(u || '');
function frame(src, title) { const f = el('iframe'); f.src = src; f.title = title; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; return f; }
function embed(url, title) {
  const y = ytId(url);
  if (y) return frame('https://www.youtube.com/embed/' + y, title);
  if (isFb(url)) return frame('https://www.facebook.com/plugins/video.php?show_text=false&href=' + encodeURIComponent(url), title);
  return null;
}
const player = $('#player');
if (player) {
  const L = C.live, sources = [];
  //if (ytId(L.youtubeVideo)) sources.push(['YouTube', () => embed(L.youtubeVideo, 'Live service on YouTube')]);
  if (ytId(L.youtubeVideo)) sources.push(['YouTube', () => frame('https://www.youtube.com/embed/' + ytId(L.youtubeVideo) + (L.loop ? '?loop=1&playlist=' + ytId(L.youtubeVideo) : ''), 'Live service on YouTube')]);
  else if (/^UC[\w-]{22}$/.test(L.youtubeChannelId)) sources.push(['YouTube', () => frame('https://www.youtube.com/embed/live_stream?channel=' + L.youtubeChannelId, 'Live service on YouTube')]);
  if (isFb(L.facebookVideo)) sources.push(['Facebook', () => embed(L.facebookVideo, 'Live service on Facebook')]);
  /* the player shows from 30 minutes before a service until 1 hour after it ends (Nairobi time); the rest of the week visitors see a friendly message */
  const liveNow = () => {
    const d = new Date(Date.now() + 3 * 3600e3), now = d.getUTCDay() * 1440 + d.getUTCHours() * 60 + d.getUTCMinutes();
    return C.services.some(s => { const a = s.day * 1440 + mins(s.start), len = mins(s.end) - mins(s.start); return (now - (a - 30) + 10080) % 10080 < len + 90; });
  };
  let mode = '';
  const showPlayer = () => {
    mode = 'live';
    const screen = el('div', 'screen'), tabs = el('div', 'chips');
    const pick = i => { screen.replaceChildren(sources[i][1]()); $$('button', tabs).forEach((b, j) => b.setAttribute('aria-pressed', i === j)); };
    sources.forEach(([name], i) => { const b = el('button', 'chip', name); b.onclick = () => pick(i); tabs.append(b); });
    player.replaceChildren(screen, ...(sources.length > 1 ? [tabs] : [])); pick(0);
  };
  const showOffAir = () => {
    mode = 'off';
    const n = nextService(), off = el('div', 'offair'), screen = el('div', 'screen'), acts = el('div', 'row');
    const when = n ? `${n.s.name.includes(DAYS[n.s.day]) ? '' : DAYS[n.s.day] + ' '}${clock(n.s.start)}` : '';
    off.append(el('span', 'pulse'), el('h3', '', 'We are not live right now'),
      el('p', '', n ? `Next: ${n.s.name}, ${when} (Nairobi time). The video appears here when we go live.` : 'The video appears here when we go live.'));
    acts.append(link('Watch past messages', 'sermons.html', 'btn primary'));
    if (sources.length) { const b = el('button', 'btn ghost light', 'Already live? Show the video'); b.type = 'button'; b.onclick = showPlayer; acts.append(b); }
    off.append(acts); screen.append(off); player.replaceChildren(screen);
  };
  const refresh = () => { const want = sources.length && (L.alwaysShow || liveNow()) ? 'live' : 'off'; if (want !== mode) (want === 'live' ? showPlayer : showOffAir)(); };
  refresh(); setInterval(refresh, 60000);
}
$$('.watchlinks').forEach(box => {
  box.append(link('Watch on Facebook', C.live.facebookVideo || C.facebookPage, 'btn fb'));
  const yt = safeUrl(C.live.youtubeVideo) || safeUrl(C.youtubeChannel);
  if (yt) box.append(link('Watch on YouTube', yt, 'btn yt'));
  else { const s = el('span', 'btn off', 'YouTube link coming soon'); box.append(s); }
});

/* sermons */
const list = (C.sermons || []).filter(s => s && s.title && safeUrl(s.url));
const niceDate = d => { const x = new Date(d + 'T12:00:00'); return isNaN(x) ? '' : x.toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' }); };
function sermonCard(s) {
  const c = el('button', 'sermon'), thumb = el('div', 'thumb'), y = ytId(s.url);
  if (y) { const i = el('img'); i.src = `https://i.ytimg.com/vi/${y}/hqdefault.jpg`; i.alt = ''; i.loading = 'lazy'; thumb.append(i); }
  thumb.append(el('span', 'play'));
  c.append(thumb, el('h3', '', s.title), el('p', '', [s.speaker, niceDate(s.date), s.series].filter(Boolean).join(', ')));
  c.onclick = () => {
    const v = embed(s.url, s.title);
    if (!v) return window.open(s.url, '_blank', 'noopener');
    const box = el('div', 'screen'); box.append(v);
    show(box, el('h3', '', s.title), link('Open on ' + (y ? 'YouTube' : 'Facebook'), s.url, 'btn ghost'));
  };
  return c;
}
function drawSermons() {
  const q = ($('#q')?.value || '').toLowerCase(), series = $('#series')?.value || '';
  $$('.sermons').forEach(box => {
    const found = list.filter(s => `${s.title} ${s.speaker || ''}`.toLowerCase().includes(q) && (!series || s.series === series)).slice(0, +box.dataset.limit);
    box.replaceChildren(...found.map(sermonCard));
    if (!list.length) for (let i = 0; i < Math.min(+box.dataset.limit, 6); i++) {
      const c = el('article', 'sermon empty'), t = el('div', 'thumb'); t.append(el('span', 'play'));
      c.append(t, el('h3', '', 'Message coming soon'), el('p', '', 'Title, preacher and date')); box.append(c);
    }
    if ($('#none')) $('#none').hidden = !list.length || found.length > 0;
  });
}
if ($('#series')) {
  [...new Set(list.map(s => s.series).filter(Boolean))].forEach(s => $('#series').append(new Option(s, s)));
  $('#q').oninput = $('#series').onchange = drawSermons;
}
drawSermons();

/* copy buttons */
function copyBtn(value) {
  const b = el('button', 'btn ghost light', 'Copy');
  b.onclick = async () => { try { await navigator.clipboard.writeText(value); b.textContent = 'Copied'; } catch { b.textContent = 'Press and hold to copy'; } setTimeout(() => b.textContent = 'Copy', 2500); };
  return b;
}
function payRow(label, value) {
  const r = el('div', 'payrow'), t = el('div');
  t.append(el('span', '', label), el('strong', value ? '' : 'todo', value || 'To be added')); r.append(t);
  if (value) r.append(copyBtn(value));
  return r;
}
const card = $('#paycard');
if (card) {
  const G = C.giving;
  const draw = p => {
    card.replaceChildren(el('div', 'mlogo', 'Lipa na M-PESA'), payRow('Paybill business number', G.paybill), payRow('Account number', p.account));
    if (G.paybillName) card.append(payRow('Name you should see', G.paybillName));
    if (G.till) card.append(payRow('Buy Goods till number', G.till));
    if (!G.paybill) card.append(el('p', 'small', 'The Paybill is not yet listed. Call the church before sending money.'), link('Call ' + C.phone, 'tel:+' + C.phoneInternational, 'btn gold'));
    $('#mpSteps').replaceChildren(...['Open M-PESA and choose Lipa na M-PESA.', 'Choose Pay Bill.', `Business number: ${G.paybill || 'the church Paybill'}.`, `Account number: ${p.account}.`, 'Enter the amount.', `Check the name${G.paybillName ? ' reads ' + G.paybillName : ''}, then enter your PIN.`].map(t => el('li', '', t)));
    $$('#purposes button').forEach(b => b.setAttribute('aria-pressed', b.textContent === p.label));
  };
  G.purposes.forEach(p => { const b = el('button', 'chip', p.label); b.onclick = () => draw(p); $('#purposes').append(b); });
  draw(G.purposes[0]);
  const B = G.bank, bank = $('#bank');
  bank.append(el('h3', '', 'Bank transfer'));
  if (B.accountNumber) [['Bank', B.name], ['Branch', B.branch], ['Account name', B.accountName], ['Account number', B.accountNumber]].forEach(([k, v]) => v && bank.append(el('p', '', `${k}: ${v}`)));
  else bank.append(el('p', '', 'Bank details to be added. Ask the church office.'));
}
[['#academyPay', C.academyPaybill, 'Pay school fees'], ['#saccoPay', C.saccoPaybill, 'Pay SACCO contributions']].forEach(([id, v, t]) => {
  if ($(id) && v.paybill) { const d = el('div', 'paycard mini'); d.append(el('div', 'mlogo', t), payRow('Paybill business number', v.paybill), payRow('Account number', v.account)); $(id).append(d); }
});

/* filters */
$$('[data-filter]').forEach(b => b.onclick = () => {
  $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('.mcard[data-cat]').forEach(c => c.hidden = b.dataset.filter !== 'all' && c.dataset.cat !== b.dataset.filter);
});
function album(key) {
  if (!$(`[data-album="${CSS.escape(key)}"]`)) return;
  $$('[data-album]').forEach(x => x.setAttribute('aria-pressed', x.dataset.album === key));
  $$('.album').forEach(a => a.classList.toggle('off', key !== 'all' && a.id !== key));
}
$$('[data-album]').forEach(b => b.onclick = () => album(b.dataset.album));
if ($('.album') && location.hash) album(location.hash.slice(1));

/* enquiry forms: WhatsApp, or straight to the church inbox (no email app needed) when formEndpoint is set in content.js */
const direct = !!(C.formEndpoint && /^https:\/\//.test(C.formEndpoint));
if (direct) $$('form.enquiry button[value="email"]').forEach(b => b.textContent = 'Send to church');
$$('form.enquiry').forEach(f => f.addEventListener('submit', async ev => {
  ev.preventDefault();
  const via = ev.submitter?.value || 'email', subject = f.dataset.subject, status = $('.status', f);
  const text = [...new FormData(f)].filter(([k, v]) => k !== 'via' && v.trim()).map(([k, v]) => `${k.replace(' (optional)', '')}: ${v}`).join('\n');
  if (via === 'whatsapp') { window.open(`https://wa.me/${C.phoneInternational}?text=${encodeURIComponent(subject + '\n' + text)}`, '_blank', 'noopener'); status.textContent = 'Now press send in WhatsApp. If nothing opened, call ' + C.phone + '.'; return; }
  if (!direct) { location.href = `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`; status.textContent = `Now press send in your email app. If nothing opened, call ${C.phone}.`; return; }
  const data = new FormData(f); data.delete('via');
  data.append('subject', subject); data.append('from_name', 'Kenya Redeemed Church website'); data.append('botcheck', '');
  if (C.formAccessKey) data.append('access_key', C.formAccessKey);
  const btn = ev.submitter, label = btn.textContent; btn.disabled = true; btn.textContent = 'Sending...'; status.textContent = '';
  try {
    const r = await fetch(C.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.success === false || j.ok === false) throw new Error('failed');
    f.reset(); status.textContent = 'Thank you. Your message has been sent to the church. We will get back to you.';
  } catch { status.textContent = 'Sorry, we could not send that. Please use WhatsApp or call ' + C.phone + '.'; }
  btn.disabled = false; btn.textContent = label;
}));

/* back to top */
$('#totop')?.addEventListener('click', () => window.scrollTo({ top: 0 }));

/* 3D tilt on cards and tiles */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm && matchMedia('(hover: hover)').matches) $$('.card:not(.calc), .tile, a.mcard, .sermon, .feature').forEach(c => {
  c.addEventListener('pointermove', ev => {
    const r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-5px)`;
  });
  c.addEventListener('pointerleave', () => c.style.transform = '');
});

/* rotating 3D ministry ring */
const ring = $('#ring');
if (ring) {
  const faces = [...ring.children], N = faces.length, step = 360 / N;
  let at = 0, paused = calm, held = false;
  const turn = () => {
    const w = faces[0].offsetWidth, R = Math.round(w / 2 / Math.tan(Math.PI / N)) + 34, front = ((at % N) + N) % N;
    faces.forEach((f, i) => { f.style.transform = `rotateY(${i * step}deg) translateZ(${R}px)`; f.classList.toggle('back', i !== front); f.inert = i !== front; });
    ring.style.transform = `translateZ(${-R}px) rotateY(${-at * step}deg)`;
  };
  const stage = $('#stage'), pause = $('#pause');
  const label = () => { pause.textContent = paused ? 'Play' : 'Pause'; pause.setAttribute('aria-pressed', paused); };
  $('#prev').onclick = () => { at--; turn(); }; $('#next3d').onclick = () => { at++; turn(); };
  pause.onclick = () => { paused = !paused; label(); };
  const box = stage.parentElement;
  box.addEventListener('pointerenter', () => held = true); box.addEventListener('pointerleave', () => held = false);
  box.addEventListener('focusin', () => held = true); box.addEventListener('focusout', () => held = false);
  let sx = null;
  stage.addEventListener('pointerdown', ev => sx = ev.clientX);
  window.addEventListener('pointerup', ev => { if (sx !== null && Math.abs(ev.clientX - sx) > 40) { at += ev.clientX < sx ? 1 : -1; turn(); } sx = null; });
  window.addEventListener('resize', turn);
  setInterval(() => { if (!paused && !held && !document.hidden) { at++; turn(); } }, 3800);
  label(); turn();
}

/* welfare groups: switch in place, without scrolling */
const wtabs = $$('.wtab');
if (wtabs.length) {
  const choose = (tab, focus) => {
    wtabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).classList.toggle('on', on); });
    if (focus) tab.focus({ preventScroll: true });
  };
  wtabs.forEach((t, i) => {
    t.addEventListener('click', () => choose(t));
    t.addEventListener('keydown', ev => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
      if (step) { ev.preventDefault(); choose(wtabs[(i + step + wtabs.length) % wtabs.length], true); }
    });
  });
  const asked = wtabs.find(t => t.dataset.g === location.hash.slice(1));   /* welfare.html#vd opens VD */
  if (asked) choose(asked);
}

/* common questions: filled from content.js (questions); the written-in answers stay if none are listed */
$$('[data-faq]').forEach(box => {
  const items = ((C.questions || {})[box.dataset.faq] || []).filter(x => x && x.q && x.a);
  if (!items.length) return;
  box.replaceChildren(...items.map(x => { const d = el('details'), s = el('summary', '', x.q); d.append(s, el('p', '', x.a)); return d; }));
});

/* homecells: one card per homecell, from content.js (homecells) */
const cellBox = $('#homecells');
if (cellBox) (C.homecells || []).forEach((h, i) => {
  const c = el('article', 'cell c' + (i % 8)), top = el('div', 'celltop');
  top.append(el('span', 'cellno', String(i + 1)), el('h3', '', h.name || 'Homecell ' + (i + 1)));
  c.append(top);
  if (h.area) c.append(el('p', 'cellarea', h.area));
  const people = el('ul', 'leaders');
  (h.leaders || []).filter(Boolean).forEach(n => {
    const li = el('li'), ini = n.replace(/^(Pst|Eld|Rev|Dr|Mr|Mrs|Ms|Hon|Snr)\.?\s+/gi, '').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
    li.append(el('i', '', ini || '?'), el('span', '', n)); people.append(li);
  });
  c.append(el('small', '', (h.leaders || []).length > 1 ? 'Leaders' : 'Leader'), people);
  cellBox.append(c);
});
