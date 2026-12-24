{
const KEY = 'gniazdko-v1';
const INTERVALS = [1, 3, 7, 14, 30]; // dni do następnej powtórki
const STEPS = ['Powtórka', 'Słówka', 'Dialog', 'Ćwiczenia', 'Mówienie'];
const TOPICS = { praca: 'Praca', podroze: 'Podróże', silownia: 'Siłownia', odzywianie: 'Odżywianie', rozmowy: 'Rozmowy' };
const app = document.getElementById('app');

// ---------- pomocnicze ----------
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const day = (shift = 0) => {
  const d = new Date(); d.setDate(d.getDate() + shift);
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
};
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const plain = s => s.replace(/\*/g, '');
const plural = (n, one, few, many) => n === 1 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many;

// ---------- zapis postępu ----------
const clean = raw => {
  const s = { lessons: {}, cards: {}, days: [], next: '' };
  const isDay = d => /^\d{4}-\d\d-\d\d$/.test(d);
  if (!raw || typeof raw !== 'object') return s;
  for (const [k, v] of Object.entries(raw.lessons || {}))
    if (LESSONS[k] && v) s.lessons[k] = { step: Math.min(4, Math.max(0, v.step | 0)), done: isDay(v.done) ? v.done : '' };
  for (const [k, v] of Object.entries(raw.cards || {})) {
    const [l, w] = k.split('-');
    if (LESSONS[l]?.words[w] && v && isDay(v.due)) s.cards[k] = { b: Math.min(4, Math.max(0, v.b | 0)), due: v.due };
  }
  if (Array.isArray(raw.days)) s.days = [...new Set(raw.days.filter(isDay))].sort();
  if (isDay(raw.next)) s.next = raw.next;
  return s;
};
let st = clean(null), saved = true;
try { st = clean(JSON.parse(localStorage.getItem(KEY))); } catch { }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); saved = true; } catch { saved = false; } };
const active = () => { if (!st.days.includes(day())) st.days.push(day()); };
const due = () => Object.keys(st.cards).filter(k => st.cards[k].due <= day());
const stepOf = l => st.lessons[l]?.step || 0;
const streak = () => {
  let n = 0, i = st.days.includes(day()) ? 0 : -1;
  while (st.days.includes(day(i))) { n++; i--; }
  return n;
};
const upcoming = () => ORDER.find(i => stepOf(i) < 4) ?? ORDER.at(-1);
const place = l => ORDER.indexOf(l) + 1;
const current = () => {
  const today = ORDER.find(i => st.lessons[i]?.done === day() && stepOf(i) === 4);
  return today !== undefined && st.next !== day() ? today : upcoming();
};

// ---------- głos ----------
const synth = window.speechSynthesis;
const voice = () => {
  const v = synth.getVoices().filter(x => /^en/i.test(x.lang));
  return v.find(x => /en.GB/i.test(x.lang)) || v[0];
};
let talkRun = 0;
// Zapas: syntezator telefonu, gdy nagrania nie da się wczytać.
const robot = (text, slow, pitch, end) => {
  if (!synth) return end?.();
  const u = new SpeechSynthesisUtterance(text), v = voice();
  u.lang = v?.lang || 'en-GB'; if (v) u.voice = v;
  u.rate = slow ? .65 : .95; u.pitch = pitch;
  if (end) { u.onend = end; u.onerror = end; }
  synth.speak(u);
};
// Nagrania: jedna paczka MP3 na lekcję, spis w index.json { skrót zdania: [paczka, początek, długość] }.
const VOICES = 'voice1/', files = {}, player = new Audio();
const key = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.codePointAt(0), 16777619); return (h >>> 0).toString(36); };
const store = () => window.caches ? caches.open('gniazdko-voice1').catch(() => null) : Promise.resolve(null);
const load = async name => {
  const c = await store(), hit = await c?.match(VOICES + name);
  if (hit) return hit;
  const r = await fetch(VOICES + name);
  if (!r.ok) throw Error(name + ' ' + r.status);
  await c?.put(VOICES + name, r.clone()).catch(() => { });
  return r;
};
const file = (name, type) => files[name] ||= load(name).then(r => r[type]()).catch(e => { delete files[name]; throw e; });
let sayRun = 0;
const speak = async (text, slow, pitch = 1, end) => {
  const run = ++sayRun;
  try {
    const [n, from, len] = (await file('index.json', 'json'))[key(text)];
    const pack = await file(n + '.bin', 'arrayBuffer');
    if (run !== sayRun) return;
    URL.revokeObjectURL(player.src);
    player.src = URL.createObjectURL(new Blob([pack.slice(from, from + len)], { type: 'audio/mpeg' }));
    player.defaultPlaybackRate = player.playbackRate = slow ? .7 : 1;
    player.onended = end || null;
    await player.play();
  } catch { if (run === sayRun) robot(text, slow, pitch, end); }
};
// Wszystkie nagrania zapisują się w tle, żeby działały bez zasięgu.
const saveVoices = async () => {
  if (!window.caches || window.top !== window) return;
  try { for (const n of new Set(Object.values(await file('index.json', 'json')).map(x => x[0]))) await load(n + '.bin'); } catch { }
};
setTimeout(saveVoices, 3000);
const hush = () => { talkRun++; sayRun++; player.pause(); synth?.cancel(); };
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4zM16 9a5 5 0 0 1 0 6M19.4 18.4a9 9 0 0 0 0-12.8"/></svg>';
const sayBtns = t => `<div class="say"><button data-a="say" data-t="${esc(t)}">${SPK}Posłuchaj</button><button data-a="slow" data-t="${esc(t)}">Wolniej</button></div>`;

// ---------- widoki ----------
let S = null;          // trwająca sesja: zwykłe dane
let cat = '', query = '', group = '', msg = '';
const head = (h, p = '', look = 'calm') => `<header class="top ${look}"><div class="in"><h1>${h}</h1>${p && `<p>${p}</p>`}</div></header>`;

const cable = (l, fresh) => {
  const cols = ['#8b9196', '#8a5a36', '#17191b', '#1f7fd1', '#2f9444'];
  const d = due().length, n = stepOf(l);
  const on = [d === 0, n > 0, n > 1, n > 2, n > 3];
  const now = d && fresh === undefined ? 0 : n < 4 ? n + 1 : -1;
  const sub = [d ? `${d} ${plural(d, 'zwrot', 'zwroty', 'zwrotów')} do powtórzenia` : 'Dziś nic do powtórzenia', '7 nowych zwrotów', 'Posłuchaj i przeczytaj', '10 krótkich zadań', 'Powiedz swoje kwestie na głos'];
  const wires = cols.map((c, i) => {
    const y = 34 + i * 68, s = 146 + i * 12, x = on[i] ? 122 : 88;
    const p = `M30 ${s}C70 ${s} 50 ${y} ${x} ${y}`;
    return `<path d="${p}" stroke="var(${i === 2 ? '--edge' : '--line'})" stroke-width="13"/><path d="${p}" stroke="${c}" stroke-width="11"/>` +
      (i === 4 ? `<path d="${p}" stroke="#f2d21b" stroke-width="11" stroke-dasharray="9 9"/>` : '') +
      `<path d="${p}" transform="translate(0 -2.5)" stroke="#fff" stroke-opacity=".28" stroke-width="2.5"/>` +
      `<path d="M${x} ${y}h${on[i] ? 8 : 14}" stroke="#b8672f" stroke-width="7"/><path d="M${x} ${y - 1.5}h${on[i] ? 8 : 14}" stroke="#eba875" stroke-width="2"/>`;
  }).join('');
  return `<div class="cable"><svg viewBox="0 0 130 340" preserveAspectRatio="none" aria-hidden="true" fill="none">${wires}
    <path d="M-5 170h42" stroke="#33383b" stroke-width="76"/><path d="M-5 143h42" stroke="#fff" stroke-opacity=".2" stroke-width="8"/><path d="M-5 201h42" stroke="#000" stroke-opacity=".3" stroke-width="14"/><path d="M36 132v76" stroke="#0e1011" stroke-width="3"/></svg>
    <ol>${STEPS.map((t, i) => `<li class="${on[i] ? 'on' : ''} ${i === fresh ? 'fresh' : ''}"><button data-a="step" data-l="${l}" data-s="${i}" ${i === now ? 'aria-current="step"' : ''} ${(i === 0 && !d) || i > n + 1 ? 'disabled' : ''}><i class="screw"></i><span><b>${t}</b><small>${on[i] && i ? 'Zrobione' : sub[i]}</small></span></button></li>`).join('')}</ol></div>`;
};

const views = {
  dzis() {
    const l = current(), L = LESSONS[l], n = stepOf(l), d = due().length, s = streak();
    const nx = LESSONS[upcoming()];
    const all = LESSONS.every((_, i) => stepOf(i) === 4), fin = n === 4;
    const label = d ? 'Zacznij od powtórki' : fin ? (all ? 'Poćwicz mówienie' : 'Zacznij kolejną lekcję') : n ? 'Dalej: ' + STEPS[n + 1].toLowerCase() : 'Zacznij lekcję';
    return `<header class="top"><div class="in"><p class="meta"><span>Lekcja ${place(l)} z ${LESSONS.length}, ${TOPICS[L.topic].toLowerCase()}</span><span>${s ? `${s} ${plural(s, 'dzień', 'dni', 'dni')} z rzędu` : ''}</span></p>
      <h1>${L.title}</h1><p>${fin ? (all ? 'Cały kurs za Tobą. Zwroty nadal będą wracać do powtórki.' : `Na dziś gotowe, następna będzie „${nx.title}”`) : L.scene}</p></div></header>
      <div class="box"><div class="in">${cable(l)}<div class="gap"><button class="go" data-a="${d ? 'step' : fin ? (all ? 'step' : 'next') : 'step'}" data-l="${l}" data-s="${d ? 0 : fin ? 4 : n + 1}">${label}</button></div></div></div>
      ${saved ? '' : '<div class="in gap"><p class="note">Postęp się nie zapisuje. Otwórz aplikację poza trybem prywatnym.</p></div>'}`;
  },
  lekcje() {
    const up = upcoming();
    return `${head('Lekcje', 'Rób po kolei albo wybierz temat, który Ci się dziś przyda')}<div class="in"><div class="tabs">${['', ...Object.keys(TOPICS)].map(t => `<button data-a="cat" data-c="${t}" aria-pressed="${cat === t}">${t ? TOPICS[t] : 'Wszystkie'}</button>`).join('')}</div>
      <ul class="list">${ORDER.map(i => [LESSONS[i], i]).map(([L, i]) => cat && cat !== L.topic ? '' : `<li class="${stepOf(i) === 4 ? 'on' : ''} ${i === up && stepOf(i) < 4 ? 'next' : ''}"><button data-a="step" data-l="${i}" data-s="${stepOf(i) % 4 + 1}"><i class="screw"></i><span><b>${place(i)}. ${L.title}</b><small>${stepOf(i) === 4 ? 'Ukończona' : stepOf(i) ? `W trakcie, ${stepOf(i)} z 4 części za Tobą` : L.scene}</small></span><em>${TOPICS[L.topic]}</em></button></li>`).join('')}</ul></div>`;
  },
  sciaga() {
    return `${head('Ściąga', 'Gotowe zdania na budowę, w podróż i do rozmowy. Dotknij, żeby posłuchać.')}<div class="in"><p class="sos"><span><b>113</b> karetka</span><span><b>110</b> straż</span><span><b>112</b> policja</span></p>
      <input id="q" type="search" placeholder="Szukaj po polsku lub angielsku" aria-label="Szukaj zwrotu" value="${esc(query)}"><div class="tabs">${['', ...new Set(PHRASES.map(p => p.cat))].map(c => `<button data-a="group" data-c="${c}" aria-pressed="${group === c}">${c || 'Wszystkie'}</button>`).join('')}</div><div id="hits">${hits()}</div></div>`;
  },
  postep() {
    const cards = Object.values(st.cards), known = cards.filter(c => c.b >= 3).length, done = LESSONS.filter((_, i) => stepOf(i) === 4).length, s = streak();
    return `<header class="top calm"><div class="in"><h1>Postęp</h1><div class="figs">
      <div><b>${s}</b><span>${plural(s, 'dzień', 'dni', 'dni')} z rzędu</span></div><div><b>${done}</b><span>${plural(done, 'ukończona lekcja', 'ukończone lekcje', 'ukończonych lekcji')}</span></div><div><b>${known}</b><span>dobrze zapamiętane, z ${cards.length} poznanych</span></div></div></div></header>
      <div class="in"><section><h2>Ostatnie 7 dni</h2><ol class="week">${[-6, -5, -4, -3, -2, -1, 0].map(i => { const d = new Date(); d.setDate(d.getDate() + i); const ok = st.days.includes(day(i)); return `<li class="${ok ? 'on' : ''}"><i class="screw"></i>${['nd', 'pn', 'wt', 'śr', 'czw', 'pt', 'sb'][d.getDay()]}<span class="sr">${ok ? ', była nauka' : ', bez nauki'}</span></li>`; }).join('')}</ol></section>
      <section><h2>Tematy</h2>${Object.entries(TOPICS).map(([t, n]) => {
        const a = LESSONS.map((L, i) => L.topic === t ? stepOf(i) : -1).filter(x => x >= 0), k = a.filter(x => x === 4).length;
        return `<div class="tp"><div><span>${n}</span><span>${k} z ${a.length}</span></div><i style="--p:${k / a.length * 100}%"></i></div>`;
      }).join('')}</section>
      <section><h2>Zmieniasz telefon?</h2><p class="note">Postęp zapisuje się tylko na tym telefonie. Skopiuj kod, wyślij go sobie i wklej na nowym.</p>
      <div class="gap"><button class="alt" data-a="copy">Skopiuj kod</button></div>
      <details><summary>Mam kod ze starego telefonu</summary><textarea id="code" rows="4" aria-label="Kod kopii"></textarea><button class="alt" style="margin-top:10px" data-a="load">Wczytaj kod i zastąp obecny postęp</button></details>
      <p role="status" class="gap">${esc(msg)}</p></section></div>`;
  }
};
const hits = () => {
  const q = query.trim().toLowerCase(), r = PHRASES.filter(p => q ? (p.en + ' ' + p.pl).toLowerCase().includes(q) : !group || p.cat === group);
  if (!r.length) return '<p class="gap">Nic nie znalazłem. Wpisz krótsze słowo, np. „kabel”.</p>';
  return [...new Set(r.map(p => p.cat))].map(c => `<section><h2>${c}</h2><ul class="list">${r.filter(p => p.cat === c).map(p => `<li><button data-a="say" data-t="${esc(p.en)}"><span><b lang="en">${esc(p.en)}</b><small>${esc(p.pl)}</small></span>${SPK}</button></li>`).join('')}</ul></section>`).join('');
};

// ---------- sesje ----------
const mark = s => esc(s).replace(/\*(.+?)\*/, '<mark>$1</mark>');
const exercises = l => {
  const L = LESSONS[l], w = mix(L.words);
  const pick = w.slice(0, 3).map(x => ({ k: 'pick', q: x.pl, a: x.en, o: mix([x.en, ...mix(L.words.filter(y => y !== x)).slice(0, 3).map(y => y.en)]), say: x.en }));
  const gap = w.slice(3, 6).map(x => ({ k: 'gap', ex: x.ex, q: x.pl, a: x.ex.match(/\*(.+?)\*/)[1], say: plain(x.ex) }));
  const order = mix(sentences(L)).slice(0, 2).map(t => {
    const a = t.en.replace(/[.?!]$/, '').split(' ');
    if (!/^I\b/.test(a[0])) a[0] = a[0][0].toLowerCase() + a[0].slice(1);
    return { k: 'order', q: t.pl, a: a.join(' '), full: t.en, w: mix(a), say: t.en };
  });
  const quiz = L.quiz.map(z => ({ k: 'pick', about: 1, q: z.q, a: z.a[0], o: mix(z.a) }));
  return [...quiz, ...pick, ...gap, ...order];
};
const start = (l, s) => {
  hush();
  const L = LESSONS[l];
  const items = [
    () => mix(due()).slice(0, 20),
    () => L.words.map((_, i) => i),
    () => [0],
    () => exercises(l),
    () => L.talk.map((t, i) => t.who === 'Ty' ? i : -1).filter(i => i >= 0)
  ][s]();
  if (!items.length) return;
  S = { l, s, items, i: 0, open: false, ans: null, put: [], typed: '', miss: 0, total: items.length, again: [], pl: false, end: false };
  if (location.hash !== '#lekcja') location.hash = 'lekcja';
  render(true);
};
const advance = () => {
  hush();
  S.i++; S.open = false; S.ans = null; S.put = []; S.typed = '';
  if (S.i >= S.items.length) finish();
  render(true);
};
const finish = () => {
  S.end = true; active();
  if (S.s) {
    const p = st.lessons[S.l] ||= { step: 0, done: '' };
    if (S.s === 1) LESSONS[S.l].words.forEach((_, i) => st.cards[S.l + '-' + i] ||= { b: 0, due: day(1) });
    if (S.s === p.step + 1) { p.step = S.s; if (p.step === 4) p.done = day(); }
  }
  save();
};
const grade = ok => {
  const id = S.items[S.i], c = st.cards[id];
  if (ok) { if (!S.again.includes(id)) { c.b = Math.min(4, c.b + 1); c.due = day(INTERVALS[c.b]); } }
  else { c.b = 0; c.due = day(1); S.miss++; if (!S.again.includes(id)) S.again.push(id); S.items.push(id); }
  active(); save(); advance();
};
const check = v => {
  if (S.ans) return;
  const it = S.items[S.i], ok = norm(v) === norm(it.a);
  S.ans = { v, ok };
  if (!ok) { S.miss++; S.items.push({ ...it }); }
  render();
  if (it.say) speak(it.say);
};

const stepViews = [
  () => { // powtórka
    const [l, w] = S.items[S.i].split('-'), x = LESSONS[l].words[w];
    return `<div class="mid"><p class="note">Jak powiesz to po angielsku?</p><h1 class="gap">${x.pl}</h1>` + (S.open
      ? `<p class="word gap" lang="en">${x.en}</p>${sayBtns(x.en)}<div class="ex" lang="en">${mark(x.ex)}</div></div><div class="row act"><button class="alt" data-a="bad">Nie pamiętam</button><button class="go" data-a="good">Pamiętam</button></div>`
      : `</div><div class="act"><button class="go" data-a="open">Pokaż odpowiedź</button></div>`);
  },
  () => { // słówka
    const x = LESSONS[S.l].words[S.items[S.i]];
    return `<div class="mid"><p class="word" lang="en">${x.en}</p><p class="pl">${x.pl}</p>${sayBtns(x.en)}<div class="ex" lang="en">${mark(x.ex)}<div class="say"><button data-a="say" data-t="${esc(plain(x.ex))}">${SPK}Całe zdanie</button></div></div></div>
      <div class="row act">${S.i ? '<button class="alt" data-a="back">Wstecz</button>' : ''}<button class="go" data-a="fwd">Dalej</button></div>`;
  },
  () => { // dialog
    const L = LESSONS[S.l];
    return `<h1 class="gap">${L.title}</h1><p class="pl">${L.scene}</p><div class="say"><button data-a="all">${SPK}Cała rozmowa</button><button data-a="pl" aria-pressed="${S.pl}">${S.pl ? 'Ukryj tłumaczenie' : 'Pokaż tłumaczenie'}</button></div>
      <div class="talk">${L.talk.map((t, i) => `<button data-a="line" data-i="${i}" class="${t.who === 'Ty' ? 'me' : ''}"><small>${t.who}</small><span lang="en">${esc(t.en)}</span>${S.pl ? `<em>${esc(t.pl)}</em>` : ''}</button>`).join('')}</div>
      <div class="act"><button class="go" data-a="fwd">Dalej</button></div>`;
  },
  () => { // ćwiczenia
    const it = S.items[S.i], A = S.ans;
    let h = '';
    if (it.k === 'pick') h = `<p class="note">${it.about ? 'Pamiętasz rozmowę?' : 'Jak to będzie po angielsku?'}</p><h2 class="gap" ${it.about ? 'lang="en"' : ''}>${esc(it.q)}</h2><div class="opts" lang="en">${it.o.map(o => `<button data-a="pick" data-t="${esc(o)}" class="${A ? o === it.a ? 'good' : o === A.v ? 'wrong' : '' : ''}" ${A ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
    if (it.k === 'gap') h = `<p class="note">Uzupełnij zdanie</p><div class="ex" lang="en">${esc(it.ex).replace(/\*.+?\*/, `<b>${it.a.split(' ').map(w => w[0] + '_'.repeat(Math.max(2, Math.min(8, w.length - 1)))).join(' ')}</b>`)}</div><p class="pl">${it.q}</p>${A ? '' : sayBtns(it.say)}
      <form id="f" class="gap"><input id="typed" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Brakujące słowa" value="${esc(A ? A.v : S.typed)}" ${A ? 'disabled' : ''}>${A ? '' : '<button class="go" style="margin-top:12px">Sprawdź</button>'}</form>`;
    if (it.k === 'order') h = `<p class="note">Ułóż zdanie ze słów</p><h2 class="gap">${esc(it.q)}</h2><div class="chips ans" lang="en">${S.put.map((n, i) => `<button data-a="unput" data-i="${i}" ${A ? 'disabled' : ''}>${esc(it.w[n])}</button>`).join('')}</div>
      <div class="chips" lang="en">${it.w.map((w, n) => S.put.includes(n) ? '' : `<button data-a="put" data-i="${n}">${esc(w)}</button>`).join('')}</div>${A ? '' : `<div class="act"><button class="go" data-a="order" ${S.put.length < it.w.length ? 'disabled' : ''}>Sprawdź</button></div>`}`;
    if (A) h += `<div class="res ${A.ok ? 'y' : 'n'}" role="status"><b>${A.ok ? 'Dobrze' : 'Nie tym razem'}</b>${A.ok ? '' : `Poprawnie: <span lang="en">${esc(it.full || it.a + '.')}</span> Spróbujesz jeszcze raz na końcu.`}</div><div class="act"><button class="go" data-a="fwd">Dalej</button></div>`;
    return h;
  },
  () => { // mówienie
    const T = LESSONS[S.l].talk, i = S.items[S.i], t = T[i], prev = i && T[i - 1].who !== 'Ty' ? T[i - 1] : null;
    return `<div class="mid"><p class="note">Powiedz to na głos po angielsku</p>${prev ? `<div class="talk"><button data-a="say" data-t="${esc(prev.en)}"><small>${prev.who}</small><span lang="en">${esc(prev.en)}</span></button></div>` : ''}<h2 class="gap">${esc(t.pl)}</h2>` + (S.open
      ? `<div class="ex" lang="en">${esc(t.en)}${sayBtns(t.en)}</div><p class="note gap">Nie musi być słowo w słowo. Ważne, żeby rozmówca Cię zrozumiał.</p></div><div class="row act"><button class="alt" data-a="retry">Powtórzę później</button><button class="go" data-a="fwd">Powiedziałem</button></div>`
      : `</div><div class="act"><button class="go" data-a="open">Pokaż, jak to brzmi</button></div>`);
  }
];
const endView = () => {
  const n = S.s === 0 ? stepOf(S.l) + 1 : S.s + 1, more = n <= 4;
  const good = S.s === 3 ? S.total - new Set(S.items.slice(S.total).map(x => x.k + x.q)).size : 0;
  const info = [`${S.again.length ? `Pamiętasz ${S.total - S.again.length} z ${S.total}, reszta wróci jutro` : `Pamiętasz wszystkie: ${S.total}`}`,
    'Jutro sprawdzisz, ile z tych zwrotów pamiętasz', 'Teraz zobacz, ile zostało w głowie', `Od razu dobrze: ${good} z ${S.total}`, 'Zwroty z tej lekcji wrócą jutro w powtórce'][S.s];
  return `${head(S.s === 4 ? 'Lekcja skończona' : STEPS[S.s] + ': gotowe', info, '')}<div class="box"><div class="in">${cable(S.l, S.s)}</div></div>
    <div class="in act stack">${more ? `<button class="go" data-a="step" data-l="${S.l}" data-s="${n}">Dalej: ${STEPS[n].toLowerCase()}</button>` : ''}<button class="${more ? 'alt' : 'go'}" data-a="close">${more ? 'Na razie tyle' : 'Zakończ'}</button></div>`;
};

const render = top => {
  document.body.classList.toggle('run', !!S);
  const name = views[location.hash.slice(1)] ? location.hash.slice(1) : 'dzis';
  if (S?.end) app.innerHTML = endView();
  else if (S) app.innerHTML = `<div class="in step"><div class="bar"><button data-a="close" aria-label="Zamknij"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button><i style="--p:${(S.i + 1) / S.items.length * 100}%"></i><span class="note">${STEPS[S.s]}${S.items.length > 1 ? ` ${S.i + 1}/${S.items.length}` : ''}</span></div>${stepViews[S.s]()}</div>`;
  else app.innerHTML = views[name]();
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (top) { scrollTo(0, 0); app.focus({ preventScroll: true }); }
  else if (S?.ans) app.querySelector('[data-a=fwd]').focus({ preventScroll: true });
};

// ---------- zdarzenia ----------
const playAll = () => {
  hush(); const run = talkRun, T = LESSONS[S.l].talk;
  const go = i => {
    document.querySelectorAll('.talk .now').forEach(e => e.classList.remove('now'));
    if (run !== talkRun || i >= T.length) return;
    const el = document.querySelector(`.talk [data-i="${i}"]`);
    el?.classList.add('now'); el?.scrollIntoView({ block: 'nearest' });
    speak(T[i].en, false, T[i].who === 'Ty' ? 1 : .8, () => run === talkRun && go(i + 1));
  };
  go(0);
};
const encode = () => btoa(JSON.stringify(st));
const acts = {
  say: d => { hush(); speak(d.t); }, slow: d => { hush(); speak(d.t, true); },
  step: d => start(+d.l, +d.s),
  next: () => { st.next = day(); save(); start(current(), 1); },
  close: () => { if (location.hash === '#lekcja') history.back(); else { hush(); S = null; render(true); } },
  open: () => { S.open = true; render(); const it = S.s ? LESSONS[S.l].talk[S.items[S.i]].en : LESSONS[S.items[S.i].split('-')[0]].words[S.items[S.i].split('-')[1]].en; speak(it); },
  fwd: advance, back: () => { hush(); S.i--; render(true); },
  good: () => grade(true), bad: () => grade(false),
  retry: () => { S.items.push(S.items[S.i]); advance(); },
  all: playAll, pl: () => { hush(); S.pl = !S.pl; render(); },
  line: d => { hush(); const t = LESSONS[S.l].talk[d.i]; speak(t.en, false, t.who === 'Ty' ? 1 : .8); },
  pick: d => check(d.t),
  put: d => { S.put.push(+d.i); render(); }, unput: d => { S.put.splice(+d.i, 1); render(); },
  order: () => check(S.put.map(n => S.items[S.i].w[n]).join(' ')),
  cat: d => { cat = d.c; render(); }, group: d => { group = d.c; query = ''; render(); },
  copy: async () => {
    try { await navigator.clipboard.writeText(encode()); msg = 'Kod skopiowany'; render(); }
    catch { msg = 'Telefon nie pozwolił skopiować kodu. Zaznacz go w polu powyżej i skopiuj ręcznie.'; render(); document.querySelector('details').open = true; document.getElementById('code').value = encode(); }
  },
  load: () => {
    try {
      const raw = JSON.parse(atob(document.getElementById('code').value.trim()));
      if (!raw?.lessons || !raw.cards) throw 0;
      st = clean(raw); save(); msg = 'Postęp wczytany';
    } catch { msg = 'Kod jest niepełny. Skopiuj go jeszcze raz w całości. Obecny postęp się nie zmienił.'; }
    render();
  }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) acts[b.dataset.a](b.dataset); });
document.addEventListener('submit', e => { e.preventDefault(); const v = document.getElementById('typed').value; if (v.trim()) check(v); });
document.addEventListener('input', e => {
  if (e.target.id === 'q') { query = e.target.value; document.getElementById('hits').innerHTML = hits(); }
  if (e.target.id === 'typed') S.typed = e.target.value;
});
const home = () => { if (location.hash === '#lekcja' && !S) history.replaceState(null, '', '#dzis'); };
addEventListener('hashchange', () => {
  if (location.hash === '#lekcja' && S) return;
  hush(); S = null; msg = ''; home(); render(true);
});
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); else if (!S && !/^(sciaga|postep)$/.test(location.hash.slice(1))) render(); });

// ---------- start ----------
const boot = d => { if (d?.S) S = d.S; if (typeof d?.query === 'string') query = d.query; home(); render(); };
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S, query }));
if (hot?.ready) hot.ready(boot); else boot(hot?.data);
if ('serviceWorker' in navigator && window.top === window && /^http/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { });
}
