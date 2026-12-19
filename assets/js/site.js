/* IRC Lab — renders the shared header, menus, search and footer, and every page from data.js.
   내용 수정은 data.js 에서 하세요. 이 파일은 화면 구성과 동작만 담당합니다. */
(() => {
  'use strict';
  const L = window.LAB;
  if (!L) return;
  const M = L.meta;
  const page = document.body.dataset.page || 'home';
  const root = document.documentElement;
  const RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ext = (href, html, cls) => `<a${cls ? ` class="${cls}"` : ''} href="${esc(href)}" target="_blank" rel="noopener">${html}</a>`;
  const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; return el; };
  const MON = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
  const when = p => `${p.m ? MON[p.m - 1] + ' ' : ''}${p.y}`;
  const chk = o => (M.showReviewTags && o.check) ? '<span class="chk">확인 필요</span>' : '';
  const PAST = L.past || L.alumni || [];
  const HL = new Set([...(L.highlight || []), L.pi && L.pi.nameKo, ...(L.members || []).flatMap(m => [m.nameEn, m.nameKo]), ...PAST.flatMap(m => [m.nameEn, m.nameKo])].filter(Boolean));
  const authors = a => (a || '').split(/,\s*/).filter(Boolean).map(n => HL.has(n.replace(/\*$/, '')) ? `<b>${esc(n)}</b>` : esc(n)).join(', ');
  const HANGUL = /[\uac00-\ud7a3]/;
  const whenP = p => HANGUL.test(p.v || '') ? `${p.y}년${p.m ? ` ${p.m}월` : ''}` : when(p);
  const ymd = d => String(d).replace(/-/g, '.');
  const ahead = d => { const [y, m] = String(d).split(/[.\-]/).map(Number), t = new Date(); return y > t.getFullYear() || (y === t.getFullYear() && (m || 1) > t.getMonth() + 1); };
  const term = t => { const [y, s] = String(t).split('-'); return s === '1' ? `Spring ${y}` : s === '2' ? `Fall ${y}` : t; };
  const doiUrl = d => 'https://doi.org/' + d;
  const lock = on => { root.style.overflow = on ? 'hidden' : ''; };
  const nid = i => 'news-' + ((L.news || []).length - i);
  const gmap = `https://www.google.com/maps/search/?api=1&query=${M.lat},${M.lng}`;
  const dec = s => { const [y, m] = String(s).split('.').map(Number); return y + ((m || 1) - 1) / 12; };
  const today = (() => { const d = new Date(); return d.getFullYear() + d.getMonth() / 12 + (d.getDate() - 1) / 365; })();
  const ongoing = p => dec(p.end) + 1 / 12 > today;
  const smooth = () => (RM ? 'auto' : 'smooth');

  /* photos: a picture when data.js gives one, otherwise the first letter of the name */
  const initial = p => (p.nameKo || '').trim().charAt(0) || (p.nameEn || '?').split(/[\s-]+/).map(w => w.charAt(0)).join('').slice(0, 2).toUpperCase();
  const ava = (p, cls) => `<span class="ava ${cls}" data-i="${esc(initial(p))}">${p.photo ? `<img src="${esc(p.photo)}" alt="" loading="lazy" decoding="async">` : `<span class="mono" aria-hidden="true">${esc(initial(p))}</span>`}</span>`;
  document.addEventListener('error', e => {
    const im = e.target;
    if (!im || im.tagName !== 'IMG') return;
    const box = im.closest('.ava');
    if (box) box.innerHTML = `<span class="mono" aria-hidden="true">${esc(box.dataset.i || '')}</span>`;
    else if (im.closest('.jl')) { const t = im.closest('.jt'); if (t) t.classList.remove('lg'); im.closest('.jl').remove(); }
    else if (im.closest('.gt, .cn-m')) im.remove();
  }, true);

  /* ---------- numbers derived from the data ---------- */
  const J = L.journals || [];
  const CI = (L.conferences && L.conferences.international) || [];
  const CD = (L.conferences && L.conferences.domestic) || [];
  const P = L.patents || [];
  const SW = Array.isArray(L.software) ? L.software : [];
  const swYear = o => { const m = /(\d{4})/.exec(o.date || o.no || ''); return m ? +m[1] : 0; };
  const PRJ = [...(L.projects.ongoing || []), ...(L.projects.completed || []).map(p => ({ ...p, done: true }))];
  const live = p => !p.done && ongoing(p);
  const PRJ_ON = PRJ.filter(live), PRJ_DONE = PRJ.filter(p => !live(p));
  const count = (a, f) => a.filter(f).length;
  const S = {
    j: J.length, scie: count(J, p => p.idx === 'SCIE'), scopus: count(J, p => p.idx === 'SCOPUS'), kci: count(J, p => p.idx === 'KCI'), q1: count(J, p => p.idx === 'SCIE' && p.q === 'Q1'),
    ci: CI.length, cd: Math.max(CD.length, (L.conferences && L.conferences.domesticCount) || 0),
    p: P.length, reg: count(P, p => p.s === 'reg'), us: count(P, p => p.s === 'reg' && p.c !== 'KR'), kr: count(P, p => p.s === 'reg' && p.c === 'KR'), app: count(P, p => p.s === 'app'),
    sw: SW.length,
    on: PRJ_ON.length
  };
  S.c = S.ci + S.cd;
  const sponsors = [...new Set(PRJ_ON.map(p => { const m = /\(([A-Z]{2,})\)/.exec(p.sponsor); return m ? m[1] : p.sponsor.split(' · ')[0]; }))].join(' · ');

  /* ---------- icons (interface only) ---------- */
  const sv = (d, vb = '0 0 24 24', w = 2.2, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    search: sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    up: sv('<path d="M12 19V5M5 12l7-7 7 7"/>'),
    left: sv('<path d="M19 12H5M11 5l-7 7 7 7"/>'),
    right: sv('<path d="M5 12h14M13 5l7 7-7 7"/>'),
    pause: sv('<path d="M9 6v12M15 6v12"/>', '0 0 24 24', 2.4, 'i-pause'),
    play: sv('<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>', '0 0 24 24', 1.6, 'i-play'),
    copy: sv('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A1.5 1.5 0 0 1 6.5 5H15"/>', '0 0 24 24', 2),
    ok: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', '0 0 24 24', 2.4),
    close: sv('<path d="M6 6l12 12M18 6L6 18"/>'),
    img: sv('<rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-4.5-4.5L6 21"/>', '0 0 24 24', 2),
    max: sv('<path d="M15 3h6v6M21 3l-7 7M3 21l7-7M9 21H3v-6"/>', '0 0 24 24', 2),
    cal: sv('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', '0 0 24 24', 2),
    pin: sv('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', '0 0 24 24', 2),
    tag: sv('<path d="M3 12.5V4a1 1 0 0 1 1-1h8.5L21 11.5 12.5 20z"/><circle cx="7.5" cy="7.5" r="1.5"/>', '0 0 24 24', 2),
    link: sv('<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>', '0 0 24 24', 2)
  };
  /* pictures for news without a photo, one per category */
  const NCAT = { '수상': 'award', '학술발표': 'talk', '언론보도': 'press' };
  const ncat = c => NCAT[c] || 'etc';
  /* emoji beside news and gallery rows: the item's own emoji, else one for its category */
  const EMO = { '수상': '🏆', '학술발표': '🎤', '학회': '🎤', '언론보도': '📰', '행사': '🎉' };
  const emo = (x, d) => `<span class="emo" aria-hidden="true">${esc(x.emoji || EMO[x.cat] || d)}</span>`;
  const CICON = {
    award: sv('<circle cx="24" cy="30" r="11"/><path d="M17.5 21L13 6h8l3.5 9M30.5 21L35 6h-8l-3.5 9"/><path d="M24 25l1.7 3.4 3.8.6-2.7 2.6.6 3.7-3.4-1.8-3.4 1.8.6-3.7-2.7-2.6 3.8-.6z"/>', '0 0 48 48', 2),
    talk: sv('<rect x="6" y="7" width="36" height="24" rx="3"/><path d="M24 31v7M16 42l8-4 8 4"/><path d="M13 24l7-6.5 5 4 9.5-8.5"/>', '0 0 48 48', 2),
    press: sv('<rect x="6" y="9" width="29" height="31" rx="3"/><path d="M35 16h5a2 2 0 0 1 2 2v17a5 5 0 0 1-5 5H11"/><path d="M12 17h17M12 23h17M12 29h10"/>', '0 0 48 48', 2),
    etc: sv('<path d="M8 19v10l7 1.5L19 40h5l-3-8.5L38 37V11L15 18z"/><path d="M42 20v8"/>', '0 0 48 48', 2)
  };
  const FICON = [
    '<svg viewBox="0 0 34 34" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="7" y="7" width="20" height="8" rx="2"/><path d="M11 19v2M17 19v2M23 19v2" opacity=".6"/><path d="M4 26h26"/></svg>',
    '<svg viewBox="0 0 34 34" fill="none" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 24c4 0 5-14 9-14s4 9 7 9 3-5 6-5 4 2 6 2" stroke="#ff8a5c"/><path d="M3 24c6 0 8-9 14-9h14" stroke="#fff"/></svg>',
    '<svg viewBox="0 0 34 34" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M17 4l11 4v8c0 7-5 12-11 14C11 28 6 23 6 16V8z"/><path d="M12 17l4 4 7-8"/></svg>'
  ];
  const BRAND = `<img class="lg lg-c" src="assets/img/logo/irc-mark.svg" alt="" width="450" height="190"><img class="lg lg-w" src="assets/img/logo/irc-mark-white.svg" alt="" width="450" height="190"><span class="bt"><b>${esc(M.nameEn)}</b><small>${esc(M.nameKo)}</small></span>`;

  /* ---------- animated line drawings, one per research area ---------- */
  const curve = (f, x0, x1, step = 2) => { let d = ''; for (let x = x0; x <= x1; x += step) d += `${d ? 'L' : 'M'}${x} ${f(x).toFixed(1)}`; return d; };
  const sc = t => (t <= 0 ? 0 : t >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * t));
  const shaped = x => 96 - 56 * sc((x - 30) / 120);
  const unshaped = x => shaped(x) + (x > 112 ? 12 * Math.exp(-(x - 112) / 75) * Math.sin((x - 112) / 8.5) : 0);
  const ticks = (n, x0, dx, y, h) => Array.from({ length: n }, (_, i) => `M${x0 + i * dx} ${y}v${h}`).join('');
  const MAGS = [96, 136, 176, 216];
  const N1 = [[40, 52], [40, 90], [40, 128]], N2 = [[96, 40], [96, 77], [96, 114], [96, 151]], N3 = [[152, 70], [152, 120]];
  const edges = (A, B, cls) => A.flatMap(a => B.map(b => `<path${cls ? ` class="${cls}"` : ''} pathLength="1" d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}"/>`)).join('');
  const ART = {
    motion: `<svg viewBox="0 0 320 180" aria-hidden="true"><path class="g" d="M30 40H296M30 68H296M30 96H296"/><path class="l" d="M30 22V110H298"/><path class="o dr" pathLength="1" d="${curve(unshaped, 30, 296)}"/><path class="h dr" pathLength="1" d="${curve(shaped, 30, 296)}"/><path class="l" d="M22 164H298"/><path class="g" d="${ticks(14, 30, 20, 164, 6)}"/><g class="cart"><rect class="f" x="30" y="144" width="46" height="18" rx="4"/><g class="sway"><path class="m" d="M53 144V123"/><circle class="k" cx="53" cy="118" r="5"/></g></g></svg>`,
    maglev: `<svg viewBox="0 0 320 180" aria-hidden="true"><rect class="g" x="24" y="24" width="94" height="40" rx="4"/><path class="g" d="M26 45H116"/><path class="h dr" pathLength="1" d="${curve(x => 45 + 14 * Math.exp(-(x - 26) / 22) * Math.cos((x - 26) / 5.5), 26, 116)}"/><rect class="f2" x="22" y="146" width="276" height="14" rx="3"/><path class="g" d="${ticks(13, 38, 20, 148, 10)}"/><g class="lev">${MAGS.map(x => `<path class="o flow" d="M${x + 3} 124C${x + 3} 143 ${x + 13} 143 ${x + 13} 124"/>`).join('')}${MAGS.map(x => `<path class="m" d="M${x} 112v12h16v-12"/>`).join('')}<rect class="f" x="78" y="86" width="164" height="26" rx="6"/><ellipse class="wf" cx="160" cy="80" rx="54" ry="5.5"/></g><path class="l" d="M262 128v14M258 132l4-4 4 4M258 138l4 4 4-4"/></svg>`,
    intelligent: `<svg viewBox="0 0 320 180" aria-hidden="true"><g class="g">${edges(N1, N2)}${edges(N2, N3)}</g>${edges(N1, N2, 'o pl')}${edges(N2, N3, 'o pl p2')}${N1.map(([x, y]) => `<circle class="nd" cx="${x}" cy="${y}" r="6"/>`).join('')}${N2.map(([x, y]) => `<circle class="nd n2" cx="${x}" cy="${y}" r="6"/>`).join('')}${N3.map(([x, y]) => `<circle class="nd" cx="${x}" cy="${y}" r="6"/>`).join('')}<path class="l dsh" d="M160 95H208"/><path class="l" d="M200 160H298"/><rect class="f" x="230" y="146" width="40" height="14" rx="3"/><g class="j1"><path class="m" d="M250 146V100"/><circle class="f" cx="250" cy="146" r="7"/><g class="j2"><path class="m" d="M250 100H284"/><circle class="f" cx="250" cy="100" r="6"/><path class="h" d="M284 92v16M284 92h9M284 108h9"/></g></g></svg>`
  };
  const art = id => `<span class="art">${ART[id] || ART.motion}</span>`;

  /* ---------- navigation model ---------- */
  const showPast = PAST.length > 0 || !!M.showReviewTags;
  const peopleSub = [['people.html#professor', 'Professor', '지도교수'], ['people.html#members', 'Members', '구성원']];
  if (showPast) peopleSub.push(['people.html#past', 'Past members', '이전 구성원']);
  const NAV = [
    { h: 'people.html', t: 'People', k: 'people', sub: peopleSub },
    { h: 'research.html', t: 'Research', k: 'research', sub: [...(L.research || []).map(r => [`research.html#${r.id}`, r.title, r.ko]), ['research.html#featured', 'Featured project', '대표 과제'], ['research.html#grants', 'Funded research', '연구 과제 현황']] },
    { h: 'publications.html', t: 'Publications', k: 'publications', sub: [['publications.html#journal', 'Journal papers', `저널 논문 ${S.j}편`], ['publications.html#conference', 'Conference papers', `학술대회 ${S.c}편`], ['publications.html#patents', 'Patents', `특허 ${S.p}건`], ['publications.html#software', 'Software', `프로그램 등록 ${S.sw}건`]] },
    { h: 'projects.html', t: 'Projects', k: 'projects', sub: [['projects.html', 'Ongoing projects', `진행 과제 ${PRJ_ON.length}건`], ['projects-completed.html', 'Completed projects', `완료 과제 ${PRJ_DONE.length}건`]] },
    { h: 'teaching.html', t: 'Teaching', k: 'teaching' },
    { h: 'news.html', t: 'News', k: 'news' },
    { h: 'gallery.html', t: 'Gallery', k: 'gallery' },
    { h: 'contact.html', t: 'Contact', k: 'contact' }
  ];
  const cur = k => k === page ? ' aria-current="page"' : '';

  /* ---------- header: a floating capsule, clear over the home slideshow ---------- */
  const hd = put('site-header', `<div class="hin"><a class="brand" href="index.html" aria-label="${esc(M.nameShort)} home">${BRAND}</a><nav class="nav" aria-label="Main"><ul>${NAV.map(n => `<li><a class="top" href="${n.h}"${cur(n.k)}>${n.t}</a>${n.sub ? `<div class="sub">${n.sub.map(([h, t, ko]) => `<a href="${esc(h)}">${esc(t)}<small>${esc(ko)}</small></a>`).join('')}</div>` : ''}</li>`).join('')}</ul></nav><button class="sbtn" type="button" data-search aria-label="Search the site">${IC.search}<span>Search</span></button>${ext(M.links.recruit, 'Join us', 'hcta')}<button class="burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menu"><i></i></button></div>`);

  document.body.insertAdjacentHTML('beforeend', `<div class="mnav" id="mnav" hidden><div class="w">${[{ h: 'index.html', t: 'Home', k: 'home' }, ...NAV].map(n => `<div class="mi"><a class="ml" href="${n.h}"${cur(n.k)}>${n.t}<span>→</span></a>${n.sub ? `<div class="ms">${n.sub.map(([h, t]) => `<a href="${esc(h)}">${esc(t)}</a>`).join('')}</div>` : ''}</div>`).join('')}<div class="mf"><a href="mailto:${esc(M.email)}">${esc(M.email)}</a><span>${esc(M.phone)}</span><span>${esc(M.addressKo)}</span>${ext(M.links.recruit, 'Join us ↗', 'btn solid')}</div></div></div><button class="totop" type="button" aria-label="Back to top"><svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22.5" pathLength="100"/></svg>${IC.up}</button>`);
  const mnav = $('#mnav');
  const burger = hd && $('.burger', hd);
  const totop = $('.totop');
  const ring = $('.ring circle', totop);
  const onScroll = () => {
    const y = window.scrollY || 0;
    if (hd) {
      hd.classList.toggle('solid', y > 24);
      hd.classList.toggle('clear', page === 'home' && y <= 24 && !hd.classList.contains('menu-open'));
    }
    totop.classList.toggle('show', y > 640);
    const max = root.scrollHeight - window.innerHeight;
    ring.style.strokeDashoffset = String(100 - (max > 0 ? Math.min(1, y / max) : 0) * 100);
  };
  const setMenu = open => {
    if (!hd) return;
    hd.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    mnav.hidden = !open;
    lock(open);
    onScroll();
  };
  if (burger) burger.addEventListener('click', () => setMenu(mnav.hidden));
  mnav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  if (window.matchMedia) { const mq = matchMedia('(min-width:1121px)'); const f = e => { if (e.matches) setMenu(false); }; if (mq.addEventListener) mq.addEventListener('change', f); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
  const toTop = () => window.scrollTo({ top: 0, behavior: smooth() });
  totop.addEventListener('click', toTop);

  /* ---------- site search (⌘K / Ctrl K, or "/") ---------- */
  const IDX = [];
  const add = (g, t, s, h, x) => IDX.push({ g, t, s, h, x: !!x, q: `${t} ${s}`.toLowerCase() });
  [{ h: 'index.html', t: 'Home' }, ...NAV].forEach(n => add('Pages', n.t, n.sub ? n.sub.map(x => x[1]).join(' · ') : '', n.h));
  add('People', `${L.pi.nameEn} ${L.pi.nameKo}`, `${L.pi.title} · ${L.pi.email}`, 'people.html#professor');
  (L.members || []).forEach(m => add('People', `${m.nameEn} ${m.nameKo || ''}`, `${m.role}${m.topic ? ' · ' + m.topic : ''}`, 'people.html#members'));
  PAST.forEach(m => add('People', `${m.nameEn} ${m.nameKo || ''}`, `Past member${m.period ? ' · ' + m.period : ''}`, 'people.html#past'));
  (L.research || []).forEach(r => add('Research', r.title, `${r.ko} · ${r.points.join(' · ')}`, `research.html#${r.id}`));
  J.forEach(p => add('Journal papers', p.t, `${p.v} · ${p.y} · ${p.a}`, p.doi ? doiUrl(p.doi) : 'publications.html#journal', p.doi));
  CI.forEach(p => add('Conference papers', p.t, `${p.v} · ${p.y}${p.a ? ' · ' + p.a : ''}`, p.doi ? doiUrl(p.doi) : 'publications.html#conference', p.doi));
  P.forEach(p => add('Patents', p.t, `${p.no}${p.date ? ' · ' + p.date : ''}`, 'publications.html#patents'));
  SW.forEach(p => add('Software', p.t, `${p.no}${p.date ? ' · ' + p.date : ''}`, 'publications.html#software'));
  PRJ.forEach(p => add('Projects', p.ko, `${p.en} · ${p.start} – ${p.end}${live(p) ? '' : ' · Completed'}`, live(p) ? 'projects.html' : 'projects-completed.html'));
  (L.courses || []).forEach(c => add('Teaching', `${c.ko} · ${c.en}`, c.level, 'teaching.html'));
  (L.news || []).forEach((n, i) => add('News', n.title, `${ymd(n.date)} · ${n.cat}`, `news.html#${nid(i)}`));
  (L.gallery || []).forEach(a => add('Gallery', a.title, `${a.date}${a.text ? ' · ' + a.text : ''}`, `gallery.html#${a.id}`));

  document.body.insertAdjacentHTML('beforeend', `<div class="cmd" id="cmd" hidden role="dialog" aria-modal="true" aria-label="Search the site"><div class="cbox"><div class="cin">${IC.search}<input id="cq" type="search" placeholder="Search people, research, papers, news…" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="cres" aria-autocomplete="list"><button type="button" data-close>Esc</button></div><div class="cres" id="cres" role="listbox" aria-label="Results"></div><div class="cfoot"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span><span>${IDX.length} items</span></div></div></div>`);
  const cmd = $('#cmd'), cq = $('#cq'), cres = $('#cres');
  let sel = 0, shown = [], back = null;
  const draw = () => {
    const terms = cq.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hit = terms.length ? IDX.filter(it => terms.every(t => it.q.includes(t))) : IDX.filter(it => it.g === 'Pages');
    const groups = new Map();
    hit.forEach(it => { if (!groups.has(it.g)) groups.set(it.g, []); const a = groups.get(it.g); if (!terms.length || a.length < 6) a.push(it); });
    shown = [...groups.values()].flat();
    sel = 0;
    let i = -1;
    cres.innerHTML = shown.length ? [...groups.entries()].map(([g, arr]) => `<div class="cgrp">${esc(g)}</div>${arr.map(it => { i += 1; return `<a class="copt" id="co-${i}" role="option" aria-selected="${i === 0}" data-i="${i}" href="${esc(it.h)}"${it.x ? ' target="_blank" rel="noopener"' : ''}><b>${esc(it.t)}${it.x ? ' ↗' : ''}</b>${it.s ? `<span>${esc(it.s)}</span>` : ''}</a>`; }).join('')}`).join('')
      : `<div class="cnone">“${esc(cq.value)}”에 대한 결과가 없습니다.</div>`;
    cq.setAttribute('aria-activedescendant', shown.length ? 'co-0' : '');
  };
  const pick = n => {
    if (!shown.length) return;
    sel = (n + shown.length) % shown.length;
    $$('.copt', cres).forEach(o => o.setAttribute('aria-selected', String(+o.dataset.i === sel)));
    const el = document.getElementById('co-' + sel);
    if (el) el.scrollIntoView({ block: 'nearest' });
    cq.setAttribute('aria-activedescendant', 'co-' + sel);
  };
  const openCmd = () => { if (!cmd.hidden) return; back = document.activeElement; setMenu(false); cmd.hidden = false; lock(true); cq.value = ''; draw(); cq.focus(); };
  const closeCmd = () => { if (cmd.hidden) return; cmd.hidden = true; lock(false); if (back && back.focus) back.focus(); };
  $$('[data-search]').forEach(b => b.addEventListener('click', openCmd));
  cq.addEventListener('input', draw);
  cq.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); pick(sel + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); pick(sel - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); const el = document.getElementById('co-' + sel); if (el) { closeCmd(); el.click(); } }
  });
  cres.addEventListener('mousemove', e => { const o = e.target.closest('.copt'); if (o && +o.dataset.i !== sel) pick(+o.dataset.i); });
  cres.addEventListener('click', e => { if (e.target.closest('.copt')) closeCmd(); });
  cmd.addEventListener('click', e => { if (e.target === cmd || e.target.closest('[data-close]')) closeCmd(); });
  document.addEventListener('keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '') || (e.target && e.target.isContentEditable);
    if ((MAC ? e.metaKey : e.ctrlKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); cmd.hidden ? openCmd() : closeCmd(); }
    else if (e.key === '/' && !typing && cmd.hidden) { e.preventDefault(); openCmd(); }
    else if (e.key === 'Escape') { if (!cmd.hidden) closeCmd(); else if (!mnav.hidden) setMenu(false); }
  });

  /* ---------- footer ---------- */
  put('site-footer', `<div class="w fg"><div><a class="brand" href="index.html" aria-label="${esc(M.nameShort)} home">${BRAND}</a><p class="fd">${esc(M.deptEn)}, ${esc(M.univEn)}<br>${esc(M.univKo)} 기계공학부</p><div class="soc">${ext(M.links.scholar, 'Google Scholar ↗')}${ext(M.links.youtube, 'YouTube ↗')}</div>${ext(M.links.univ, `<img src="assets/img/logo/kookmin.jpg" alt="${esc(M.univKo)} ${esc(M.univEn)}" width="400" height="102">`, 'univ')}</div><div><h4>Explore</h4><ul>${NAV.slice(0, 7).map(n => `<li><a href="${n.h}">${n.t}</a></li>`).join('')}</ul></div><div><h4>Contact</h4><p><a href="mailto:${esc(M.email)}">${esc(M.email)}</a><br>${esc(M.phone)}<br>${esc(M.office)}</p></div><div><h4>Visit</h4><p>${esc(M.addressKo)}</p><p style="margin-top:8px">${ext(gmap, 'Google Maps ↗')}</p></div></div><div class="w fb"><span>© ${new Date().getFullYear()} ${esc(M.nameShort)}, ${esc(M.univEn)}. All rights reserved.</span><button type="button" data-top>Back to top ↑</button></div>`);
  $$('[data-top]').forEach(b => b.addEventListener('click', toTop));
  $$('[data-recruit]').forEach(a => { a.href = M.links.recruit; });

  /* ---------- shared widgets ---------- */
  const countUp = els => {
    if (RM || !('IntersectionObserver' in window)) return;
    const cio = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      cio.unobserve(en.target);
      const el = en.target, n = +el.dataset.n, t0 = performance.now(), D = 1200;
      if (!(n > 0)) return;
      const step = t => { const k = Math.min((t - t0) / D, 1); el.textContent = String(Math.round(n * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    els.forEach(e => cio.observe(e));
  };
  const spy = () => {
    const links = $$('.subnav a[href^="#"], .rside a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const mark = id => links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id));
    const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) mark(e.target.id); }), { rootMargin: '-20% 0px -65% 0px' });
    links.forEach(a => { const el = document.getElementById(a.getAttribute('href').slice(1)); if (el) sio.observe(el); });
    mark(links[0].getAttribute('href').slice(1));
  };
  const stat = (n, t, s) => `<div class="hstat"><b data-n="${n}">${n}</b><span>${t}</span><small>${esc(s)}</small></div>`;
  const tip = (btn, text, ok) => {
    btn.classList.toggle('ok', !!ok);
    let t = $('.tip', btn);
    if (!t) { t = document.createElement('span'); t.className = 'tip'; btn.appendChild(t); }
    t.textContent = text;
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { btn.classList.remove('ok'); if (t.parentNode) t.remove(); }, ok ? 1600 : 6000);
  };

  /* publications */
  const ini = n => { const parts = n.trim().split(/\s+/); const last = parts.pop(); const first = parts.map(w => w.split('-').map(x => x ? x[0].toUpperCase() + '.' : '').join('-')).join(' '); return (first ? first + ' ' : '') + last; };
  const ppg = p => p.pg ? (/[–-]/.test(p.pg) ? ', pp. ' : ', p. ') + p.pg : '';
  const cite = p => {
    if (HANGUL.test(p.t)) return `${(p.a || '').split(/,\s*/).filter(Boolean).map(n => n.replace(/\*$/, '')).join(', ')}, "${p.t}," ${p.v}${p.loc ? ', ' + p.loc : ''}${ppg(p)}, ${whenP(p)}.`;
    const as = (p.a || '').split(/,\s*/).filter(Boolean).map(ini);
    const A = as.length > 2 ? as.slice(0, -1).join(', ') + ', and ' + as[as.length - 1] : as.join(' and ');
    const vm = /^(\S+?)\((.+)\)$/.exec(p.vol || '');
    const vol = vm ? `vol. ${vm[1]}, no. ${vm[2]}` : (p.vol ? `vol. ${p.vol}` : '');
    const pg = p.pg ? (/[–-]/.test(p.pg) ? `pp. ${p.pg}` : `Art. no. ${p.pg}`) : '';
    const rest = [('loc' in p) ? `in Proc. ${p.v}` : p.v, p.loc || '', vol, pg, when(p)].filter(Boolean).join(', ');
    return `${A ? A + ', ' : ''}"${p.t}," ${rest}.${p.doi ? ' doi: ' + p.doi + '.' : ''}`;
  };
  const CDS = new Set(CD);
  const badges = p => [
    ('loc' in p) && (CDS.has(p) ? '<span class="bd dom">Domestic</span>' : '<span class="bd int">International</span>'),
    p.kind && `<span class="bd">${p.kind === 'oral' ? 'Oral' : 'Poster'}</span>`,
    p.idx && `<span class="bd${p.idx === 'SCIE' ? ' scie' : ''}">${esc(p.idx)}</span>`,
    p.q && `<span class="bd${p.q === 'Q1' ? ' q1' : ''}">${esc(p.q)}</span>`,
    p.f && `<span class="bd">${p.fy ? esc(p.fy) + ' ' : ''}IF ${esc(p.f)}</span>`,
    p.jcr && `<span class="bd">JCR Rank ${esc(p.jcr)}%</span>`
  ].filter(Boolean).join('');
  const pubItem = (p, label) => {
    const title = p.doi ? `<a href="${esc(doiUrl(p.doi))}" target="_blank" rel="noopener">${esc(p.t)}</a>` : esc(p.t);
    const ve = ('loc' in p)
      ? `<i>${esc(p.v)}</i>${p.loc ? `, ${esc(p.loc)}` : ''}${esc(ppg(p))}, ${whenP(p)}`
      : `<i>${esc(p.v)}</i>${p.vol ? `, ${esc(p.vol)}` : ''}${p.pg ? `, ${esc(p.pg)}` : ''}, ${when(p)}`;
    const bd = badges(p) + [
      p.doi && `<span class="bd"><a href="${esc(doiUrl(p.doi))}" target="_blank" rel="noopener">DOI ↗</a></span>`,
      p.a && `<button class="bd" type="button" data-cite="${esc(cite(p))}">Cite</button>`
    ].filter(Boolean).join('');
    return `<li class="pub"><span class="no">${esc(label)}</span><div><div class="t">${title}${chk(p)}</div>${p.a ? `<div class="au">${authors(p.a)}</div>` : ''}<div class="ve">${ve}</div>${bd ? `<div class="bds">${bd}</div>` : ''}</div></li>`;
  };
  const byYear = items => {
    const g = new Map();
    items.forEach(it => { const y = it.o.y; if (!g.has(y)) g.set(y, []); g.get(y).push(it); });
    return [...g.entries()].sort((a, b) => b[0] - a[0]).map(([y, list]) => `<div class="yr"><h3>${y}</h3><ol>${list.map(it => pubItem(it.o, it.n)).join('')}</ol></div>`).join('');
  };
  const spub = p => `<article class="spub">${p.doi ? `<a class="t" href="${esc(doiUrl(p.doi))}" target="_blank" rel="noopener">${esc(p.t)}</a>` : `<span class="t">${esc(p.t)}</span>`}<dl><dt>Author</dt><dd>${authors(p.a)}</dd><dt>Journal</dt><dd>${esc(p.v)}${p.vol ? ', ' + esc(p.vol) : ''}${p.pg ? ', ' + esc(p.pg) : ''}</dd><dt>Publication date</dt><dd>${p.y}.${p.m ? String(p.m).padStart(2, '0') + '.' : ''}</dd>${(p.idx || p.f || p.q) ? `<dt>Etc.</dt><dd>${[p.idx, p.f ? (p.fy ? p.fy + ' ' : '') + 'IF ' + p.f : '', p.jcr ? 'JCR Rank ' + p.jcr + '%' : '', p.q].filter(Boolean).map(esc).join(' · ')}</dd>` : ''}</dl></article>`;
  const JABBR = {
    'Applied Sciences': 'Appl. Sci.', 'ISA Transactions': 'ISA Trans.', 'Mechatronics': 'Mecha\u00adtronics', 'Automatica': 'Auto\u00admatica',
    'IEEE Transactions on Magnetics': 'IEEE TMAG', 'IEEE Robotics and Automation Letters': 'IEEE RA-L', 'IEEE Transactions on Industrial Electronics': 'IEEE TIE',
    'IEEE Transactions on Control Systems Technology': 'IEEE TCST', 'IEEE Transactions on Components, Packaging and Manufacturing Technology': 'IEEE TCPMT',
    'International Journal of Precision Engineering and Manufacturing': 'IJPEM', 'International Journal of Control, Automation, and Systems': 'IJCAS',
    'International Journal of Machine Tools and Manufacture': 'IJMTM', 'Transactions of the Korean Society of Mechanical Engineers A': 'Trans. KSME A',
    'Journal of Micromechanics and Microengineering': 'JMM', 'Journal of Electrical Engineering & Technology': 'JEET', 'Journal of Institute of Control, Robotics and Systems': 'J. ICROS',
    'The Transactions of the Korean Institute of Electrical Engineers': 'Trans. KIEE', 'Journal of the Korean Society for Precision Engineering': 'J. KSPE',
    'Journal of Navigation and Port Research': 'J. Navig. Port Res.', 'Journal of Advanced Marine Engineering and Technology': 'J. Adv. Mar. Eng. Technol.',
    'Journal of the Korean Society of Hazard Mitigation': 'J. KOSHAM', 'Journal of the Korean Society for Railway': 'J. KSR'
  };
  const abbr = v => JABBR[v] || (v.length <= 20 ? v : v.split(/[\s,&]+/).filter(w => /^[A-Z]/.test(w) && !/^(Of|And|The|On|For|In)$/.test(w)).map(w => w[0]).join(''));
  const JLOGO = L.journalLogos || [];
  const jlogo = v => { const e = JLOGO.find(x => x && x.logo && [].concat(x.match || []).some(m => m && String(v).includes(m))); return e ? e.logo : ''; };
  const pcard = p => { const lg = jlogo(p.v); return `<a class="pc" href="${esc(p.doi ? doiUrl(p.doi) : 'publications.html#journal')}"${p.doi ? ' target="_blank" rel="noopener"' : ''}><span class="jt t-${esc(p.area || 'x')}${lg ? ' lg' : ''}">${lg ? `<span class="jl"><img src="${esc(lg)}" alt="" loading="lazy" decoding="async"></span>` : ''}<b>${esc(abbr(p.v))}</b>${p.vol ? `<span>Vol. ${esc(String(p.vol).replace(/\(.*$/, ''))}</span>` : '<span></span>'}<em>${esc(p.y)}</em></span><span class="pcb"><span class="bds">${badges(p)}</span><span class="t">${esc(p.t)}</span><span class="au">${authors(p.a)}</span><span class="pv">${esc(p.v)} · ${esc(when(p))}</span></span></a>`; };
  document.addEventListener('click', async e => {
    const c = e.target.closest('[data-cite]');
    if (c) {
      const t = c.dataset.cite;
      try { await navigator.clipboard.writeText(t); c.textContent = 'Copied ✓'; setTimeout(() => { c.textContent = 'Cite'; }, 1600); }
      catch (err) { const li = c.closest('.pub'); const old = li && li.querySelector('.cit'); if (old) old.remove(); else c.closest('.bds').insertAdjacentHTML('afterend', `<div class="cit">${esc(t)}</div>`); }
      return;
    }
    const cp = e.target.closest('[data-copy]');
    if (cp) {
      const t = cp.dataset.copy;
      try { await navigator.clipboard.writeText(t); tip(cp, '이메일 복사됨', true); }
      catch (err) { tip(cp, t, false); }
    }
  });

  /* projects table */
  const ACKL = [['ko', '국문', '국문 복사'], ['en', 'English', 'Copy English']];
  const ackRow = (p, i) => `<tr class="ackrow" id="ack-${i}" hidden><td colspan="5"><div class="ackp">${ACKL.filter(([k]) => p.ack[k]).map(([k, l, c]) => `<div class="ackr"><span class="ackl">${l}</span><p lang="${k}">${esc(p.ack[k])}</p><button class="bd" type="button" data-ack="${esc(p.ack[k])}">${c}</button></div>`).join('')}</div></td></tr>`;
  let gtn = 0;
  const grantsTable = list => { const t = ++gtn; return `<div class="tw"><table class="tbl stack"><thead><tr><th>Funding source</th><th>Project</th><th>Period</th><th>Grant No.</th><th>Status</th></tr></thead><tbody>${list.map((p, i) => { const has = p.ack && (p.ack.ko || p.ack.en); return `<tr><td data-l="Funding source">${esc(p.sponsor)}</td><td data-l="Project"><b>${esc(p.ko)}</b><small>${esc(p.en)}</small>${has ? `<button class="bd ackb" type="button" aria-expanded="false" aria-controls="ack-${t}-${i}">Acknowledgment<i aria-hidden="true">▾</i></button>` : ''}</td><td data-l="Period" class="num">${esc(p.start)} – ${esc(p.end)}</td><td data-l="Grant No." class="num">${esc(p.grant || '—')}</td><td data-l="Status">${live(p) ? '<span class="st">Ongoing</span>' : '<span class="st done">Completed</span>'}</td></tr>${has ? ackRow(p, `${t}-${i}`) : ''}`; }).join('')}</tbody></table></div>`; };
  document.addEventListener('click', async e => {
    const b = e.target.closest('.ackb');
    if (b) { const r = document.getElementById(b.getAttribute('aria-controls')); const open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', String(open)); if (r) r.hidden = !open; return; }
    const c = e.target.closest('[data-ack]');
    if (c) { try { await navigator.clipboard.writeText(c.dataset.ack); tip(c, '복사했습니다', true); } catch (err) { tip(c, '글을 직접 선택해 복사해 주세요', false); } }
  });

  /* photos may be written as "path.jpg" or { src: "path.jpg", caption: "..." } */
  const psrc = p => (typeof p === 'string' ? p : p && p.src) || '';
  const pcap = p => (p && typeof p === 'object' && p.caption) || '';
  const pvid = p => (p && typeof p === 'object' && p.video) || '';

  const ppos = p => (p && typeof p === 'object' && p.pos) || '';
  const pstyle = p => ppos(p) ? ` style="object-position:${esc(ppos(p))}"` : '';
  /* albums, newest first (dates are written "2026.11.11–14", so text order is date order) */
  const albums = () => (L.gallery || []).map((a, i) => ({ a, i })).sort((x, y) => String(y.a.date || '').localeCompare(String(x.a.date || '')) || x.i - y.i).map(x => x.a);

  /* gallery tiles (home) */
  const gtile = (a, i) => {
    const p0 = (a.photos || [])[0], ph = psrc(p0);
    return `<a class="gt${ph ? ' has' : ' tone' + (i % 3)}" href="gallery.html#${esc(a.id)}">${ph ? `<img src="${esc(ph)}" alt="" loading="lazy" decoding="async"${pstyle(p0)}>` : ''}<span class="gd">${esc(a.date)}${a.place ? ' · ' + esc(a.place) : ''}</span><b>${esc(a.title)}</b>${a.text ? `<small>${esc(a.text)}</small>` : ''}</a>`;
  };

  /* news: paragraphs, "## subheading" and [list] items */
  const paras = n => (Array.isArray(n.body) ? n.body : String(n.body || '').split(/\n{2,}/)).filter(x => Array.isArray(x) ? x.length : String(x).trim());
  const plain = n => n.summary || paras(n).find(x => typeof x === 'string' && !x.startsWith('## ')) || '';
  const REF = /^\[(\d+)\]\s*/;
  const plist = x => x.every(li => REF.test(String(li)))
    ? `<ol class="refs">${x.map(li => { const m = REF.exec(String(li)); return `<li><span class="rn">[${m[1]}]</span><span>${esc(String(li).slice(m[0].length))}</span></li>`; }).join('')}</ol>`
    : `<ul>${x.map(li => `<li>${esc(li)}</li>`).join('')}</ul>`;
  const prose = n => paras(n).map(x => Array.isArray(x) ? plist(x) : String(x).startsWith('## ') ? `<h3>${esc(String(x).slice(3))}</h3>` : `<p>${esc(x)}</p>`).join('');
  const nph = (n, big) => `<span class="nph c-${ncat(n.cat)}${big ? ' big' : ''}" aria-hidden="true">${CICON[ncat(n.cat)]}<span><b>${esc(n.cat || 'News')}</b><em>${esc(ymd(n.date))}</em></span></span>`;
  /* the representative picture first, then the story's photos, each once */
  const npics = n => { const a = [n.image, ...(n.photos || [])].filter(p => psrc(p)); return a.filter((p, j) => a.findIndex(q => psrc(q) === psrc(p)) === j); };
  const nlinks = n => [...(n.link ? [n.link] : []), ...(n.links || [])].map(l => typeof l === 'string' ? { text: '원문 기사', url: l } : l).filter(l => l && l.url);
  const nhero = n => { const s = psrc(n.image); return s ? `<figure class="nhero img"><button class="nzoom" type="button" data-k="0" aria-label="사진 크게 보기"><img class="nbg" src="${esc(s)}" alt="" decoding="async"><img class="nfg" src="${esc(s)}" alt="${esc(pcap(n.image) || n.title)}" decoding="async"><span class="nzi" aria-hidden="true">${IC.max}</span></button></figure>` : `<figure class="nhero ph">${nph(n, true)}</figure>`; };
  const longDate = d => { const [y, m, dd] = String(d).split('-').map(Number); return m ? `${y}년 ${m}월${dd ? ` ${dd}일` : ''}` : String(d); };

  /* photo viewer shared by the gallery and news articles */
  const PV = (() => {
    let dlg = null, set = null, at = 0;
    const go = k => {
      const ph = set.photos;
      at = (k + ph.length) % ph.length;
      const p = ph[at], im = $('#pvimg', dlg), vd = $('#pvvid', dlg), v = RM ? '' : pvid(p), c = pcap(p), ce = $('#pvcap', dlg);
      const alt = `${set.title} (${at + 1}/${ph.length})`;
      if (v) {
        im.hidden = true; vd.hidden = false; vd.poster = psrc(p); vd.setAttribute('aria-label', alt);
        if (vd.getAttribute('src') !== v) vd.setAttribute('src', v);
        const pr = vd.play(); if (pr && pr.catch) pr.catch(() => {});
      } else {
        if (vd.getAttribute('src')) { vd.pause(); vd.removeAttribute('src'); vd.load(); }
        vd.hidden = true; im.hidden = false; im.src = psrc(p); im.alt = alt;
      }
      $('#pvn', dlg).textContent = `${at + 1} / ${ph.length}`;
      ce.hidden = !c; ce.textContent = c;
      $$('#pvth [data-t]', dlg).forEach(b => { if (+b.dataset.t === at) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      const t = $('#pvth [aria-current]', dlg);
      if (t) t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };
    const build = () => {
      document.body.insertAdjacentHTML('beforeend', `<dialog class="pvw" id="pv" aria-label="Photo viewer"><div class="pvc"><div class="pvm"><img id="pvimg" alt=""><video id="pvvid" muted loop playsinline disablepictureinpicture hidden></video><span class="pvn" id="pvn"></span><button class="pva prev" type="button" data-pv="-1" aria-label="Previous photo">${IC.left}</button><button class="pva next" type="button" data-pv="1" aria-label="Next photo">${IC.right}</button></div><div class="pvf"><div class="pvi"><h3 id="pvt"></h3><p class="pvmeta" id="pvmeta"></p><p class="pvcap" id="pvcap" hidden></p></div><div class="pvs"><div class="pvth" id="pvth"></div><small>← → 키로 이동</small></div></div></div><button class="pvx" type="button" data-pv="x" aria-label="Close">${IC.close}</button></dialog>`);
      dlg = $('#pv');
      dlg.addEventListener('click', e => {
        const b = e.target.closest('[data-pv]');
        if (e.target === dlg || (b && b.dataset.pv === 'x')) { dlg.close(); return; }
        if (b) { go(at + +b.dataset.pv); return; }
        const t = e.target.closest('[data-t]');
        if (t) go(+t.dataset.t);
      });
      dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(at + (e.key === 'ArrowRight' ? 1 : -1)); } });
      dlg.addEventListener('close', () => { lock(false); $('#pvvid', dlg).pause(); });
      const m = $('.pvm', dlg);
      let tx = null, ty = 0;
      m.addEventListener('touchstart', e => { const t = e.touches[0]; tx = t.clientX; ty = t.clientY; }, { passive: true });
      m.addEventListener('touchend', e => { if (tx === null) return; const t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty; tx = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) go(at + (dx < 0 ? 1 : -1)); }, { passive: true });
    };
    return {
      open(s, k = 0) {
        if (!s || !s.photos || !s.photos.length) return;
        if (!dlg) build();
        set = s;
        $('#pvt', dlg).textContent = s.title || '';
        $('#pvmeta', dlg).innerHTML = (s.meta || []).filter(x => x && x[1]).map(([ic, t]) => `<span>${ic}${esc(t)}</span>`).join('');
        $('#pvth', dlg).innerHTML = s.photos.map((p, j) => `<button type="button" data-t="${j}" aria-label="사진 ${j + 1}"><img src="${esc(psrc(p))}" alt="" loading="lazy"></button>`).join('');
        const many = s.photos.length > 1;
        $$('.pva', dlg).forEach(b => { b.hidden = !many; });
        $('.pvs', dlg).hidden = !many;
        lock(true);
        if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
        go(k);
      }
    };
  })();


  /* looping clips (.rpw: a video and a .vpp button): play only while on screen; a pause stays until pressed again; still under reduced motion */
  const clipCtl = root => {
    const clips = $$('.rpw', root);
    if (!clips.length) return;
    const vset = (w, off) => { w.dataset.off = off ? '1' : ''; $('.vpp', w).setAttribute('aria-pressed', String(off)); if (off) $('video', w).pause(); };
    const vplay = w => { const pr = $('video', w).play(); if (pr && pr.catch) pr.catch(() => vset(w, true)); };
    const vio = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { const w = en.target; if (en.isIntersecting) { if (!w.dataset.off) vplay(w); } else $('video', w).pause(); }), { threshold: 0.2 }) : null;
    clips.forEach(w => { vset(w, RM); if (vio) vio.observe(w); else if (!RM) vplay(w); });
    root.addEventListener('click', e => {
      const t = e.target.closest('.vpp'); if (!t || !root.contains(t)) return;
      e.preventDefault();
      const w = t.closest('.rpw'), off = !w.dataset.off; vset(w, off); if (!off) vplay(w);
    });
  };
  const vbtn = () => `<button type="button" class="vpp" aria-label="Pause the animation" aria-pressed="false">${IC.pause}${IC.play}</button>`;
  /* ---------- pages ---------- */
  const R = {};

  R.home = () => {
    /* hero: background pictures that cross-fade and slowly zoom */
    const HS = (L.hero && L.hero.slides) || [];
    const hero = $('#hero'), hbg = $('#hbg'), hctl = $('#hctl'), hcap = $('#hcap');
    if (hero && hbg && hctl && HS.length) {
      hero.style.setProperty('--dur', ((L.hero && L.hero.interval) || 6500) + 'ms');
      hbg.innerHTML = HS.map((s, i) => `<div class="hsl${i === 0 ? ' on' : ''}"><img ${i === 0 ? 'src' : 'data-src'}="${esc(s.src)}" alt="" decoding="async"${i === 0 ? ' fetchpriority="high"' : ''} style="object-position:${esc(s.pos || '50% 50%')}"></div>`).join('');
      hctl.innerHTML = `<div class="hpills">${HS.map((s, i) => `<button class="hp" type="button" aria-label="Slide ${i + 1} of ${HS.length}${s.caption ? ': ' + esc(s.caption) : ''}"${i === 0 ? ' aria-current="true"' : ''}><i></i></button>`).join('')}</div>${HS.length > 1 ? `<button class="hpause" type="button" aria-pressed="false" aria-label="Pause the slideshow">${IC.pause}${IC.play}</button>` : ''}`;
      const slides = $$('.hsl', hbg), pills = $$('.hp', hctl), pause = $('.hpause', hctl);
      let at = 0, capT = 0;
      const load = i => { const im = $('img', slides[i]); if (im && im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); } };
      const caption = (i, now) => {
        if (!hcap) return;
        const s = HS[i];
        const set = () => { hcap.hidden = !s.caption; hcap.href = s.area ? `research.html#${s.area}` : 'research.html'; hcap.innerHTML = `<span>${esc(s.caption || '')}</span><i>→</i>`; hcap.classList.remove('sw'); };
        clearTimeout(capT);
        if (RM || now || hcap.hidden) { set(); return; }
        hcap.classList.add('sw');
        capT = setTimeout(set, 260);
      };
      const go = n => {
        n = (n + HS.length) % HS.length;
        if (n === at) return;
        load(n); load((n + 1) % HS.length);
        const prev = slides[at];
        prev.classList.remove('on'); prev.classList.add('out');
        setTimeout(() => prev.classList.remove('out'), 1700);
        slides[n].classList.remove('out'); slides[n].classList.add('on');
        pills.forEach((p, i) => { if (i === n) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current'); });
        at = n;
        caption(n);
      };
      caption(0, true);
      const im0 = $('img', slides[0]);
      const pre = () => setTimeout(() => load(1 % HS.length), 400);
      if (im0.complete) pre(); else im0.addEventListener('load', pre, { once: true });
      /* the white fill in the current pill is the timer: when it ends, the next picture comes */
      hctl.addEventListener('animationend', e => { if (e.animationName === 'hfill') go(at + 1); });
      hctl.addEventListener('click', e => {
        const p = e.target.closest('.hp');
        if (p) { go(pills.indexOf(p)); return; }
        if (e.target.closest('.hpause')) {
          const on = !hero.classList.contains('paused');
          hero.classList.toggle('paused', on);
          pause.setAttribute('aria-pressed', String(on));
          pause.setAttribute('aria-label', on ? 'Play the slideshow' : 'Pause the slideshow');
        }
      });
      hctl.addEventListener('keydown', e => {
        if (!e.target.closest('.hp') || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
        e.preventDefault();
        go(at + (e.key === 'ArrowRight' ? 1 : -1));
        pills[at].focus();
      });
      let tx = null, ty = 0;
      hero.addEventListener('touchstart', e => { const t = e.touches[0]; tx = t.clientX; ty = t.clientY; }, { passive: true });
      hero.addEventListener('touchend', e => {
        if (tx === null) return;
        const t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
        tx = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(at + (dx < 0 ? 1 : -1));
      }, { passive: true });
      if ('IntersectionObserver' in window) {
        const hio = new IntersectionObserver(es => es.forEach(en => hero.classList.toggle('idle', !en.isIntersecting)), { threshold: 0.05 });
        hio.observe(hero);
      }
      document.addEventListener('visibilitychange', () => hero.classList.toggle('away', document.hidden));
    }
    const cue = $('.cue');
    if (cue) cue.addEventListener('click', e => { const t = document.getElementById(cue.getAttribute('href').slice(1)); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: smooth() }); } });

    put('hstats', [stat(S.j, 'Journal papers', `${S.scie} SCIE · ${S.q1} in Q1`), stat(S.c, 'Conference papers', `${S.ci} international · ${S.cd} domestic`), stat(S.reg, 'Registered patents', `${S.us} US · ${S.kr} Korea · ${S.app} pending`), stat(S.on, 'Ongoing projects', sponsors)].join(''));
    countUp($$('#hstats [data-n]'));

    const amedia = r => { const v = pvid(r.clip); return v ? `<span class="art vclip"><video src="${esc(v)}" poster="${esc(psrc(r.clip))}" muted loop playsinline preload="none" disablepictureinpicture aria-label="${esc(pcap(r.clip) || r.title)}"></video></span>` : art(r.id); };
    const ac = put('acards', (L.research || []).map(r => `<div class="acw${pvid(r.clip) ? ' rpw' : ''}"><a class="acard" href="research.html#${esc(r.id)}">${amedia(r)}<span class="kr">${esc(r.ko)}</span><span class="en">${esc(r.title)}</span><p>${esc(r.summary)}</p><ul>${r.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul><span class="go">자세히 보기 <i>→</i></span></a>${pvid(r.clip) ? vbtn() : ''}</div>`).join(''));
    if (ac) clipCtl(ac);

    const f = L.featured;
    put('feat', `<div><div class="eb">Featured project <span>대표 과제</span></div><h2>${esc(f.title)}</h2><p>${esc(f.text)}</p><div class="btns"><a class="btn white" href="research.html#featured">Read more →</a>${ext(M.links.youtube, 'Videos ↗', 'btn ghost')}</div></div><ol class="fpts">${f.points.map(([b, s], i) => `<li class="fpt">${FICON[i] || ''}<b>${esc(b)}</b><span>${esc(s)}</span></li>`).join('')}</ol>`);

    const pi = L.pi;
    put('home-pi', `${ava(pi, 'pi')}<div><div class="eb">Principal Investigator <span>지도교수</span></div><div class="nm">${esc(pi.nameEn)}<small>${esc(pi.nameKo)} 교수</small></div><p class="ttl">${esc(pi.title)} · ${esc(pi.affil)}</p><p class="bio">${esc(pi.bio)}</p><div class="facts"><div><b>${S.j}</b><span>Journal papers</span></div><div><b>${S.reg}</b><span>Registered patents</span></div><div><b>10+</b><span>Years of research at KIMM</span></div></div><div class="btns"><a class="btn solid" href="people.html#professor">Full profile →</a>${ext(M.links.scholar, 'Google Scholar ↗', 'btn line')}</div></div>`);

    /* recent papers: a row of cards that scrolls sideways */
    const car = put('home-pubs', J.slice(0, 8).map(pcard).join(''));
    const arw = $('#pub-arw');
    if (car && arw) {
      const prev = $('[data-d="-1"]', arw), next = $('[data-d="1"]', arw);
      const upd = () => { const max = car.scrollWidth - car.clientWidth - 2; prev.disabled = car.scrollLeft <= 2; next.disabled = car.scrollLeft >= max; };
      arw.addEventListener('click', e => {
        const b = e.target.closest('[data-d]'); if (!b) return;
        const card = car.firstElementChild;
        car.scrollBy({ left: +b.dataset.d * (card ? card.getBoundingClientRect().width + 20 : car.clientWidth), behavior: smooth() });
      });
      car.addEventListener('scroll', upd, { passive: true });
      window.addEventListener('resize', upd, { passive: true });
      upd();
    }

    const N = L.news || [];
    put('home-news', N.slice(0, 5).map((n, i) => `<li><a href="news.html#${nid(i)}"><time datetime="${esc(n.date)}">${esc(ymd(n.date))}</time><div><span class="ctag">${esc(n.cat)}</span><b>${esc(n.title)}</b></div></a></li>`).join(''));
    const GA = albums();
    put('home-act', GA.slice(0, 3).map(gtile).join('') + '<a class="gt all" href="gallery.html"><b>Gallery</b><span>모든 활동 보기 →</span></a>');

    const j = L.join;
    put('home-join', `<div><div class="k"><i class="live"></i>Open positions</div><h2>${esc(j.title || 'Join IRC Lab')}</h2><p>${esc(j.en)}</p><p>${esc(j.ko)}</p><div class="tags">${j.areas.map(a => `<span class="tag">${esc(a)}</span>`).join('')}</div></div><div class="jr">${ext(M.links.recruit, 'Application form ↗', 'btn white')}<a class="btn ghost" href="mailto:${esc(M.email)}">Email the professor</a><a class="btn ghost" href="people.html#members">Meet the team</a><p class="alpha">${esc(j.alpha)} <a href="mailto:${esc(M.email)}">${esc(M.email)}</a></p></div>`);
  };

  R.people = () => {
    const pi = L.pi;
    const tl = rows => `<ul class="tl">${rows.map(([p, a, b]) => `<li><div class="p">${esc(p)}</div><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul>`;
    put('prof', `<div class="pcol">${ava(pi, 'pp')}<div class="role">${esc(pi.title)} · ${esc(pi.degree)}</div><div class="nm">${esc(pi.nameEn)}<small>${esc(pi.nameKo)} 교수</small></div><p class="ttl">${esc(pi.affil)}</p><dl class="kv"><dt>Email</dt><dd><a href="mailto:${esc(pi.email)}">${esc(pi.email)}</a></dd><dt>Phone</dt><dd>${esc(pi.phone)}</dd><dt>Office</dt><dd>${esc(pi.office)}</dd></dl><div class="lk">${ext(M.links.scholar, 'Google Scholar ↗', 'btn line sm')}${ext(M.links.orcid, 'ORCID ↗', 'btn line sm')}${ext(M.links.cv, 'CV ↗', 'btn line sm')}</div></div><div><div class="block">${pi.about ? `${pi.about.lead ? `<h3 class="blead">${esc(pi.about.lead)}</h3>` : ''}${[].concat(pi.about.text || []).map(t => `<p class="bio">${esc(t)}</p>`).join('')}` : `<p class="bio">${esc(pi.bio)}</p>`}<div class="tags" style="margin-top:20px">${pi.interests.map(i => `<span class="tag">${esc(i)}</span>`).join('')}</div></div><div class="block two"><div><h3>Career</h3>${tl(pi.career)}</div><div><h3>Education</h3>${tl(pi.education)}</div></div><div class="block"><h3>Academic Activity &amp; Social Contribution</h3><ul class="rows">${pi.activities.map(([p, t, ko]) => `<li><span>${esc(p || '—')}</span><div>${esc(t)}${ko ? `<small>${esc(ko)}</small>` : ''}</div></li>`).join('')}</ul></div><div class="block"><h3>Awards and Honors</h3><ul class="rows">${pi.awards.map(([y, t, ko]) => `<li><span>${esc(y)}</span><div>${esc(t)}${ko ? `<small>${esc(ko)}</small>` : ''}</div></li>`).join('')}</ul></div></div>`);

    const ME = L.members || [];
    const groups = [...new Set(ME.map(m => m.group))];
    const tabs = [['*', 'All', ME.length], ...groups.map(g => [g, g, ME.filter(m => m.group === g).length])];
    const card = m => `<article class="mc" data-g="${esc(m.group)}">${ava(m, 'mp')}<div class="mtop"><div class="mid"><div class="rl">${esc(m.role)}${m.since ? ` · ${ahead(m.since) ? 'from' : 'since'} ${esc(m.since)}` : ''}</div><div class="mn">${esc(m.nameEn)}${chk(m)}<small>${esc(m.nameKo || '')}</small></div></div>${m.email ? `<button class="cpy" type="button" data-copy="${esc(m.email)}" aria-label="Copy the email address of ${esc(m.nameEn)}">${IC.copy}</button>` : ''}</div>${(m.email || m.office || m.topic) ? `<dl>${m.email ? `<dt>Email</dt><dd><a href="mailto:${esc(m.email)}">${esc(m.email).replace('@', '<wbr>@')}</a></dd>` : ''}${m.office ? `<dt>Office</dt><dd>${esc(m.office)}</dd>` : ''}${m.topic ? `<dt>Research</dt><dd>${esc(m.topic)}</dd>` : ''}</dl>` : ''}</article>`;
    const open = `<a class="mc open" data-g="*open" href="${esc(M.links.recruit)}" target="_blank" rel="noopener"><span class="ava mp add" aria-hidden="true">+</span><div class="mtop"><div class="mid"><div class="rl">M.S. · Ph.D. · Undergraduate</div><div class="mn">Your seat is open</div></div></div><p>Interested in dynamics, control and robotics? Apply through the recruitment form ↗</p></a>`;
    const tb = put('mtabs', tabs.map(([k, t, n], i) => `<button class="fbtn" type="button" role="tab" aria-selected="${i === 0}" data-g="${esc(k)}">${esc(t)}<em>${n}</em></button>`).join(''));
    const grid = put('mgrid', ME.map(card).join('') + open);
    if (tb && grid) tb.addEventListener('click', e => {
      const b = e.target.closest('[data-g]'); if (!b) return;
      const g = b.dataset.g;
      $$('.fbtn', tb).forEach(x => x.setAttribute('aria-selected', String(x === b)));
      $$('.mc', grid).forEach(c => { const cg = c.dataset.g; c.hidden = !(g === '*' || cg === g || cg === '*open'); });
    });

    /* past members: name and period only, grouped by the year they left */
    const endYear = s => { const m = String(s || '').match(/(\d{4})(?!.*\d{4})/); return m ? +m[1] : 0; };
    const pastList = list => {
      const g = new Map();
      list.forEach(m => { const y = endYear(m.period); if (!g.has(y)) g.set(y, []); g.get(y).push(m); });
      return [...g.entries()].sort((a, b) => b[0] - a[0]).map(([y, arr]) => `<div class="pmy"><h3>${y || '—'}</h3><ul>${arr.map(m => `<li><b>${esc(m.nameEn)}</b>${m.nameKo ? `<span class="ko">${esc(m.nameKo)}</span>` : ''}<span class="per">${esc(m.period || '')}</span></li>`).join('')}</ul></div>`).join('');
    };
    const pastSec = $('#past');
    if (PAST.length) put('pastlist', `<div class="pm">${pastList(PAST)}</div>`);
    else if (M.showReviewTags) put('pastlist', `<div class="empty"><b>아직 등록된 이전 구성원이 없습니다.</b>data.js 의 past 에 이름과 근무 기간을 넣으면, 끝난 연도별로 아래처럼 표시됩니다. 이 안내와 예시는 showReviewTags 를 false 로 바꾸면 사라집니다.</div><p class="note">예시</p><div class="pm ghost" aria-hidden="true">${pastList([{ nameEn: 'Gildong Hong', nameKo: '홍길동', period: '2025.03 – 2027.02' }, { nameEn: 'Minji Kim', nameKo: '김민지', period: '2026.03 – 2027.02' }, { nameEn: 'Jiho Park', nameKo: '박지호', period: '2025.03 – 2026.08' }])}</div>`);
    else if (pastSec) { pastSec.hidden = true; $$('.subnav a[href="#past"]').forEach(a => a.remove()); }
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  };

  R.research = () => {
    const RS = L.research || [];
    put('rside', [...RS.map(r => `<a href="#${esc(r.id)}">${esc(r.title)}<small>${esc(r.ko)}</small></a>`), '<a href="#featured">Featured project<small>대표 과제</small></a>', '<a href="#grants">Funded research<small>연구 과제 현황</small></a>'].join(''));
    const f = L.featured;
    const rtile = (r, ph, k) => {
      const pos = esc((ph && ph.pos) || '70% 50%'), v = pvid(ph), cap = pcap(ph);
      const media = v
        ? `<video src="${esc(v)}" poster="${esc(psrc(ph))}" muted loop playsinline preload="none" disablepictureinpicture style="object-position:${pos}"></video>`
        : `<img src="${esc(psrc(ph))}" alt="" loading="lazy" decoding="async" style="object-position:${pos}">`;
      const tile = `<button type="button" class="rpi" data-rs="${esc(r.id)}" data-k="${k}" aria-label="${esc(cap || r.title)}: 크게 보기">${media}${cap ? `<span>${esc(cap)}</span>` : ''}</button>`;
      return v ? `<div class="rpw">${tile}<button type="button" class="vpp" aria-label="Pause the animation" aria-pressed="false">${IC.pause}${IC.play}</button></div>` : tile;
    };
    /* the box beside an area's text: its clip when it has one, else the line drawing */
    const rbox = r => { const c = r.clip, v = pvid(c); return v ? `<div class="rpw rhc"><video src="${esc(v)}" poster="${esc(psrc(c))}" muted loop playsinline preload="none" disablepictureinpicture aria-label="${esc(pcap(c) || r.title)}"></video>${pcap(c) ? `<span>${esc(pcap(c))}</span>` : ''}<button type="button" class="vpp" aria-label="Pause the animation" aria-pressed="false">${IC.pause}${IC.play}</button></div>` : art(r.id); };
    put('rmain', RS.map(r => {
      const rel = J.filter(p => p.area === r.id).slice(0, 3);
      return `<section class="rsec" id="${esc(r.id)}"><div class="rhead"><div><div class="eb">${esc(r.ko)}</div><h2>${esc(r.title)}</h2><p class="tx">${esc(r.text)}</p></div>${rbox(r)}</div>${(r.photos || []).length ? `<div class="rph n${Math.min(3, r.photos.length)}">${r.photos.map((ph, k) => rtile(r, ph, k)).join('')}</div>` : ''}<h3 class="mini">Key topics · 세부 연구</h3><ul class="topics">${r.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>${rel.length ? `<h3 class="mini">Selected publications · 대표 논문</h3><div class="spubs">${rel.map(spub).join('')}</div>` : ''}</section>`;
    }).join('') + `<section class="rsec" id="featured"><div class="fbox"><div class="eb">Featured project <span style="color:rgba(255,255,255,.6)">대표 과제</span></div><h2>${esc(f.title)}</h2><p class="tx">${esc(f.text)}</p><ol class="fpts">${f.points.map(([b, s], i) => `<li class="fpt">${FICON[i] || ''}<b>${esc(b)}</b><span>${esc(s)}</span></li>`).join('')}</ol><div class="btns" style="margin-top:28px">${ext(M.links.youtube, 'Experiment videos on YouTube ↗', 'btn white')}</div></div></section><section class="rsec" id="grants"><div class="eb">Funded research <span>연구 과제 현황</span></div><h2>Research grants</h2><p class="tx">Projects funded by government agencies and research institutes.</p><div style="margin-top:28px">${grantsTable(PRJ_ON)}</div>${PRJ_DONE.length ? `<p class="tx" style="margin-top:18px"><a href="projects-completed.html">Completed projects (${PRJ_DONE.length}) →</a></p>` : ''}</section>`);
    const rm = $('#rmain');
    if (rm) clipCtl(rm);
    /* clips: play only while on screen; a pause stays until pressed again; still under reduced motion */
    if (rm) rm.addEventListener('click', e => {
      const b = e.target.closest('.rpi'); if (!b) return;
      const r = RS.find(x => x.id === b.dataset.rs);
      if (r) PV.open({ title: r.title, meta: [[IC.tag, r.ko]], photos: r.photos || [] }, +b.dataset.k);
    });
    spy();
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  };

  R.publications = () => {
    put('pubstats', [
      [S.j, 'Journal papers', `SCIE ${S.scie} (Q1 ${S.q1}) · SCOPUS ${S.scopus} · KCI ${S.kci}`],
      [S.c, 'Conference papers', `International ${S.ci} · Domestic ${S.cd}`],
      [S.p, 'Patents', `US ${S.us} · Korea ${S.kr} · Pending ${S.app}`],
      [S.sw, 'Software', 'Registered programs']
    ].map(([n, t, s]) => `<div class="stat"><b>${n}</b><span>${t}</span><small>${s}</small></div>`).join(''));
    const TABS = [['journal', 'Journals', S.j], ['conference', 'Conferences', S.c], ['patents', 'Patents', S.p], ['software', 'Software', S.sw]];
    const tabs = put('tabs', TABS.map(([k, t, n]) => `<button class="fbtn" type="button" role="tab" id="tab-${k}" data-k="${k}" aria-selected="false">${t}<em>${n}</em></button>`).join(''));
    const out = document.getElementById('publist');
    const q = document.getElementById('q');
    if (!tabs || !out || !q) return;
    const keys = TABS.map(t => t[0]);
    let curK = keys.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'journal';
    let yr = null;
    const match = (o, s) => !s || [o.t, o.a, o.v, o.y, o.loc, o.no, o.idx, o.date].join(' ').toLowerCase().includes(s);
    const bars = list => {
      if (!list.length) return '';
      const ys = list.map(it => it.o.y), lo = Math.min(...ys), hi = Math.max(...ys), c = {};
      ys.forEach(y => { c[y] = (c[y] || 0) + 1; });
      const mx = Math.max(...Object.values(c));
      let h = '';
      for (let y = lo; y <= hi; y++) {
        const n = c[y] || 0;
        h += `<button class="yb" type="button" data-y="${y}" aria-pressed="${yr === y}" aria-label="${y}: ${n}"${n ? '' : ' disabled'}>${n ? `<em>${n}</em>` : ''}<i style="height:${n ? Math.max(6, Math.round(n / mx * 78)) : 2}px"></i><small>’${String(y).slice(2)}</small></button>`;
      }
      return `<div class="ybars" role="group" aria-label="Papers per year; select a year to filter">${h}</div>`;
    };
    const countLine = n => `<p class="cnt">${n} paper${n === 1 ? '' : 's'}${yr ? ` in ${yr} · <button class="fbtn" type="button" data-clear style="min-height:32px">Show all years</button>` : ''}</p>`;
    const domesticNote = () => S.cd > CD.length ? `<div class="empty"><b>${S.cd - CD.length} more domestic conference papers</b>${esc(L.conferences.domesticVenues || '')}. They are being moved to this site. ${ext(M.links.oldSite + 'publication/conference-papers', 'See the previous site ↗')}</div>` : '';
    const CONF = [...CI.map(o => ({ o, k: 'int' })), ...CD.map(o => ({ o, k: 'dom' }))].sort((a, b) => (b.o.y - a.o.y) || ((b.o.m || 0) - (a.o.m || 0)));
    CONF.forEach((it, i) => { it.n = 'C' + (CONF.length - i); });
    const draw2 = () => {
      const s = q.value.trim().toLowerCase();
      let html = '';
      if (curK === 'journal') {
        const base = J.map((o, i) => ({ o, n: 'J' + (J.length - i) })).filter(it => match(it.o, s));
        const items = yr ? base.filter(it => it.o.y === yr) : base;
        html = `${bars(base)}${countLine(items.length)}${byYear(items) || '<p class="cnt">No matching papers.</p>'}`;
      } else if (curK === 'conference') {
        const base = CONF.filter(it => match(it.o, s));
        const items = yr ? base.filter(it => it.o.y === yr) : base;
        html = `${bars(base)}${countLine(items.length)}${byYear(items) || '<p class="cnt">No matching papers.</p>'}${domesticNote()}`;
      } else if (curK === 'patents') {
        const list = P.filter(o => match(o, s));
        const sec = (title, f) => { const l = list.filter(f); return l.length ? `<h3 class="subh">${title} <em>${l.length}</em></h3>${l.map(o => `<div class="pt-row"><span class="n">${esc(o.no)}</span><span>${esc(o.t)}${chk(o)}</span><span class="d">${esc(o.date || '')}</span></div>`).join('')}` : ''; };
        html = sec('International · registered', o => o.s === 'reg' && o.c !== 'KR') + sec('Korea · registered', o => o.s === 'reg' && o.c === 'KR') + sec('Korea · pending applications', o => o.s === 'app');
        if (!html) html = '<p class="cnt">No matching patents.</p>';
        if (L.patentTitlesDraft && M.showReviewTags) html += '<p class="note">특허 명칭은 임시 영문 요약입니다. 공식 명칭으로 교체가 필요합니다.</p>';
      } else {
        const list = SW.filter(o => match(o, s));
        const g = new Map();
        list.forEach(o => { const y = swYear(o); if (!g.has(y)) g.set(y, []); g.get(y).push(o); });
        html = [...g.entries()].sort((a, b) => b[0] - a[0]).map(([y, l]) => `<h3 class="subh">${y || '—'} <em>${l.length}</em></h3>${l.map(o => `<div class="pt-row"><span class="n">${esc(o.no)}</span><span>${esc(o.t)}${chk(o)}</span><span class="d">${esc(o.date || '')}</span></div>`).join('')}`).join('') || '<p class="cnt">No matching programs.</p>';
      }
      out.innerHTML = html;
    };
    const select = k => {
      curK = k; yr = null;
      tabs.querySelectorAll('.fbtn').forEach(b => { const on = b.dataset.k === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
      out.setAttribute('aria-labelledby', 'tab-' + k);
      draw2();
    };
    tabs.addEventListener('click', e => {
      const b = e.target.closest('[data-k]'); if (!b) return;
      try { history.replaceState(null, '', '#' + b.dataset.k); } catch (err) { /* some frames refuse */ }
      select(b.dataset.k);
    });
    tabs.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const i = keys.indexOf(curK), n = keys[(i + (e.key === 'ArrowRight' ? 1 : keys.length - 1)) % keys.length];
      select(n); document.getElementById('tab-' + n).focus();
    });
    out.addEventListener('click', e => {
      const y = e.target.closest('[data-y]'); if (y) { const v = +y.dataset.y; yr = yr === v ? null : v; draw2(); return; }
      if (e.target.closest('[data-clear]')) { yr = null; draw2(); }
    });
    q.addEventListener('input', draw2);
    window.addEventListener('hashchange', () => { const k = location.hash.slice(1); if (keys.includes(k) && k !== curK) select(k); });
    select(curK);
  };

  R.projects = () => {
    const done = document.body.dataset.view === 'completed';
    const O = done ? PRJ_DONE : PRJ_ON;
    put('psub', [['projects.html', 'Ongoing', PRJ_ON.length, !done], ['projects-completed.html', 'Completed', PRJ_DONE.length, done]].map(([h, t, n, on]) => `<a href="${h}"${on ? ' class="on" aria-current="page"' : ''}>${t} <em>${n}</em></a>`).join(''));
    put('ptable', O.length ? grantsTable(O) : `<div class="empty"><b>${done ? 'No completed projects yet.' : 'No ongoing projects.'}</b></div>`);
    /* the period timeline is drawn for ongoing projects only */
    if (done || !O.length) { const g = document.getElementById('timeline'); if (g) g.hidden = true; return; }
    const lo = Math.floor(Math.min(...O.map(p => dec(p.start))));
    const hi = Math.ceil(Math.max(...O.map(p => dec(p.end) + 1 / 12)));
    const pc = v => (v - lo) / (hi - lo) * 100;
    const showNow = today >= lo && today <= hi;
    const tk = [];
    for (let y = lo; y <= hi; y++) tk.push(y);
    const tick = (y, i) => `<span class="${i % 2 ? 'odd' : ''}" style="left:${pc(y).toFixed(2)}%;${i === 0 ? 'transform:none' : i === tk.length - 1 ? 'transform:translateX(-100%)' : ''}">${y}</span>`;
    put('timeline', `<div class="ax"><span></span><div class="ticks">${tk.map(tick).join('')}</div></div>${O.map(p => {
      const a = pc(dec(p.start)), b = pc(dec(p.end) + 1 / 12);
      return `<div class="row"><div><b>${esc(p.ko)}</b><small>${esc(p.start)} – ${esc(p.end)}</small></div><div class="track"><div class="bar" style="left:${a.toFixed(2)}%;width:${(b - a).toFixed(2)}%"></div>${showNow ? `<div class="now-l" style="left:${pc(today).toFixed(2)}%"></div>` : ''}</div></div>`;
    }).join('')}${showNow ? `<div class="ax" style="margin-top:10px"><span></span><div class="ticks"><span class="nowlab" style="left:${pc(today).toFixed(2)}%">Today</span></div></div>` : ''}`);
    spy();
  };

  R.teaching = () => {
    put('courses', L.courses.map(c => `<article class="cc"><div class="lv">${esc(c.level)}</div><h3>${esc(c.ko)}</h3><div class="en">${esc(c.en)}</div>${c.topics && c.topics.length ? `<div class="tags">${c.topics.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>` : ''}<div class="bk"><b>Textbook</b>${esc(c.book)}</div><div class="terms">${c.track ? `<span class="tr">${esc(c.track)}</span>` : ''}${(c.terms || []).map(t => `<span>${esc(term(t))}</span>`).join('')}${c.termNote ? `<span>${esc(c.termNote)}</span>` : ''}</div></article>`).join(''));
  };

  R.news = () => {
    const N = L.news || [];
    const PER = Math.max(1, Math.round(+M.newsPerPage) || 10);
    const wrapL = $('#nlist'), view = $('#nview'), list = $('#newslist'), pager = $('#npager'), cnt = $('#ncount'), nq = $('#nq'), app = $('#newsapp');
    if (!wrapL || !view || !list || !pager) return;
    const baseTitle = document.title;
    const cats = [...new Set(N.map(n => n.cat))];
    let cat = '', q = '', pg = 1, last = -1;
    const fl = put('nfilt', ['', ...cats].map(c => `<button class="fbtn" type="button" data-c="${esc(c)}" aria-pressed="${!c}">${c ? esc(c) : '전체'}<em>${c ? N.filter(n => n.cat === c).length : N.length}</em></button>`).join(''));
    const hay = n => [n.title, n.cat, n.date, n.summary, ...paras(n).flat()].join(' ').toLowerCase();
    const filtered = () => N.map((n, i) => ({ n, i })).filter(({ n }) => (!cat || n.cat === cat) && (!q || hay(n).includes(q)));
    const pageOf = i => { const k = filtered().findIndex(x => x.i === i); return Math.floor((k >= 0 ? k : i) / PER) + 1; };
    const nums = (cur, total) => {
      if (total <= 7) return Array.from({ length: total }, (_, k) => k + 1);
      const s2 = new Set([1, total, cur - 1, cur, cur + 1]);
      if (cur <= 4) [2, 3, 4, 5].forEach(x => s2.add(x));
      if (cur >= total - 3) [total - 4, total - 3, total - 2, total - 1].forEach(x => s2.add(x));
      const a = [...s2].filter(x => x >= 1 && x <= total).sort((x, y) => x - y);
      const out = [];
      a.forEach((x, k) => { if (k && x - a[k - 1] > 1) out.push(0); out.push(x); });
      return out;
    };
    const row = ({ n, i }) => `<li class="nrow" data-i="${i}"><a href="#${nid(i)}">${emo(n, '📌')}<span class="nbody"><span class="nmeta"><span class="ctag">${esc(n.cat)}</span><time datetime="${esc(n.date)}">${esc(ymd(n.date))}</time>${(n.photos || []).length ? `<span class="npc">${IC.img}${n.photos.length}</span>` : ''}</span><span class="nt">${esc(n.title)}</span><span class="nx">${esc(plain(n))}</span><span class="go">자세히 보기 <i>→</i></span></span></a></li>`;
    const drawList = () => {
      const F = filtered();
      const total = Math.max(1, Math.ceil(F.length / PER));
      pg = Math.min(Math.max(1, pg), total);
      const part = F.slice((pg - 1) * PER, pg * PER);
      list.innerHTML = part.length ? part.map(row).join('') : '<li class="empty"><b>찾는 소식이 없습니다.</b>다른 분류나 검색어를 골라 보세요.</li>';
      cnt.textContent = `총 ${F.length}건 · ${pg} / ${total} 페이지`;
      const arrow = (to, cls, label, icon, off) => `<a class="pg ${cls}${off ? ' off' : ''}" href="#page-${to}" data-p="${to}" aria-label="${label}"${off ? ' aria-disabled="true" tabindex="-1"' : ''}>${icon}</a>`;
      pager.innerHTML = arrow(pg - 1, 'pp', 'Previous page', IC.left, pg === 1) + nums(pg, total).map(x => x ? `<a class="pg" href="#page-${x}" data-p="${x}"${x === pg ? ' aria-current="page"' : ''} aria-label="Page ${x}">${x}</a>` : '<span class="pg gap" aria-hidden="true">…</span>').join('') + arrow(pg + 1, 'pn', 'Next page', IC.right, pg === total);
    };
    const adj = (i, label, cls) => { const n = N[i]; return `<a class="adj ${cls}" href="#${nid(i)}"><small>${label}</small><b>${esc(n.title)}</b><time datetime="${esc(n.date)}">${esc(ymd(n.date))}</time></a>`; };
    const showArticle = i => {
      const n = N[i];
      last = i;
      const ph = n.photos || [], all = npics(n);
      document.title = `${n.title} | News | IRC Lab`;
      view.innerHTML = `<div class="nback"><a href="#page-${pageOf(i)}">${IC.left}<span>목록으로</span></a></div><header class="nhd"><div class="nmeta"><span class="ctag">${esc(n.cat)}</span><time datetime="${esc(n.date)}">${esc(longDate(n.date))}</time>${ph.length ? `<span class="npc">${IC.img}사진 ${ph.length}장</span>` : ''}</div><h2>${esc(n.title)}</h2></header>${nhero(n)}<div class="prose">${prose(n)}</div>${ph.length ? `<div class="nphs">${ph.map((p, k) => `<button type="button" data-k="${Math.max(0, all.findIndex(q => psrc(q) === psrc(p)))}" aria-label="사진 ${k + 1} 크게 보기"><img src="${esc(psrc(p))}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>` : ''}<div class="nact">${n.album ? `<a class="btn line sm" href="gallery.html#${esc(n.album)}">${IC.img}갤러리 앨범 보기</a>` : ''}${nlinks(n).map(l => ext(l.url, `${IC.link}${esc(l.text || '원문 기사')} ↗`, 'btn line sm')).join('')}<button class="btn line sm" type="button" data-copylink>${IC.link}링크 복사</button></div><nav class="nadj" aria-label="Other news">${i + 1 < N.length ? adj(i + 1, '← 이전 소식', 'prv') : '<span></span>'}${i > 0 ? adj(i - 1, '다음 소식 →', 'nxt') : '<span></span>'}</nav><div class="nend"><a class="btn line" href="#page-${pageOf(i)}">목록으로</a></div>`;
      /* wide pictures keep their own shape; tall ones (posters, certificates) sit whole on a blurred fill */
      const fg = $('.nfg', view);
      if (fg) {
        const fig = fg.closest('.nhero');
        const fit = () => { const r = fg.naturalWidth / fg.naturalHeight; if (!r) return; if (r < 1) fig.classList.add('tall'); else fig.style.setProperty('--ar', String(Math.min(Math.max(r, 4 / 3), 2.4))); };
        if (fg.complete) fit(); else fg.addEventListener('load', fit, { once: true });
      }
      wrapL.hidden = true;
      view.hidden = false;
      app.scrollIntoView({ behavior: 'auto' });
    };
    const showList = () => {
      document.title = baseTitle;
      view.hidden = true;
      wrapL.hidden = false;
      drawList();
    };
    const route = first => {
      const h = decodeURIComponent(location.hash.slice(1));
      const m = /^news-(\d+)$/.exec(h);
      if (m) { const i = N.length - +m[1]; if (i >= 0 && i < N.length) { showArticle(i); return; } }
      const p = /^page-(\d+)$/.exec(h);
      if (p) pg = +p[1];
      const wasArticle = !view.hidden || last >= 0;
      showList();
      if (first && !p) return;
      const r = last >= 0 ? $(`.nrow[data-i="${last}"]`, list) : null;
      if (r && wasArticle) r.scrollIntoView({ block: 'center' }); else app.scrollIntoView({ behavior: smooth() });
      last = -1;
    };
    if (fl) fl.addEventListener('click', e => {
      const b = e.target.closest('[data-c]'); if (!b) return;
      cat = b.dataset.c; pg = 1;
      $$('[data-c]', fl).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      drawList();
    });
    if (nq) nq.addEventListener('input', () => { q = nq.value.trim().toLowerCase(); pg = 1; drawList(); });
    pager.addEventListener('click', e => {
      const a = e.target.closest('[data-p]'); if (!a) return;
      e.preventDefault();
      const to = +a.dataset.p;
      if (a.classList.contains('off') || to === pg) return;
      if (location.hash === '#page-' + to) { pg = to; drawList(); app.scrollIntoView({ behavior: smooth() }); }
      else location.hash = 'page-' + to;
    });
    view.addEventListener('click', async e => {
      const k = e.target.closest('[data-k]');
      if (k && last >= 0) { const n = N[last]; PV.open({ title: n.title, meta: [[IC.cal, ymd(n.date)], [IC.tag, n.cat]], photos: npics(n) }, +k.dataset.k); return; }
      const c = e.target.closest('[data-copylink]');
      if (c) { try { await navigator.clipboard.writeText(location.href); tip(c, '링크를 복사했습니다', true); } catch (err) { tip(c, location.href, false); } }
    });
    window.addEventListener('hashchange', () => route(false));
    route(true);
  };

  R.gallery = () => {
    const A = albums().map((a, i) => ({ ...a, i, y: String(a.date || '').slice(0, 4), ph: a.photos || [] }));
    const N = L.news || [];
    const wrap = $('#albums'), gq = $('#gq'), gc = $('#gcount'), listW = $('#glistwrap'), view = $('#gview');
    if (!wrap) return;
    const baseTitle = document.title;
    let yr = '', q = '', cur = null;
    const ys = [...new Set(A.map(a => a.y).filter(Boolean))].sort().reverse();
    const gf = put('gfilt', ['', ...ys].map(y => `<button class="fbtn" type="button" data-y="${y}" aria-pressed="${!y}">${y || '전체'}<em>${y ? A.filter(a => a.y === y).length : A.length}</em></button>`).join(''));
    const viewSet = a => ({ title: a.title, meta: [[IC.cal, a.date], [IC.pin, a.place], [IC.tag, a.cat]], photos: a.ph });
    /* one card per album: cover photo, title, date and how many photos */
    const card = a => {
      const n = a.ph.length, p0 = a.ph[0];
      const cover = n ? `<span class="gcv"><img src="${esc(psrc(p0))}" alt="" loading="lazy" decoding="async"${pstyle(p0)}></span>` : `<span class="gcv none" aria-hidden="true">${esc(a.emoji || EMO[a.cat] || '📷')}</span>`;
      return `<a class="gcard" id="${esc(a.id)}" href="#${esc(a.id)}">${cover}<span class="gcb"><b class="gct">${esc(a.title)}</b><span class="gcm"><span>${esc(a.date)}${a.place ? ' · ' + esc(a.place) : ''}</span><span class="npc">${IC.img}${n ? n : '준비 중'}</span></span></span></a>`;
    };
    const draw = () => {
      const F = A.filter(a => (!yr || a.y === yr) && (!q || [a.title, a.cat, a.place, a.text, a.date].join(' ').toLowerCase().includes(q)));
      wrap.innerHTML = F.length ? `<div class="gcards">${F.map(card).join('')}</div>` : '<div class="empty"><b>찾는 앨범이 없습니다.</b>다른 연도나 검색어를 골라 보세요.</div>';
      if (gc) gc.textContent = `앨범 ${F.length}개 · 사진 ${F.reduce((t, a) => t + a.ph.length, 0)}장`;
    };
    /* one album: its photos in two columns, each opening the photo viewer */
    const showAlbum = a => {
      cur = a;
      const n = a.ph.length, k = N.findIndex(x => x.album === a.id);
      document.title = `${a.title} | Gallery | IRC Lab`;
      const meta = `${a.cat ? `<span class="ctag">${esc(a.cat)}</span>` : ''}<span>${esc(a.date)}</span>${a.place ? `<span>${esc(a.place)}</span>` : ''}<span class="npc">${IC.img}${n ? `사진 ${n}장` : '사진 준비 중'}</span>`;
      const pics = n ? `<div class="gphs${n === 1 ? ' n1' : ''}">${a.ph.map((p, j) => `<figure><button type="button" data-k="${j}" aria-label="사진 ${j + 1} 크게 보기"><img src="${esc(psrc(p))}" alt="${esc(pcap(p) || a.title)}" loading="lazy" decoding="async"></button>${pcap(p) ? `<figcaption>${esc(pcap(p))}</figcaption>` : ''}</figure>`).join('')}</div>` : '<div class="empty"><b>사진을 준비하고 있습니다.</b>곧 올릴 예정입니다.</div>';
      view.innerHTML = `<div class="nback"><a href="#" data-back>${IC.left}<span>목록으로 돌아가기</span></a></div><header class="nhd"><div class="nmeta">${meta}</div><h2>${esc(a.title)}</h2>${a.text ? `<p class="gx">${esc(a.text)}</p>` : ''}</header>${pics}<div class="nact">${k >= 0 ? `<a class="btn line sm" href="news.html#${nid(k)}">관련 소식 보기 <i>→</i></a>` : ''}<a class="btn line sm" href="#" data-back>목록으로</a></div>`;
      listW.hidden = true; view.hidden = false;
      view.scrollIntoView({ behavior: 'auto', block: 'start' });
    };
    const showList = back => {
      const was = cur; cur = null;
      document.title = baseTitle;
      if (view) view.hidden = true;
      if (listW) listW.hidden = false;
      draw();
      const c = back && was ? document.getElementById(was.id) : null;
      if (c) { c.scrollIntoView({ block: 'center' }); c.focus({ preventScroll: true }); }
    };
    const route = first => {
      const a = A.find(x => x.id === decodeURIComponent(location.hash.slice(1)));
      if (a && view && listW) showAlbum(a); else showList(!first);
    };
    if (gf) gf.addEventListener('click', e => {
      const b = e.target.closest('[data-y]'); if (!b) return;
      yr = b.dataset.y;
      $$('[data-y]', gf).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      draw();
    });
    if (gq) gq.addEventListener('input', () => { q = gq.value.trim().toLowerCase(); draw(); });
    if (view) view.addEventListener('click', e => {
      if (e.target.closest('[data-back]')) { e.preventDefault(); try { history.pushState(null, '', location.pathname + location.search); } catch (err) { location.hash = ''; } route(false); return; }
      const b = e.target.closest('[data-k]');
      if (b && cur) PV.open(viewSet(cur), +b.dataset.k);
    });
    window.addEventListener('hashchange', () => route(false));
    window.addEventListener('popstate', () => route(false));
    route(true);
  };

  R.contact = () => {
    const place = '국민대학교 공학관';
    const nv = `https://map.naver.com/p/search/${encodeURIComponent(place)}`;
    const kk = `https://map.kakao.com/?q=${encodeURIComponent(place)}`;
    const cp = psrc(M.campusPhoto) ? M.campusPhoto : null;
    put('contact', `<div><dl class="kv"><dt>Lab</dt><dd>${esc(M.nameEn)}<small>${esc(M.nameKo)}</small></dd><dt>PI</dt><dd>Prof. ${esc(L.pi.nameEn)}<small>${esc(L.pi.nameKo)} 교수</small></dd><dt>Email</dt><dd><a href="mailto:${esc(M.email)}">${esc(M.email)}</a></dd><dt>Phone</dt><dd>${esc(M.phone)}<small>${esc(M.phoneIntl)}</small></dd><dt>Address</dt><dd>${esc(M.addressKo)}<small>${esc(M.addressEn)}</small></dd></dl>${cp ? `<figure class="cph"><img src="${esc(psrc(cp))}" alt="${esc(pcap(cp) || M.univKo + ' 캠퍼스')}" loading="lazy" decoding="async"${pstyle(cp)}>${pcap(cp) ? `<figcaption>${IC.pin}${esc(pcap(cp))}</figcaption>` : ''}</figure>` : ''}</div><div><div class="mapc"><div class="k">Find us · 오시는 길</div><b>${esc(M.univKo)} 공학관 328호</b><span>${M.lat.toFixed(4)}° N, ${M.lng.toFixed(4)}° E</span><div class="btns">${ext(gmap, 'Google Maps ↗', 'btn solid sm')}${ext(nv, 'Naver Map ↗', 'btn line sm')}${ext(kk, 'Kakao Map ↗', 'btn line sm')}</div>${M.embedMap ? `<iframe class="mapf" title="Map of ${esc(M.univEn)}" loading="lazy" src="https://www.google.com/maps?q=${M.lat},${M.lng}&z=17&output=embed"></iframe>` : ''}</div><div class="jc"><h3>Join us</h3><p>${esc(L.join.en)}</p><p style="margin-top:6px">${esc(L.join.ko)}</p><div class="btns">${ext(M.links.recruit, 'Application form ↗', 'btn white')}</div></div></div>`);
  };

  (R[page] || (() => {}))();
  if (page === 'people') spy();
  onScroll();
})();
