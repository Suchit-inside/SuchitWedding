/* ============================================================
   Keshav & Deepshikha — Main Invite (the groom's side)
   Intro (nikhil-weds-divya's ribbon film, the KD monogram) · Hero ·
   Invitation · Celebrations · Gallery · Blessings · RSVP · Countdown.
   Hindi by default; the corner switch flips to English at any time.
   ============================================================ */

const CFG = { reducedMotion: false };


/* ============================================================
   LANGUAGE — Hindi (the markup) or English
   Every line marked data-i18n="key" takes EN[key] in English and its own
   original HTML back in Hindi (read off the page the first time, so the
   Hindi lives in one place only); data-i18n-aria does the same for an
   aria-label. Lines script.js writes itself come from STR. Only an
   explicit ?lang=en (or #en) link opens in English; nothing is
   remembered, so every visit starts in Hindi.
============================================================ */
const EN = {
  'intro.aria': 'Wedding invitation — tap for music',
  'intro.line': '|| Atta Dipa Bhava ||',

  'hero.aria': 'Suchit and Dr. Ruchita',
  'hero.eyebrow': 'The wedding of',
  'name.bride': 'Dr. Ruchita',
  'name.groom': 'Suchit',
  'hero.amp': '&amp;',
  'hero.date': '10<sup>th</sup> January 2027',
  'hero.scroll': 'Scroll',

  'inv.aria': 'Wedding invitation',
  'inv.cornerL': '||&nbsp;Atta Deep Bhava&nbsp;||',
  'inv.cornerR': '||&nbsp;Prajna Shila Karuna&nbsp;||',
  'inv.sacred': 'Wedding Ceremony',
  'inv.bless': '|| With the Blessings of ||<br>Late Mrs. Shantabai &amp; Late Mr. Devrao Somkuwar',
  'inv.request': 'As they embark on this journey of love and togetherness, we,<br>Mrs. Sunanda &amp; Mr. Waman Somkuwar<br><span class="inv-place">(Nagpur.)</span><br>request the honour of your presence at the wedding of our beloved son',
  'inv.honorBride': 'Upasika &bull; Ayu.',
  'inv.kinBride': 'Daughter of Mrs. Dhammajyoti &amp; Mr. Tirtharaj Sontakke<br><span class="inv-place">(Vaishali Nagar, Bhandara.)</span>',
  'inv.with': 'With',
  'inv.honorGroom': 'Upasak &bull; Ayu.',
  'inv.kinGroom': 'Eldest son of Mrs. Sunanda &amp; Mr. Waman Somkuwar<br><span class="inv-place">Nagpur</span>',
  'inv.close': 'We would be honoured by your presence and blessings as we begin this new journey together.',

  'ev.eyebrow': '09 &ndash; 10 January 2027',
  'ev.title': 'The Celebrations',
  'ev.d09': '09<sup>th</sup>',
  'ev.d10': '10<sup>th</sup>',
  'ev.m09': 'Saturday, January 2027',
  'ev.m10': 'Sunday, January 2027',
  'ev.mata': 'Buddha Vandana',
  'ev.mataTime': '11:00 AM',
  'ev.haldi': 'Haldi',
  'ev.nagpur': 'Native Place',
  'ev.mamera': 'Baraat Swagat',
  'ev.t1400': '2:00 PM',
  'ev.t1815': '6:15 PM',
  'ev.sangeet': 'Sangeet Evening',
  'ev.t1900': '7:00 PM',
  'ev.baraat': 'Baraat Departure',
  'ev.t1730': '4:30 PM',
  'ev.wedding': 'Wedding Ceremony',
  'ev.t1830': '6:30 PM',
  'ev.princess': '&ldquo;Princess Lawns&rdquo;',
  'ev.reception': 'Swaruchi Bhoj',
  'ev.dinner': 'Immediately after the wedding ceremony',

  'gl.eyebrow': 'With our loved ones',
  'gl.title': 'Cherished Moments',
  'gl.hint': 'Tap a photo to see it in full',

  'bl.title': 'Awaiting to Welcome You',
  'bl.head': 'The Somkuwar Family',
  'bl.line1': 'Late Mrs. Shantabai &amp; Late Mr. Devrao Somkuwar',
  'bl.line2': 'Mrs. Sunanda &amp; Mr. Waman Somkuwar',
  'bl.line3': 'Mr. Gautam Somkuwar &amp; Mrs. Sushila G. Somkuwar &bull; Late Mr. Raju Somkuwar &amp; Smt. Vandana R. Somkuwar',
  'bl.line4': 'Mr. Sanjay Somkuwar &amp; Mrs. Jyoti S. Somkuwar &bull; Mr. Chandramani Ramtekkar &amp; Mrs. Bhagyashree C. Ramtekkar',
  'bl.line5': 'Mr. Pramod Ramtekkar &amp; Mrs. Vaishali P. Ramtekkar',

  'rsvp.heading': 'RSVP',
  'rsvp.note': 'We are only a call away for timings, travel, or anything at all.',
  'rsvp.p1': 'Mr. Sanjay Devrao Somkuwar',
  'rsvp.p2': 'Mr. Aniket Waman Somkuwar',

  'cd.aria': 'Countdown to the wedding',
  'cd.head': 'Countdown to Forever',
  'cd.days': 'Days',
  'cd.hours': 'Hours',
  'cd.minutes': 'Minutes',
  'cd.seconds': 'Seconds',
  'cd.done': 'The celebrations have begun',
  'cd.cal': 'Add to Google Calendar',

  'nav.couple': 'Suchit &amp; Dr. Ruchita',
  'nav.home': 'Home',
  'nav.invite': 'The Invitation',
  'nav.countdown': 'The Countdown'
};

const STR = {
  hi: {
    'title': 'सुचित एवं डॉ. रुचिता — मंगल परिणय निमंत्रण',
    'music.play': 'संगीत चलाएँ',
    'music.pause': 'संगीत रोकें',
    'menu.open': 'सूची खोलें',
    'menu.close': 'सूची बंद करें',
    'switch': 'हिन्दी (Hindi)',
    'cd.live': 'विवाह में {d} दिन, {h} घंटे शेष'
  },
  en: {
    'title': 'Suchit & Dr. Ruchita — Wedding Invitation',
    'music.play': 'Play music',
    'music.pause': 'Pause music',
    'menu.open': 'Open the menu',
    'menu.close': 'Close the menu',
    'switch': 'हिन्दी (Hindi)',
    'cd.live': '{d} days, {h} hours to the wedding'
  }
};

let LANG = 'en';
const langHooks = [];

/* a line script.js writes, in the current language; {x} filled from vars */
function t(key, vars) {
  let s = STR[LANG][key];
  if (s === undefined) s = STR.hi[key] || '';
  if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(vars[k]); });
  return s;
}
function onLang(fn) { langHooks.push(fn); }

/* ============================================================
   KRUTI DEV — the Hindi body face
   Kruti Dev 010 is a legacy (pre-Unicode) face: its Devanagari sits on
   Latin keys. The wording stays Unicode everywhere above; each Hindi text
   node is re-set as it lands on the page, its Devanagari words typed in
   Kruti's key code (.kd, aria-hidden) with the real Unicode beside it
   (.sr-only) for screen readers, search and copy. Spaces, digits and
   punctuation stay in the line's own face. Lines that are later split by
   script (the venue's typed aksharas, the invite's revealed words) are
   only converted once split, so the splitting always reads Unicode.
============================================================ */
const KD_C = 'कखगघङचछजझञटठडढणतथदधनपफबभमयरलळवशषसह';
const KD_FULL = { क: 'd', ख: '[k', ग: 'x', घ: '?k', ङ: '³', च: 'p', छ: 'N', ज: 't', झ: '>', ञ: '¥', ट: 'V', ठ: 'B', ड: 'M', ढ: '<', ण: '.k', त: 'r', थ: 'Fk', द: 'n', ध: '/k', न: 'u', प: 'i', फ: 'Q', ब: 'c', भ: 'Hk', म: 'e', य: ';', र: 'j', ल: 'y', ळ: 'G', व: 'o', श: "'k", ष: '"k', स: 'l', ह: 'g' };
const KD_HALF = { क: 'D', ख: '[', ग: 'X', घ: '?', च: 'P', ज: 'T', झ: '÷', ण: '.', त: 'R', थ: 'F', ध: '/', न: 'U', प: 'I', फ: '¶', ब: 'C', भ: 'H', म: 'E', य: '¸', ल: 'Y', व: 'O', श: "'", ष: '"', स: 'L' };
/* whole clusters with a glyph of their own, longest first */
const KD_LIG = [
  ['क्ष्', '{'], ['क्ष', '{k'], ['त्र्', '«'], ['त्र', '='], ['ज्ञ', 'K'], ['श्र', 'J'], ['द्ध', ')'], ['द्य', '|'], ['द्व', '}'],
  ['त्त्', 'Ù'], ['त्त', 'Ùk'], ['क्र', 'Ø'], ['द्र', 'æ'], ['ह्र', 'ºz'], ['ट्र', 'Vª'], ['ड्र', 'Mª'], ['छ्र', 'Nª'],
  ['दृ', '–'], ['कृ', '—'], ['हृ', 'â'], ['ह्म', 'ã'], ['ह्य', 'á'], ['ह्न', 'à'], ['द्द', 'í'], ['रु', '#'], ['रू', ':'],
  ['ड़', 'M+'], ['ढ़', '<+'], ['ज़', 't+'], ['फ़', 'Q+'], ['क़', 'd+'], ['ग़', 'x+'], ['ख़', '[+k'], ['य़', ';+']
].map(([u, k]) => [u.normalize('NFD'), k]);
const KD_VOW = { अ: 'v', आ: 'vk', इ: 'b', ई: 'bZ', उ: 'm', ऊ: 'Å', ए: ',', ऐ: ',s', ओ: 'vks', औ: 'vkS', ऋ: '_', ऑ: 'v‚' };
const KD_MAT = { 'ा': 'k', 'ी': 'h', 'ु': 'q', 'ू': 'w', 'ृ': '`', 'े': 's', 'ै': 'S', 'ो': 'ks', 'ौ': 'kS', 'ं': 'a', 'ँ': '¡', 'ः': '%', 'ॉ': '‚', '़': '+', '्': '~', '।': 'A', '॥': 'AA', 'ॅ': 'W' };
const kdIsC = (ch) => KD_C.indexOf(ch) !== -1;

/* one Devanagari word, Unicode -> Kruti key code. Kruti is typed in
   visual order: ि goes before its consonant cluster, and a reph (र् over
   the next letter) goes after the cluster and its vowel signs as Z.
   Checked by round-tripping every Hindi word on the page through an
   independent Kruti -> Unicode converter. */
function toKruti(word) {
  const a = Array.from(word.normalize('NFC').replace(/[क़-य़]/g, (c) => c.normalize('NFD')));
  for (let i = 0; i < a.length - 2; i++) {
    if (a[i] === 'र' && a[i + 1] === '्' && kdIsC(a[i + 2]) && a[i - 1] !== '्') {
      let j = i + 2;
      while (a[j + 1] === '्' && kdIsC(a[j + 2])) j += 2;
      j++;
      if (a[j] === '़') j++;
      while (j < a.length && 'ािीुूृेैोौॉ'.indexOf(a[j]) !== -1) j++;
      a.splice(i, 2);
      a.splice(j - 2, 0, '');
      i--;
    }
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== 'ि') continue;
    let j = i - 1;
    if (a[j] === '़') j--;
    while (j - 2 >= 0 && a[j - 1] === '्' && kdIsC(a[j - 2])) j -= 2;
    if (j < 0) continue;
    a.splice(i, 1);
    a.splice(j, 0, '');
  }
  const s = a.join('');
  let out = '';
  for (let i = 0; i < s.length;) {
    const ch = s[i];
    if (ch === '') { out += 'Z'; i++; continue; }
    if (ch === '') { out += 'f'; i++; continue; }
    const lig = KD_LIG.find(([u]) => s.startsWith(u, i));
    if (lig) { out += lig[1]; i += lig[0].length; continue; }
    if (kdIsC(ch) && s[i + 1] === '्' && s[i + 2] === 'र') { out += KD_FULL[ch] + 'z'; i += 3; continue; }
    if (kdIsC(ch) && s[i + 1] === '्') { out += KD_HALF[ch] || KD_FULL[ch] + '~'; i += 2; continue; }
    if (kdIsC(ch)) { out += KD_FULL[ch]; i++; continue; }
    if (ch === 'ई' && s[i + 1] === 'ं') { out += 'b±'; i += 2; continue; }
    if (KD_VOW[ch]) { out += KD_VOW[ch]; i++; continue; }
    if (KD_MAT[ch] !== undefined) { out += KD_MAT[ch]; i++; continue; }
    if (ch === '‌' || ch === '‍') { i++; continue; }
    return null; /* a letter Kruti has no key for: the word stays Unicode */
  }
  return out;
}

const KD_SKIP = '.sr-only, script, style, noscript, textarea, option, title, .kdw, .lang-switch, .begin-langs, .nm-art, .hd, .gl-box';
const KD_RUN = /[ऀ-ॿ‌‍]+/g;

function kdText(node) {
  const text = node.nodeValue;
  if (!text || !/[ऀ-ॿ]/.test(text)) return;
  const p = node.parentElement;
  if (!p || p.closest(KD_SKIP)) return;
  const split = p.closest('[data-split]');
  if (split && split.dataset.split !== 'done') return;
  if (p.closest('.hv-line') && !p.closest('.hv-ch')) return;

  const wrap = document.createElement('span');
  wrap.className = 'kdw';
  wrap.setAttribute('aria-hidden', 'true');
  let last = 0;
  text.replace(KD_RUN, (run, at) => {
    if (at > last) wrap.appendChild(document.createTextNode(text.slice(last, at)));
    const k = toKruti(run);
    if (k === null) {
      wrap.appendChild(document.createTextNode(run));
    } else {
      const s = document.createElement('span');
      s.className = 'kd';
      s.textContent = k;
      wrap.appendChild(s);
    }
    last = at + run.length;
    return run;
  });
  if (last < text.length) wrap.appendChild(document.createTextNode(text.slice(last)));
  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = text;
  p.replaceChild(sr, node);
  p.insertBefore(wrap, sr);
}

function kdify(root) {
  if (LANG !== 'hi' || !root) return;
  if (root.nodeType === 3) { kdText(root); return; }
  if (root.nodeType !== 1) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(kdText);
}

const kdObserver = typeof MutationObserver === 'function'
  ? new MutationObserver((records) => {
      records.forEach((r) => Array.prototype.forEach.call(r.addedNodes, kdify));
    })
  : null;

onLang((lang) => {
  if (!kdObserver) return;
  if (lang === 'hi') {
    kdObserver.observe(document.body, { childList: true, subtree: true });
    /* after this task, once the sections have built (and split) their lines */
    window.setTimeout(() => kdify(document.body), 0);
  } else {
    kdObserver.disconnect();
  }
});

function initialLang() {
  return 'en';
}

function applyLang(lang) {
  LANG = 'en';
  const root = document.documentElement;
  root.lang = LANG;
  root.classList.toggle('is-hi', LANG === 'hi');
  document.title = t('title');

  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), (el) => {
    if (el.__hi === undefined) el.__hi = el.innerHTML;
    const html = LANG === 'en' ? EN[el.dataset.i18n] : el.__hi;
    if (html === undefined) return;
    /* a line already split into words for its reveal is rebuilt from the
       new text and split again */
    if (el.dataset.split === 'done') {
      el.innerHTML = html;
      el.dataset.split = 'words';
      splitWords(el);
    } else {
      el.innerHTML = html;
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'), (el) => {
    if (el.__hiAria === undefined) el.__hiAria = el.getAttribute('aria-label') || '';
    el.setAttribute('aria-label', LANG === 'en' ? (EN[el.dataset.i18nAria] || el.__hiAria) : el.__hiAria);
  });

  langHooks.forEach((fn) => fn(LANG));
}

/* the corner switch: "on" in Hindi (the thumb's slide is CSS, off
   html.is-hi). Turning the language never moves the page. */
function initLangSwitch() {
  const btn = document.getElementById('langSwitch');
  if (!btn) return;
  const render = () => {
    btn.setAttribute('aria-checked', LANG === 'hi' ? 'true' : 'false');
    btn.setAttribute('aria-label', t('switch'));
  };
  render();
  onLang(render);
  let swapTimer = 0;
  btn.addEventListener('click', () => {
    const y = window.scrollY;
    const root = document.documentElement;
    root.classList.remove('is-switching');
    void root.offsetWidth;
    if (!CFG.reducedMotion) root.classList.add('is-switching');
    window.clearTimeout(swapTimer);
    swapTimer = window.setTimeout(() => root.classList.remove('is-switching'), 600);
    applyLang(LANG === 'hi' ? 'en' : 'hi');
    /* a section whose text changed height must not drag the guest off
       the line they were reading */
    window.scrollTo(0, y);
  });
}

function showLangSwitch() {
  const btn = document.getElementById('langSwitch');
  if (!btn || !btn.hidden) return;
  btn.hidden = false;
  window.requestAnimationFrame(() => btn.classList.add('is-ready'));
}


document.addEventListener('DOMContentLoaded', () => {
  CFG.reducedMotion = document.documentElement.classList.contains('reduce-motion')
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('tx');
  /* first, so every section below builds from the chosen language */
  applyLang(initialLang());
  initLangSwitch();
  MUSIC.init();
  initNav();
  initHero();
  initIntro();
  initInvite();
  initEvents();
  initClosing();
  initHandoff();
});


/* ============================================================
   THE HAND-OFF — runs 0 → 1 over the last stretch of the hero
   leaving the top of the screen (see style.css).
============================================================ */
/* Written straight onto the two moving layers (opacity, translate,
   scale: compositor-only) from scrollY and a cached hero bottom, so no
   frame restyles the hero or forces a layout. The journey calls it in
   the same frame as its scrollTo, so the hand-off never trails a frame. */
let handoffUpdate = null;

function initHandoff() {
  if (CFG.reducedMotion) return;
  const hero = document.getElementById('hero');
  if (!hero) return;
  const content = hero.querySelector('.hero-content');
  const film = hero.querySelector('.hero-film');
  let heroBottom = 0;
  let vh = 1;
  let lastOut = -1;
  const measure = () => {
    vh = window.innerHeight || 1;
    heroBottom = hero.getBoundingClientRect().bottom + window.scrollY;
  };
  const update = (y) => {
    const bottom = heroBottom - (y === undefined ? window.scrollY : y);
    const out = Math.round(Math.min(1, Math.max(0, (vh * 0.85 - bottom) / (vh * 0.6))) * 1000) / 1000;
    if (out === lastOut) return;
    lastOut = out;
    if (content) {
      content.style.opacity = Math.max(0, 1 - out * 1.25).toFixed(3);
      content.style.translate = '0 ' + (out * -36).toFixed(2) + 'px';
    }
    if (film) film.style.scale = (1 + out * 0.06).toFixed(4);
  };
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => { queued = false; update(); });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { measure(); lastOut = -1; onScroll(); });
  measure();
  update();
  handoffUpdate = update;
}


/* ============================================================
   THE JOURNEY — the page walks itself down (niharika-weds-nipun's).
   Once the hero has played, the page glides to the invitation, holds
   while it is read, then on to each celebration, the gallery, the
   blessings, the RSVP and the countdown. Each glide is a cosine ease
   (zero speed at both ends). Any touch, wheel, key or click hands the
   page back to the guest for good; the music and language buttons do
   not, since they never move the page. Never runs under reduced motion
   or once the guest has scrolled on their own.
============================================================ */
const JOURNEY_LEAD_MS = 7000;   /* after revealHero: the hero's own entrance */
const JOURNEY_PX_PER_SEC = 240; /* average glide speed (cosine peak x1.57) */
const JOURNEY_MIN_GLIDE_MS = 3200;
let journeyOff = false;
let journeyRaf = 0;
let journeyHold = 0;

function stopJourney() {
  if (journeyOff) return;
  journeyOff = true;
  window.cancelAnimationFrame(journeyRaf);
  window.clearTimeout(journeyHold);
  document.documentElement.style.scrollBehavior = '';
}

function journeyMax() { return document.documentElement.scrollHeight - window.innerHeight; }

/* a section's reading position: centred in the screen, or its top at the
   screen's top when it is taller than the screen */
function journeyTop(el) {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  /* an event card pulled up over the one above (a seam) is read from
     below its seam, so the page it stops on is the card alone */
  const seam = Math.max(0, -parseFloat(getComputedStyle(el).marginTop) || 0);
  const h = r.height - seam;
  const top = r.top + seam;
  const y = window.scrollY + (h > vh ? top : top + h / 2 - vh / 2);
  return Math.max(0, Math.min(y, journeyMax()));
}

function journeyGlide(to, done) {
  const from = window.scrollY;
  const dist = to - from;
  if (Math.abs(dist) < 2) { done(); return; }
  const dur = Math.max(JOURNEY_MIN_GLIDE_MS, Math.abs(dist) / JOURNEY_PX_PER_SEC * 1000);
  let t = 0;
  let last = 0;
  /* a per-frame scrollTo must not re-trigger a CSS smooth scroll */
  document.documentElement.style.scrollBehavior = 'auto';
  const frame = (now) => {
    if (journeyOff) return;
    /* frame time, clamped, so a backgrounded tab resumes where it was */
    if (last) t += Math.min(now - last, 50);
    last = now;
    const p = Math.min(t / dur, 1);
    const e = 0.5 * (1 - Math.cos(Math.PI * p));
    const y = from + dist * e;
    window.scrollTo({ top: y, left: 0, behavior: 'instant' });
    if (handoffUpdate) handoffUpdate(y);
    if (p < 1) journeyRaf = window.requestAnimationFrame(frame);
    else done();
  };
  journeyRaf = window.requestAnimationFrame(frame);
}

function initJourney() {
  if (CFG.reducedMotion) { journeyOff = true; return; }
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((type) => {
    window.addEventListener(type, (e) => {
      if (e.target && e.target.closest && e.target.closest('#musicBtn, #langSwitch')) return;
      stopJourney();
    }, { passive: true, capture: true });
  });

  const byId = (id) => document.getElementById(id);
  const stops = [];
  const add = (el, hold) => { if (el) stops.push({ to: () => journeyTop(el), hold }); };
  add(byId('reveal'), 6000);
  add(byId('invite'), 9000);
  document.querySelectorAll('.ev-card').forEach((card) => add(card, 5500));
  add(byId('venue'), 6000);
  add(byId('rsvp'), 5500);
  add(byId('wishes'), 6500);
  add(byId('countdown'), 5500);
  stops.push({ to: journeyMax, hold: 0 });

  window.setTimeout(() => {
    if (journeyOff || window.scrollY > 40) { stopJourney(); return; }
    let i = 0;
    const next = () => {
      if (journeyOff || i >= stops.length) { stopJourney(); return; }
      const stop = stops[i++];
      journeyGlide(stop.to(), () => {
        if (journeyOff) return;
        journeyHold = window.setTimeout(next, stop.hold);
      });
    };
    next();
  }, JOURNEY_LEAD_MS);
}


/* ============================================================
   SECTION 1 — INTRO: the choice first, then the ribbon
   The card waits on its first frame (the film's poster) with the
   language choice at its foot (akshita-weds-yatin's gate): nothing plays
   until the guest picks. A button opens the invite in its language; a
   tap anywhere else on the card opens it in Hindi. That tap starts the
   music (synchronously, inside the gesture) and the ribbon film
   (nikhil-weds-divya's): the KD monogram lands in the cream it leaves,
   and the card dissolves onto the hero. A film the browser refuses or
   that never arrives does not hold the guest: the monogram is shown on
   the poster and the card opens a beat later.
============================================================ */
function lockScroll(on) {
  document.documentElement.style.overflow = on ? 'hidden' : '';
  document.body.style.overflow = on ? 'hidden' : '';
}

const CREST_CUE_S = 3.1;
/* the film must be under way this long after the tap, or the poster
   path takes over */
const FILM_START_GIVE_UP_MS = 4000;
/* the monogram's beat on the poster when there is no film */
const STILL_CREST_MS = 1800;

function initIntro() {
  const screen = document.getElementById('introScreen');
  if (!screen) { revealHero(); MUSIC.armOnly(); return; }

  const video = document.getElementById('introVideo');
  const cue = document.getElementById('beginCue');
  const dissolve = document.getElementById('creamDissolve');
  const crest = document.getElementById('introCrest');
  let chosen = false;
  let filmPlaying = false;
  let finished = false;
  let touchHandled = false;
  let crestStart = 0;
  let timers = [];

  const later = (fn, ms) => { timers.push(window.setTimeout(fn, ms)); };
  const clearTimers = () => { timers.forEach((t) => window.clearTimeout(t)); timers = []; };

  lockScroll(true);

  /* the film is fetched while the guest reads the choice, but held on
     its first frame */
  if (video && !CFG.reducedMotion) {
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.src = 'assets/intro/intro.mp4';
    try { video.load(); } catch (_) {}
  }

  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimers();
    try { video && video.pause(); } catch (_) {}
    if (dissolve && !CFG.reducedMotion) dissolve.classList.add('is-active');
    revealHero();
    if (CFG.reducedMotion) {
      screen.remove();
      if (dissolve) dissolve.remove();
      lockScroll(false);
      return;
    }
    window.setTimeout(() => screen.classList.add('is-fading'), 520);
    window.setTimeout(() => screen.remove(), 1100);
    window.setTimeout(() => {
      if (dissolve) dissolve.remove();
      lockScroll(false);
    }, 1600);
  };

  const lightCrest = () => {
    if (crestStart) return;
    crestStart = performance.now();
    if (crest) crest.classList.add('is-lit');
  };

  /* no film: the monogram on the poster, then on */
  const stillPath = () => {
    if (finished || filmPlaying) return;
    clearTimers();
    lightCrest();
    later(finish, CFG.reducedMotion ? 900 : STILL_CREST_MS);
  };

  const watchCrest = () => {
    if (finished || crestStart) return;
    if (video.currentTime >= CREST_CUE_S) { lightCrest(); return; }
    window.requestAnimationFrame(watchCrest);
  };

  const onPlaying = () => {
    if (filmPlaying || finished) return;
    filmPlaying = true;
    clearTimers();
    window.requestAnimationFrame(watchCrest);
    /* a throttled tab runs few frames: the film's own clock as a backstop */
    video.addEventListener('timeupdate', () => {
      if (video.currentTime >= CREST_CUE_S) lightCrest();
    });
    /* 'ended' is the real hand-off; this only covers a stall */
    const ms = (isFinite(video.duration) && video.duration > 0 ? video.duration * 1000 : 4500) + 2500;
    later(finish, ms);
  };

  const playFilm = () => {
    if (!video || CFG.reducedMotion) { stillPath(); return; }
    video.addEventListener('playing', onPlaying, { once: true });
    video.addEventListener('error', stillPath, { once: true });
    video.addEventListener('ended', () => {
      if (finished) return;
      lightCrest();
      const spent = performance.now() - crestStart;
      later(finish, Math.max(280, 1600 - spent));
    }, { once: true });
    try { video.currentTime = 0; } catch (_) {}
    let p = null;
    try { p = video.play(); } catch (_) { p = null; }
    if (p && p.catch) p.catch(stillPath);
    else if (!p) stillPath();
    later(() => { if (!filmPlaying) stillPath(); }, FILM_START_GIVE_UP_MS);
  };

  /* the guest's choice: language, music, fullscreen on mobile, then the ribbon */
  const requestMobileFullscreen = () => {
    try {
      if (!window.matchMedia('(max-width: 599px), (pointer: coarse)').matches) return;
      const el = document.documentElement;
      if (document.fullscreenElement || document.webkitFullscreenElement) return;
      if (el.requestFullscreen) {
        const p = el.requestFullscreen({ navigationUI: 'hide' });
        if (p && p.catch) p.catch(() => {});
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      }
    } catch (_) { /* iOS / unsupported browsers */ }
  };

  const choose = (lang) => {
    if (chosen) return;
    chosen = true;
    /* music + fullscreen first, inside the gesture */
    MUSIC.start();
    requestMobileFullscreen();
    if (lang && lang !== LANG) applyLang(lang);
    if (cue) cue.classList.add('is-chosen');
    screen.classList.add('is-opening');
    playFilm();
  };

  /* the language the tap landed on, if it landed on one of the buttons */
  const langOf = (e) => {
    const b = e && e.target && e.target.closest ? e.target.closest('.begin-lang') : null;
    return b ? b.dataset.lang : null;
  };
  /* pointerdown = earliest start; touchend/click/keydown are the
     activation-carrying paths (MUSIC's retry net covers Android).
     touchHandled stops the synthetic click from choosing twice. */
  const gestureStart = (e) => { touchHandled = true; choose(langOf(e)); };
  const musicOnRelease = () => { if (chosen) MUSIC.start(); };
  screen.addEventListener('pointerdown', gestureStart, { passive: true });
  screen.addEventListener('pointerup', musicOnRelease, { passive: true });
  screen.addEventListener('touchend', gestureStart, { passive: true });
  screen.addEventListener('click', (e) => {
    if (touchHandled) { touchHandled = false; return; }
    choose(langOf(e));
  });
  screen.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(langOf(e)); }
  });
}


/* ============================================================
   SECTION 2 — HERO (yashika-weds-vidur's garden). The film starts as the
   dissolve begins to lift and loops for good.
============================================================ */
let heroRevealed = false;
const FILM_HOLD_MS = 760;
const CUE_AFTER_MS = 5600;

function revealHero() {
  if (heroRevealed) return;
  heroRevealed = true;
  const hero = document.getElementById('hero');
  const controls = document.getElementById('siteControls');
  if (controls) window.setTimeout(() => controls.classList.add('is-on'), CFG.reducedMotion ? 0 : 1600);
  showLangSwitch();
  initJourney();
  if (!hero) return;
  hero.classList.add('is-animated');
  const film = document.getElementById('heroBg');
  if (film) {
    window.setTimeout(() => {
      try { film.currentTime = 0; } catch (_) {}
      const p = film.play();
      if (p && p.catch) p.catch(() => {});
    }, CFG.reducedMotion ? 0 : FILM_HOLD_MS);
  }
  window.setTimeout(() => hero.classList.add('is-cue'), CFG.reducedMotion ? 0 : CUE_AFTER_MS);
}

function initHero() {
  const film = document.getElementById('heroBg');
  if (film) {
    film.muted = true;
    film.playsInline = true;
    film.loop = true;
    /* the intro covers it until revealHero(); hold it on its first frame */
    film.addEventListener('loadeddata', () => {
      if (!heroRevealed) { try { film.pause(); film.currentTime = 0; } catch (_) {} }
    }, { once: true });
    /* the film only decodes while the hero is on screen: off it, it would
       compete with the invitation and the event films for every frame */
    let onScreen = true;
    const playIfShown = () => {
      if (document.hidden || !heroRevealed || !onScreen || !film.paused) return;
      const p = film.play();
      if (p && p.catch) p.catch(() => {});
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        onScreen = entries[0].isIntersecting;
        if (!onScreen) { try { film.pause(); } catch (_) {} }
        else playIfShown();
      }).observe(film);
    }
    document.addEventListener('visibilitychange', playIfShown);
  }
  inkCentreNames();
}

/* A script's capitals swing outside the box, so a box-centred name can
   sit off the axis. Each English name is moved by half the difference
   between its advance and its ink (canvas actualBoundingBox), computed
   once Symphony Pro is in. */
function inkCentreNames() {
  if (!document.fonts || !document.fonts.load) return;
  document.fonts.load('100px "Symphony Pro"').then(() => {
    const c = document.createElement('canvas').getContext('2d');
    if (!c) return;
    c.font = '100px "Symphony Pro"';
    const off = (word) => {
      const m = c.measureText(word);
      if (!m || m.actualBoundingBoxLeft === undefined) return null;
      const inkL = -m.actualBoundingBoxLeft;
      const inkR = m.actualBoundingBoxRight;
      return -(((inkL + inkR) / 2) - m.width / 2) / 100;
    };
    const root = document.documentElement;
    const b = off(EN['name.bride']);
    const g = off(EN['name.groom']);
    if (b !== null) root.style.setProperty('--ink-bride', b.toFixed(3) + 'em');
    if (g !== null) root.style.setProperty('--ink-groom', g.toFixed(3) + 'em');
  }).catch(() => {});
}


/* ============================================================
   SECTION 3 — THE INVITATION (yashika-weds-vidur's reveal)
   The request lines are split into words up front so their measure never
   jumps; .is-revealed once the card is a third on screen.
============================================================ */
function splitWords(el) {
  if (!el || el.dataset.split === 'done') return;
  /* a <br> in the markup is a chosen line break, carried through */
  const BR = ' ';
  const text = Array.prototype.map.call(el.childNodes, (n) =>
    n.nodeName === 'BR' ? ' ' + BR + ' ' : n.textContent).join('')
    .replace(/[ \t\r\n]+/g, ' ').trim();
  if (!text) return;
  el.setAttribute('aria-label', text.split(' ' + BR + ' ').join(' '));
  el.textContent = '';
  const words = text.split(' ');
  const frag = document.createDocumentFragment();
  for (let i = 0; i < words.length; i++) {
    if (words[i] === BR) { frag.appendChild(document.createElement('br')); continue; }
    const w = document.createElement('span');
    w.className = 'inv-word';
    w.setAttribute('aria-hidden', 'true');
    w.style.setProperty('--wi', String(i));
    w.textContent = words[i];
    frag.appendChild(w);
    if (i < words.length - 1 && words[i + 1] !== BR) frag.appendChild(document.createTextNode(' '));
  }
  el.dataset.split = 'done';
  el.appendChild(frag);
}

function initInvite() {
  const section = document.getElementById('invite');
  if (!section) return;
  const lines = section.querySelectorAll('[data-split="words"]');
  for (let i = 0; i < lines.length; i++) splitWords(lines[i]);
  section.classList.add('js-gate');
  const unseal = () => section.classList.add('is-revealed');
  if (CFG.reducedMotion || !('IntersectionObserver' in window)) { unseal(); return; }
  const obs = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    unseal();
    obs.disconnect();
  }, { threshold: 0.3 });
  obs.observe(section);
}


/* ============================================================
   SECTION 4 — THE CELEBRATIONS (nikhil-weds-divya's)
   Each card's lines rise once it is a quarter on screen. A film loads a
   screen ahead and plays only while its card is well on screen; a real
   <img> of its poster sits over it until a frame has actually painted,
   since mobile browsers drop a preload="none" poster as play() starts.
============================================================ */
function revealOnce(el, className, options, onReveal) {
  if (!el) return;
  if (CFG.reducedMotion || !('IntersectionObserver' in window)) {
    el.classList.add(className);
    if (onReveal) onReveal();
    return;
  }
  const observer = new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    el.classList.add(className);
    if (onReveal) onReveal();
    obs.disconnect();
  }, options || { threshold: 0.2 });
  observer.observe(el);
}

function initEvents() {
  const header = document.querySelector('.ev-intro');
  if (header) {
    header.classList.add('js-anim');
    revealOnce(header, 'is-visible', { threshold: 0.3 });
  }
  document.querySelectorAll('.ev-card').forEach((card) => {
    const set = (sel, ms) => { const el = card.querySelector(sel); if (el) el.style.setProperty('--ev-delay', ms); };
    set('.ev-day', '80ms');
    set('.ev-month', '220ms');
    set('.ev-time', '480ms');
    set('.ev-verse', '760ms');
    revealOnce(card, 'is-visible', { threshold: 0.25 });
  });

  document.querySelectorAll('.ev-card video.ev-bg').forEach((film) => {
    if (typeof film.play !== 'function') return;
    let dead = false;
    film.addEventListener('error', () => { dead = true; }, { once: true });
    if (CFG.reducedMotion) return;

    const still = document.createElement('img');
    still.className = 'ev-layer ev-still';
    still.src = film.getAttribute('poster') || '';
    still.alt = '';
    still.setAttribute('aria-hidden', 'true');
    still.draggable = false;
    still.decoding = 'async';
    if (still.src) film.insertAdjacentElement('afterend', still);
    let shown = false;
    const showFilm = () => {
      if (shown) return;
      shown = true;
      still.classList.add('is-gone');
    };
    const watchFirstFrame = () => {
      if (shown) return;
      if (typeof film.requestVideoFrameCallback === 'function') {
        film.requestVideoFrameCallback(() => window.requestAnimationFrame(showFilm));
        return;
      }
      const poll = () => {
        if (shown || film.paused) return;
        if (film.currentTime > 0.05 && film.readyState >= 3) window.requestAnimationFrame(showFilm);
        else window.requestAnimationFrame(poll);
      };
      window.requestAnimationFrame(poll);
    };
    film.addEventListener('playing', watchFirstFrame);

    let inView = false;
    const play = () => {
      if (dead || !film.paused) return;
      film.muted = true;
      const p = film.play();
      if (p && p.catch) p.catch(() => {});
    };
    const stop = () => { try { film.pause(); } catch (_) {} };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries, obs) => {
        if (!entries[0].isIntersecting) return;
        if (film.preload === 'none') film.preload = 'auto';
        obs.disconnect();
      }, { rootMargin: '100% 0px 100% 0px' }).observe(film);
      new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.45;
        if (inView) play(); else stop();
      }, { threshold: [0, 0.45, 0.7] }).observe(film);
    } else {
      play();
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else if (inView) play();
    });
  });
}


/* ============================================================
   SECTIONS 5–7 — BLESSINGS · RSVP · COUNTDOWN
============================================================ */
const WEDDING_AT = Date.parse('2027-01-10T18:30:00+05:30');

function initClosing() {
  [
    ['gallery', '.gl-reveal', '--sec-delay'],
    ['blessings', '.bl-reveal', '--sec-delay'],
    ['rsvp', '.rsvp-reveal', '--rsvp-delay']
  ].forEach(([id, sel, prop]) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.querySelectorAll(sel).forEach((el, i) => el.style.setProperty(prop, (120 + i * 140) + 'ms'));
    /* the gallery is a 420svh track: a third of it can never be on screen */
    revealOnce(section, 'is-visible', { threshold: id === 'gallery' ? 0.04 : 0.3 });
  });
  initBlessingsFilm();
  initGallery();
  initScratchReveal();
  initWishes();

  const cd = document.getElementById('countdown');
  initCountdown();
  if (cd) {
    if ('IntersectionObserver' in window && !CFG.reducedMotion) {
      cd.classList.add('js-cl');
      revealOnce(cd, 'is-in', { threshold: 0.3 });
    } else {
      cd.classList.add('is-in');
    }
  }
}

/* ============================================================
   GALLERY (samhita-weds-ananad's: the photos gather into one bunch)
   The section is a tall track and its stage is sticky. P runs from 0 to
   PMAX as the guest scrolls the track, and every print's place is a pure
   function of P, so scrolling back up plays it all in reverse.
   For print i, with t = P - i:
     0    → 0.45   thrown in from off stage (alternating sides) to the
                   middle, large — a proper look at it
     0.45 → 1      held there while it is the one on show
     1    → 1.45   tucked into its own place in the bunch, small, as the
                   next print is thrown in over it
   The last print tucks into the centre of the bunch on its own and the
   stage holds the finished bunch to the end. The displayed P CHASES the
   scroll-derived one (an exponential ease per frame), so coarse wheel
   steps and sparse touch scroll events read as one glide.
   A tap on a print opens it full size: ← / → or a swipe step through,
   Esc / the cross / a tap on the dim closes.
============================================================ */
function initGallery() {
  const section = document.getElementById('gallery');
  const pile = document.getElementById('galleryPile');
  if (!section || !pile) return;
  const prints = Array.prototype.slice.call(pile.querySelectorAll('.gl-print'));
  const hint = document.getElementById('galleryHint');
  const stage = section.querySelector('.gl-stage');
  const N = prints.length;
  const PMAX = N + 0.6;

  /* where each print rests in the bunch, in units of its own width /
     height: the couple photo comes first and rests high and a touch
     larger, so the three family groups (all landscape) that tuck in
     after it, left, right and below, only lap its foot, never the faces */
  const SLOTS = [
    { x:  0.00, y: -0.66, r: -2, s: 1.06 },
    { x: -0.26, y:  0.06, r: -6 },
    { x:  0.27, y:  0.16, r:  6 },
    { x:  0.02, y:  0.72, r:  2 }
  ];
  const BIG = 1.5;
  prints.forEach((p, i) => { p.style.zIndex = String(i + 1); });

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;

  let stageW = 0, stageH = 0;
  const size = [];
  const measure = () => {
    stageW = pile.clientWidth;
    stageH = stage.clientHeight;
    prints.forEach((p, i) => { size[i] = { w: p.offsetWidth, h: p.offsetHeight }; });
  };

  const place = (el, i, P) => {
    const t = P - i;
    const side = i % 2 === 0 ? -1 : 1;
    const slot = SLOTS[i] || SLOTS[SLOTS.length - 1];
    /* a wide print is held a little smaller, so it never outgrows the column */
    const big = el.classList.contains('gl-print--wide') ? BIG * 0.86 : BIG;
    const start = { x: side * stageW * 0.8, y: stageH * 0.62, r: side * 26, s: 1.2 };
    const spot = { x: 0, y: 0, r: side * -1.5, s: big };
    const rest = { x: slot.x * size[i].w, y: slot.y * size[i].h, r: slot.r, s: slot.s || 1 };
    let a, b, k, op = 1;
    if (t <= 0) { a = start; b = start; k = 0; op = 0; }
    else if (t < 0.45) { a = start; b = spot; k = easeOut(t / 0.45); op = Math.min(1, k * 3); }
    else if (t < 1) { a = spot; b = spot; k = 0; }
    else if (t < 1.45) { a = spot; b = rest; k = easeInOut((t - 1) / 0.45); }
    else { a = rest; b = rest; k = 0; }
    el.style.transform = 'translate(-50%, -50%) translate3d(' + lerp(a.x, b.x, k).toFixed(1) + 'px, ' +
      lerp(a.y, b.y, k).toFixed(1) + 'px, 0) rotate(' + lerp(a.r, b.r, k).toFixed(2) + 'deg) scale(' +
      lerp(a.s, b.s, k).toFixed(4) + ')';
    el.style.opacity = op.toFixed(3);
  };
  const render = (P) => {
    for (let i = 0; i < N; i++) place(prints[i], i, P);
    if (hint) hint.classList.toggle('is-shown', P > PMAX - 0.25);
  };

  measure();
  window.addEventListener('resize', measure, { passive: true });

  if (CFG.reducedMotion) {
    section.classList.add('is-static');
    const settle = () => { measure(); render(PMAX); };
    settle();
    window.addEventListener('resize', settle, { passive: true });
  } else {
    let shown = -1, target = 0, last = 0, queued = false;
    const readTarget = () => {
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      /* the first print starts its throw while the stage is still coming
         up the screen (lead); the last lands just before the track ends */
      const lead = vh * 0.45;
      const travel = Math.max(1, r.height - vh + lead);
      return Math.min(1, Math.max(0, (lead - r.top) / travel)) * PMAX;
    };
    const frame = (now) => {
      queued = false;
      target = readTarget();
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      if (shown < 0) shown = target;
      else shown += (target - shown) * (1 - Math.exp(-dt / 110));
      if (Math.abs(target - shown) < 0.0015) shown = target;
      render(shown);
      if (shown !== target) kick(); else last = 0;
    };
    const kick = () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(frame);
    };
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick, { passive: true });
    /* the photos decode late (lazy): re-measure once each has its size */
    prints.forEach((p) => {
      const img = p.querySelector('img');
      if (img && !img.complete) img.addEventListener('load', () => { measure(); kick(); }, { once: true });
    });
    kick();
  }

  /* ── the lightbox ── */
  const box = document.getElementById('galleryBox');
  const img = document.getElementById('galleryBoxImg');
  if (!box || !img) return;
  const prev = box.querySelector('.gl-box__nav--prev');
  const next = box.querySelector('.gl-box__nav--next');
  const close = box.querySelector('.gl-box__close');
  let at = -1;
  let opener = null;

  const show = (i) => {
    at = (i + prints.length) % prints.length;
    const src = prints[at].querySelector('img');
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    img.classList.remove('is-in');
    void img.offsetWidth;
    img.classList.add('is-in');
  };
  const open = (i, from) => {
    opener = from || null;
    box.hidden = false;
    lockScroll(true);
    show(i);
    window.requestAnimationFrame(() => box.classList.add('is-open'));
    window.setTimeout(() => close.focus({ preventScroll: true }), 60);
  };
  const shut = () => {
    if (box.hidden) return;
    box.classList.remove('is-open');
    lockScroll(false);
    window.setTimeout(() => { box.hidden = true; img.src = 'data:,'; }, CFG.reducedMotion ? 0 : 320);
    if (opener) opener.focus({ preventScroll: true });
  };

  prints.forEach((p, i) => p.addEventListener('click', () => open(i, p)));
  prev.addEventListener('click', (e) => { e.stopPropagation(); show(at - 1); });
  next.addEventListener('click', (e) => { e.stopPropagation(); show(at + 1); });
  close.addEventListener('click', (e) => { e.stopPropagation(); shut(); });
  box.addEventListener('click', (e) => { if (e.target === box) shut(); });
  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') shut();
    else if (e.key === 'ArrowLeft') show(at - 1);
    else if (e.key === 'ArrowRight') show(at + 1);
  });
  let x0 = null;
  box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  }, { passive: true });
}

/* The chandelier film is a reveal, not a loop: it plays ONCE, the first
   time the page is half on screen, and holds on its lit last frame. */
function initBlessingsFilm() {
  const film = document.getElementById('blFilm');
  if (!film || CFG.reducedMotion || typeof film.play !== 'function') return;
  let finished = false;
  film.addEventListener('ended', () => { finished = true; }, { once: true });
  film.addEventListener('error', () => { finished = true; }, { once: true });
  let inView = false;
  const play = () => {
    if (finished || !inView) return;
    film.muted = true;
    const p = film.play();
    if (p && p.catch) p.catch(() => {});
  };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries, obs) => {
      if (!entries[0].isIntersecting) return;
      if (film.preload === 'none') film.preload = 'auto';
      obs.disconnect();
    }, { rootMargin: '100% 0px 100% 0px' }).observe(film);
    new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting && entries[0].intersectionRatio >= 0.45;
      if (inView) play();
      else if (!finished) { try { film.pause(); } catch (_) {} }
    }, { threshold: [0, 0.45, 0.7] }).observe(film);
  } else {
    inView = true;
    film.preload = 'auto';
    play();
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (!finished) try { film.pause(); } catch (_) {} }
    else play();
  });
}

/* The clock: days / hours / minutes / seconds to the Panigrahan. A
   number that changes gets .is-tick, so it settles in. At zero the
   garland gives way to a line. */
function initCountdown() {
  const clock = document.getElementById('countdownClock');
  if (!clock) return;
  const done = document.getElementById('countdownDone');
  const nums = {};
  clock.querySelectorAll('.cd-num').forEach((n) => { nums[n.dataset.unit] = n; });
  const pad = (n) => (n < 10 ? '0' : '') + n;
  const set = (el, txt) => {
    if (!el || el.textContent === txt) return;
    el.textContent = txt;
    if (CFG.reducedMotion) return;
    el.classList.remove('is-tick');
    void el.offsetWidth;
    el.classList.add('is-tick');
  };
  let timer = 0;
  let d = 0, h = 0;
  const label = () => clock.setAttribute('aria-label', t('cd.live', { d, h }));
  const tick = () => {
    const left = WEDDING_AT - Date.now();
    if (left <= 0) {
      clock.hidden = true;
      if (done) done.hidden = false;
      return;
    }
    const s = Math.floor(left / 1000);
    d = Math.floor(s / 86400);
    h = Math.floor(s / 3600) % 24;
    set(nums.d, d < 100 ? pad(d) : String(d));
    set(nums.h, pad(h));
    set(nums.m, pad(Math.floor(s / 60) % 60));
    set(nums.s, pad(s % 60));
    label();
    timer = window.setTimeout(tick, (left % 1000) + 20);
  };
  tick();
  onLang(label);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    window.clearTimeout(timer);
    tick();
  });
}


/* ============================================================
   MUSIC (/music-autoplay, Recipe A — yashika-weds-vidur's)
   The intro's tap starts it. On Android a touch pointerdown carries no
   user activation, so the first attempt there is refused — the retry net
   on the trailing events is ARMED BEFORE the attempt, and stands down
   only on the element's own 'playing' event. A dead fetch is reloaded
   up to 3 times.
============================================================ */
const MUSIC = (function () {
  const RETRY_EVENTS = ['pointerup', 'touchend', 'click', 'keydown'];
  const VOLUME = 0.85;
  let audio = null, btn = null;
  let wanted = false, userPaused = false, awayPaused = false;
  let reloads = 0, fadeFrame = 0;

  function retry(e) {
    /* the gramophone and the language switch are their own business */
    if (e && e.target && e.target.closest && e.target.closest('#musicBtn, #langSwitch')) return;
    start();
  }
  function arm() {
    disarm();
    RETRY_EVENTS.forEach((ev) => document.addEventListener(ev, retry, { passive: true }));
  }
  function disarm() {
    RETRY_EVENTS.forEach((ev) => document.removeEventListener(ev, retry));
  }

  function setUI() {
    if (!btn) return;
    const playing = !!audio && !audio.paused;
    btn.classList.toggle('is-playing', playing);
    btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    btn.setAttribute('aria-label', playing ? t('music.pause') : t('music.play'));
  }

  function fadeIn() {
    if (fadeFrame) cancelAnimationFrame(fadeFrame);
    const from = audio.volume;
    if (from >= VOLUME) return;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 1600);
      try { audio.volume = from + (VOLUME - from) * k; } catch (_) {}
      fadeFrame = k < 1 ? requestAnimationFrame(step) : 0;
    };
    fadeFrame = requestAnimationFrame(step);
  }

  /* idempotent — safe to call from every gesture there is */
  /* the guest has left the page (another app, another tab, the phone
     locked, the browser closed): no sound may start or carry on */
  function away() {
    return document.hidden || document.visibilityState === 'hidden';
  }

  function start() {
    if (!audio || userPaused) return;
    wanted = true;
    /* a late retry or reload while the page is in the background waits
       for the guest to come back instead of playing to an empty room */
    if (away()) { awayPaused = true; return; }
    if (!audio.paused) { disarm(); return; }
    arm();
    audio.muted = false;
    if (audio.currentTime === 0) { try { audio.volume = 0; } catch (_) {} }
    let p = null;
    try { p = audio.play(); } catch (_) { p = null; }
    if (p && p.catch) p.catch(() => { if (!userPaused && audio.paused) arm(); });
  }

  /* no tap on the intro: the first trailing gesture anywhere plays */
  function armOnly() {
    if (!audio || userPaused || !audio.paused) return;
    wanted = true;
    arm();
  }

  function onError() {
    if (reloads >= 3) return;
    reloads++;
    window.setTimeout(() => {
      try { audio.load(); } catch (_) {}
      if (wanted && !userPaused) start();
    }, 800 * reloads);
  }

  function toggle() {
    if (!audio) return;
    if (audio.paused) {
      userPaused = false;
      awayPaused = false;
      audio.muted = false;
      try { audio.volume = VOLUME; } catch (_) {}
      start();
    } else {
      userPaused = true;
      disarm();
      audio.pause();
    }
  }

  function init() {
    audio = document.getElementById('bgMusic');
    btn = document.getElementById('musicBtn');
    if (!audio) { if (btn) btn.hidden = true; return; }
    audio.loop = true;
    audio.addEventListener('playing', () => {
      /* a play() that only resolved after the guest had left */
      if (away()) { awayPaused = true; audio.pause(); return; }
      disarm(); setUI(); fadeIn();
    });
    audio.addEventListener('pause', setUI);
    audio.addEventListener('error', onError);
    if (audio.error) onError();
    setUI();
    onLang(setUI);
    if (btn) btn.addEventListener('click', toggle);

    /* Leaving: the tab hidden, the page closed or frozen, or the window
       losing focus for good. In-app browsers (WhatsApp, Instagram) often
       send no visibilitychange when their app goes to the background, but
       the window does lose focus — checked a beat later, so a blur that
       is only a moment's (a dialog, a tap on the address bar) is ignored.
       The score comes back only for a guest who had it playing. */
    const goAway = () => {
      if (!audio.paused) { awayPaused = true; audio.pause(); }
    };
    const comeBack = () => {
      if (away()) return;
      if (awayPaused && !userPaused) { awayPaused = false; start(); }
    };
    let blurTimer = 0;
    document.addEventListener('visibilitychange', () => { if (document.hidden) goAway(); else comeBack(); });
    window.addEventListener('pagehide', goAway);
    window.addEventListener('beforeunload', goAway);
    document.addEventListener('freeze', goAway);
    window.addEventListener('pageshow', comeBack);
    document.addEventListener('resume', comeBack);
    window.addEventListener('blur', () => {
      window.clearTimeout(blurTimer);
      blurTimer = window.setTimeout(() => {
        if (!document.hasFocus()) goAway();
      }, 400);
    });
    window.addEventListener('focus', () => {
      window.clearTimeout(blurTimer);
      comeBack();
    });
  }

  return { init, start, armOnly };
})();


/* ============================================================
   NAVIGATION — the compass opens a sheet of the sections
============================================================ */
function initNav() {
  const btn = document.getElementById('navBtn');
  const menu = document.getElementById('navMenu');
  if (!btn || !menu) return;
  const closeBtn = menu.querySelector('.nav-close');

  const staged = menu.querySelectorAll('.nav-eyebrow, .nav-list li, .nav-head');
  for (let i = 0; i < staged.length; i++) staged[i].style.setProperty('--ni', String(i));

  let open = false;
  const label = () => {
    btn.setAttribute('aria-label', open ? t('menu.close') : t('menu.open'));
    if (closeBtn) closeBtn.setAttribute('aria-label', t('menu.close'));
  };
  label();
  onLang(label);

  const setOpen = (on, fromKeyboard) => {
    if (on === open) return;
    open = on;
    menu.classList.toggle('is-open', on);
    menu.setAttribute('aria-hidden', on ? 'false' : 'true');
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    label();
    lockScroll(on);
    if (on) { if (closeBtn) window.setTimeout(() => { if (open) closeBtn.focus({ preventScroll: true }); }, 50); }
    else if (fromKeyboard) btn.focus({ preventScroll: true });
    else if (document.activeElement && menu.contains(document.activeElement)) document.activeElement.blur();
  };

  btn.addEventListener('click', () => setOpen(!open));
  menu.querySelectorAll('[data-nav-close]').forEach((el) => el.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (open && e.key === 'Escape') setOpen(false, true); });

  menu.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.getElementById(a.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      setOpen(false);
      target.scrollIntoView({ behavior: CFG.reducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });
}

function initScratchReveal() {
  const box = document.getElementById('scratchBox');
  const canvas = document.getElementById('scratchCanvas');
  const btn = document.getElementById('revealDateBtn');
  const status = document.getElementById('scratchStatus');
  if (!box || !canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  let ready = false;
  let drawing = false;
  let revealed = false;
  let totalAlpha = 0;
  let lastPt = null;
  let lastCheck = 0;

  const foil = new Image();
  foil.onload = () => {
    if (revealed) { box.classList.add('scratch-ready'); return; }
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(foil, 0, 0, W, H);
    const data = ctx.getImageData(0, 0, W, H).data;
    totalAlpha = 0;
    for (let i = 3; i < data.length; i += 16) totalAlpha += data[i] / 255;
    ready = true;
    box.classList.add('scratch-ready');
  };
  foil.src = 'assets/extra/scratch-paper.webp';

  const getPt = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
  };
  const brush = (p) => {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const g = ctx.createRadialGradient(p.x, p.y, 14, p.x, p.y, 46);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(0.65, 'rgba(0,0,0,0.96)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  const launchPopperCrackers = () => {
    if (CFG.reducedMotion) return;
    const c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40;';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    c.width = vw * dpr;
    c.height = vh * dpr;
    document.body.appendChild(c);
    const g = c.getContext('2d');
    if (!g) { c.remove(); return; }
    g.scale(dpr, dpr);

    const colors = ['#d4a24c', '#f5d88c', '#842e35', '#e88ca5', '#fff6e5', '#b97729'];
    const parts = [];
    const spawnBurst = (ox, oy, baseAngle, spread, count) => {
      for (let i = 0; i < count; i++) {
        const ang = baseAngle + (Math.random() - 0.5) * spread;
        const spd = 7 + Math.random() * 11;
        parts.push({
          x: ox,
          y: oy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 2,
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 5,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.28,
          color: colors[i % colors.length],
          shape: i % 4 === 0 ? 'circle' : 'rect',
          alpha: 1,
        });
      }
    };
    spawnBurst(vw * 0.08, vh * 0.85, -Math.PI * 0.34, 0.72, 55);
    spawnBurst(vw * 0.92, vh * 0.85, -Math.PI * 0.66, 0.72, 55);

    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      g.clearRect(0, 0, vw, vh);
      let alive = 0;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.vx *= 0.985;
        p.rot += p.vr;
        if (elapsed > 1900) p.alpha = Math.max(0, 1 - (elapsed - 1900) / 900);
        if (p.alpha <= 0 || p.y > vh + 40) continue;
        alive++;
        g.save();
        g.globalAlpha = p.alpha;
        g.translate(p.x, p.y);
        g.rotate(p.rot);
        g.fillStyle = p.color;
        if (p.shape === 'circle') {
          g.beginPath();
          g.arc(0, 0, p.w * 0.42, 0, Math.PI * 2);
          g.fill();
        } else {
          g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        g.restore();
      }
      if (alive > 0 && elapsed < 2900) {
        window.requestAnimationFrame(tick);
      } else {
        c.remove();
      }
    };
    window.requestAnimationFrame(tick);
  };

  const finishReveal = () => {
    if (revealed) return;
    revealed = true;
    drawing = false;
    box.classList.add('scratch-ready');
    canvas.classList.add('is-revealed');
    if (btn) btn.textContent = '10 JANUARY 2027';
    if (status) status.textContent = 'The wedding day: 10 January 2027';
    launchPopperCrackers();
  };
  const checkProgress = () => {
    if (revealed || !totalAlpha) return;
    const data = ctx.getImageData(0, 0, W, H).data;
    let left = 0;
    for (let i = 3; i < data.length; i += 16) left += data[i] / 255;
    if (1 - left / totalAlpha >= 0.45) finishReveal();
  };

  canvas.addEventListener('pointerdown', (e) => {
    if (revealed || !ready) return;
    drawing = true;
    lastPt = getPt(e);
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    brush(lastPt);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drawing || revealed) return;
    const p = getPt(e);
    const dx = p.x - lastPt.x;
    const dy = p.y - lastPt.y;
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 10));
    for (let i = 1; i <= steps; i++) {
      brush({ x: lastPt.x + (dx * i) / steps, y: lastPt.y + (dy * i) / steps });
    }
    lastPt = p;
    const now = performance.now();
    if (now - lastCheck > 100) { lastCheck = now; checkProgress(); }
  });
  const endDraw = () => { if (!drawing) return; drawing = false; checkProgress(); };
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', () => { drawing = false; });
  if (btn) btn.addEventListener('click', finishReveal);
}

function initWishes() {
  const form = document.getElementById('wishForm');
  const nameEl = document.getElementById('wishName');
  const msgEl = document.getElementById('wishMessage');
  const counterEl = document.getElementById('wishCounter');
  const statusEl = document.getElementById('wishStatus');
  const listEl = document.getElementById('guestWishes');
  if (!form || !nameEl || !msgEl || !listEl) return;

  const WISHES_API = 'https://suchitruchita.vercel.app/api/wishes';
  const KEY = 'rs_wedding_wishes_v2';
  const SEED_WISHES = [
    {
      name: 'Rushikesh Jirafe',
      message: 'Wishing you both a beautiful new beginning filled with endless love, happiness and togetherness. May your journey ahead be blessed with a lifetime of joy and beautiful memories. Congratulations! ❤️',
      at: 1796358433000,
    },
    {
      name: 'Soumya Meshram',
      message: 'Wishing you both a lifetime of love, happiness and togetherness. May this new journey bring you countless beautiful memories, endless smiles and lots of blessings. So happy for you! May🪬💌💗',
      at: 1796358432000,
    },
    {
      name: 'Sneha Ashish Dongre',
      message: 'Cheers to a beautiful beginning!!! Wishing u both a beautiful forever... 💖Congratulations guyz🥂',
      at: 1796358431000,
    },
    {
      name: 'Rohit Landge',
      message: 'Congratulations, brother! ❤️ Wishing you both a lifetime of happiness, endless love, beautiful memories, and togetherness. May this new chapter of life bring you nothing but joy and blessings.',
      at: 1796234312000,
    },
  ];
  try { localStorage.removeItem('rs_wedding_wishes_v1'); } catch (_) {}
  const withSeed = (items) => {
    const out = Array.isArray(items) ? [...items] : [];
    for (const seed of SEED_WISHES) {
      if (!out.some((w) => w && w.name === seed.name && w.message === seed.message)) {
        out.push(seed);
      }
    }
    return out;
  };
  const loadLocal = () => {
    try { return withSeed(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (_) { return [...SEED_WISHES]; }
  };
  const saveLocal = (items) => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (_) {}
  };
  const render = (items) => {
    listEl.replaceChildren();
    items.forEach((w) => {
      const bq = document.createElement('blockquote');
      const p = document.createElement('p');
      const c = document.createElement('cite');
      p.textContent = w.message;
      c.textContent = w.name;
      bq.append(p, c);
      listEl.append(bq);
    });
  };
  render(loadLocal());

  // Fetch shared wishes from the central wishes API so both invites stay in sync
  fetch(WISHES_API, { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data && Array.isArray(data.wishes)) {
        const merged = withSeed(data.wishes);
        saveLocal(merged);
        render(merged);
      }
    })
    .catch(() => {});

  msgEl.addEventListener('input', () => {
    if (counterEl) counterEl.textContent = msgEl.value.length + ' / 200';
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = nameEl.value.trim();
    const message = msgEl.value.trim();
    if (!name || !message) {
      if (statusEl) statusEl.textContent = 'Please add your name and a wish.';
      return;
    }

    const entry = { name, message, at: Date.now() };
    const items = loadLocal();
    items.unshift(entry);
    saveLocal(items);
    render(items);
    form.reset();
    if (counterEl) counterEl.textContent = '0 / 200';
    if (statusEl) statusEl.textContent = 'Thank you! Your wish is now part of our celebration.';

    try {
      const res = await fetch(WISHES_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.wishes)) {
          const merged = withSeed(data.wishes);
          saveLocal(merged);
          render(merged);
        }
      }
    } catch (_) {}
  });
}
