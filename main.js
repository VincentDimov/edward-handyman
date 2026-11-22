/* EdwardCanFixit: site behavior. No dependencies.
   Edit CONFIG to switch content on. Empty values ('') stay hidden on the site. */
(() => {
  'use strict';

  const CONFIG = {
    business: 'EdwardCanFixit',
    first: 'Edward',
    last: '',
    phone: '+19803713112',
    phoneDisplay: '(980) 371-3112',
    city: 'Charlotte',
    state: 'NC',
    url: 'https://edward-handyman.vercel.app',

    // ---- Fill in when you have it. '' keeps it hidden. ----
    email: '',          // e.g. 'edward@example.com' → email buttons and links appear
    responseTime: '',   // e.g. '2 hours' → "I reply within 2 hours." in the quote form (only if it's true!)
    guarantee: '',      // exact guarantee wording Edward stands behind → shown in Why Edward + FAQ
    license: '',        // exact licensing/insurance wording → shown in Why Edward + FAQ
    price: {
      note: '',         // e.g. '$__ minimum visit, then $__ per hour.' → How it works + FAQ
      furniture: '',    // e.g. 'From $__ per piece'
      tv: '',           // e.g. 'From $__'
      deck: '',
      interior: '', carpentry: '', outdoor: '', fixtures: '', smart: '', seasonal: ''
    }
  };

  // Before/after captions, used once the #work section is switched on.
  const WORK = [
    ['[[JOB_TITLE_1]]', '[[DESCRIBE THE JOB]]'],
    ['[[JOB_TITLE_2]]', '[[DESCRIBE THE JOB]]'],
    ['[[JOB_TITLE_3]]', '[[DESCRIBE THE JOB]]']
  ];

  const ICONS = 'assets/icons.svg';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const get = path => path.split('.').reduce((o, k) => (o && o[k] != null ? o[k] : ''), CONFIG);
  const smsHref = body => `sms:${CONFIG.phone}${body ? '?&body=' + encodeURIComponent(body) : ''}`;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  const NS = 'http://www.w3.org/2000/svg';
  const icon = id => {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'i');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const use = document.createElementNS(NS, 'use');
    use.setAttribute('href', `${ICONS}#${id}`);
    svg.appendChild(use);
    return svg;
  };

  /* ---------- in-page links: render every section first so the jump lands in the right place ---------- */
  const fullRender = () => document.documentElement.classList.add('cv-off');
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]');
    if (!a || a.origin !== location.origin || a.pathname !== location.pathname) return;
    fullRender();
  }, true);
  addEventListener('hashchange', fullRender);

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ---------- lightweight conversion tracking ----------
     Sends events to whichever analytics is installed (Vercel Web Analytics, GA4 or Plausible).
     Does nothing if none is installed. No cookies are set by this code. */
  function track(name, data = {}) {
    try {
      if (typeof window.va === 'function') window.va('event', { name, data });
      if (typeof window.gtag === 'function') window.gtag('event', name, data);
      if (typeof window.plausible === 'function') window.plausible(name, { props: data });
    } catch (e) { /* analytics must never break the page */ }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="tel:"], a[href^="sms:"], a[href^="mailto:"]');
    if (!a || a.getAttribute('aria-disabled') === 'true') return;
    const kind = a.protocol === 'tel:' ? 'call_click' : a.protocol === 'sms:' ? 'text_click' : 'email_click';
    const where = a.closest('section[id], header, footer, .mbar');
    track(kind, { where: where ? (where.id || where.className.split(' ')[0] || where.tagName.toLowerCase()) : 'page' });
  });

  /* ---------- config-driven content ---------- */
  $$('[data-show-if]').forEach(el => { if (get(el.dataset.showIf)) el.hidden = false; });
  $$('[data-fill]').forEach(el => { const v = get(el.dataset.fill); if (v) el.textContent = v; });
  if (CONFIG.email) {
    $$('[data-email-link]').forEach(a => {
      a.href = 'mailto:' + CONFIG.email;
      if (!a.textContent.trim()) a.textContent = CONFIG.email;
    });
  }
  $$('a[data-sms]').forEach(a => { a.href = smsHref(a.dataset.sms); });

  /* ---------- reveals (once) ---------- */
  $$('[data-stagger]').forEach(g => [...g.children].forEach((c, i) => {
    c.classList.add('reveal');
    c.style.setProperty('--i', i);
  }));
  const rv = $$('.reveal');
  const settle = el => {
    // Once revealed, drop the reveal classes so hover transitions are snappy again.
    el.addEventListener('transitionend', function done(ev) {
      if (ev.propertyName !== 'opacity') return;
      el.classList.remove('reveal', 'in');
      el.removeEventListener('transitionend', done);
    });
  };
  if (!('IntersectionObserver' in window)) {
    rv.forEach(e => e.classList.add('in', 'seen'));
  } else {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      settle(en.target);
      en.target.classList.add('in', 'seen');
      io.unobserve(en.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(e => io.observe(e));
  }

  /* ---------- hero: gentle parallax on the photo collage (desktop, motion allowed) ---------- */
  const depth = $$('[data-depth]');
  if (depth.length && !reduce && matchMedia('(min-width: 980px)').matches) {
    let ticking = false;
    const paint = () => {
      ticking = false;
      const y = scrollY;
      if (y > innerHeight * 1.5) return;
      depth.forEach(el => { el.style.transform = `translate3d(0,${(y * parseFloat(el.dataset.depth)).toFixed(1)}px,0)`; });
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
  }

  /* ---------- service cards: expand/collapse ---------- */
  $$('.card-toggle').forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!open));
    b.closest('.card').classList.toggle('open', !open);
    $('.t', b).textContent = open ? 'See the jobs' : 'Hide the jobs';
  }));

  /* ---------- honey-do list builder (tabs + chips + list) ---------- */
  const chipsRoot = $('#chips'), padList = $('#pad-list'), tabsEl = $('#b-tabs');
  if (chipsRoot && padList && tabsEl) {
    const KEY = 'ecf-honeydo';
    const builder = $('#builder');
    const selected = new Map(); // id -> label
    const chips = [];
    const tabs = [];
    const empty = $('#pad-empty'), count = $('#b-count'), sms = $('#b-sms'), mail = $('#b-mail');
    const nameIn = $('#b-name'), townIn = $('#b-town'), q = $('#b-q'), hint = $('#b-hint');
    const chipById = id => chipsRoot.querySelector(`.chip[data-id="${id}"]`);

    $$('#fix .card').forEach((card, ci) => {
      const title = $('h3', card).textContent.trim();
      const use = $('.pc-ico use', card);
      const iconId = card.dataset.icon || (use ? use.getAttribute('href').split('#')[1] : 'i-list');

      // tab
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'b-tab';
      tab.id = `b-tab-${ci}`;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', `chips-${ci}`);
      tab.setAttribute('aria-selected', String(ci === 0));
      tab.tabIndex = ci === 0 ? 0 : -1;
      const bl = document.createElement('span');
      bl.className = `bl c${(ci % 5) + 1}`;
      bl.setAttribute('aria-hidden', 'true');
      bl.appendChild(icon(iconId));
      const lbl = document.createElement('span');
      lbl.textContent = card.dataset.tab || title;
      const n = document.createElement('span');
      n.className = 'b-n';
      n.hidden = true;
      n.setAttribute('aria-hidden', 'true');
      tab.append(bl, lbl, n);
      tabsEl.appendChild(tab);
      tabs.push({ tab, n, ci, label: lbl.textContent });

      // panel
      const group = document.createElement('div');
      group.className = 'group' + (ci === 0 ? ' active' : '');
      group.id = `chips-${ci}`;
      group.setAttribute('role', 'tabpanel');
      group.setAttribute('aria-labelledby', tab.id);
      const h = document.createElement('h3');
      h.className = 'g-title';
      h.textContent = title;
      const wrap = document.createElement('div');
      wrap.className = 'chips';
      $$('li', card).forEach((li, i) => {
        const label = li.textContent.trim();
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip';
        b.setAttribute('aria-pressed', 'false');
        b.dataset.id = `c${ci}-${i}`;
        b.dataset.cat = ci;
        b.textContent = label;
        b.addEventListener('click', () => toggleChip(b));
        wrap.appendChild(b);
        chips.push({ b, group, text: label.toLowerCase() });
      });
      group.append(h, wrap);
      chipsRoot.appendChild(group);
    });

    /* tabs: click + arrow keys (automatic activation) */
    const selectTab = (i, focus) => {
      tabs.forEach(t => {
        const on = t.ci === i;
        t.tab.setAttribute('aria-selected', String(on));
        t.tab.tabIndex = on ? 0 : -1;
        $(`#chips-${t.ci}`).classList.toggle('active', on);
      });
      if (focus) tabs[i].tab.focus();
      tabs[i].tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    };
    tabs.forEach(t => {
      t.tab.addEventListener('click', () => selectTab(t.ci, false));
      t.tab.addEventListener('keydown', e => {
        const last = tabs.length - 1;
        let to = null;
        if (e.key === 'ArrowRight') to = t.ci === last ? 0 : t.ci + 1;
        else if (e.key === 'ArrowLeft') to = t.ci === 0 ? last : t.ci - 1;
        else if (e.key === 'Home') to = 0;
        else if (e.key === 'End') to = last;
        if (to === null) return;
        e.preventDefault();
        selectTab(to, true);
      });
    });

    const listText = () => [...selected.values()].map(l => '• ' + l).join('\n');
    function message() {
      const who = nameIn.value.trim(), town = townIn.value.trim();
      const intro = who ? ` It's ${who}${town ? ' in ' + town : ''}.` : town ? ` I'm in ${town}.` : '';
      return `Hi Edward!${intro} Could I get a free quote for these jobs?\n\n${listText()}\n\nThanks!`;
    }

    function refresh() {
      const total = selected.size;
      empty.hidden = total > 0;
      count.textContent = total ? `${total} job${total > 1 ? 's' : ''} on your list` : 'Your list is empty';
      [sms, mail].forEach(a => a && a.setAttribute('aria-disabled', String(total === 0)));
      const body = message();
      sms.href = smsHref(body);
      if (mail && CONFIG.email) {
        mail.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Quote request: honey-do list')}&body=${encodeURIComponent(body)}`;
      }
      // per-tab counters
      tabs.forEach(t => {
        const k = [...selected.keys()].filter(id => id.startsWith(`c${t.ci}-`)).length;
        t.n.hidden = k === 0;
        t.n.textContent = k;
        t.tab.setAttribute('aria-label', k ? `${t.label}, ${k} on your list` : t.label);
      });
      const f = $('#f-list'), note = $('#f-list-note');
      if (f) f.value = [...selected.values()].join('; ');
      if (note) {
        note.hidden = total === 0;
        note.textContent = total ? `Your honey-do list (${total} job${total > 1 ? 's' : ''}) will be included.` : '';
      }
      store.set(KEY, [...selected.entries()]);
    }

    function addItem(id, label, animate = true) {
      if (selected.has(id)) return;
      selected.set(id, label);
      const chip = chipById(id);
      if (chip) chip.setAttribute('aria-pressed', 'true');
      const li = document.createElement('li');
      li.dataset.id = id;
      if (animate) li.className = 'new';
      const t = document.createElement('span');
      t.textContent = label;
      const st = document.createElement('span');
      st.className = 'stamp';
      st.setAttribute('aria-hidden', 'true');
      st.textContent = 'Added';
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'rm';
      rm.setAttribute('aria-label', 'Remove ' + label);
      rm.textContent = '×';
      rm.addEventListener('click', () => {
        const next = li.nextElementSibling || li.previousElementSibling;
        removeItem(id);
        refresh();
        (next ? $('.rm', next) : q || nameIn).focus();
      });
      li.append(t, st, rm);
      padList.appendChild(li);
      padList.scrollTop = padList.scrollHeight;
    }

    function removeItem(id) {
      selected.delete(id);
      const chip = chipById(id);
      if (chip) chip.setAttribute('aria-pressed', 'false');
      const li = padList.querySelector(`li[data-id="${id}"]`);
      if (li) li.remove();
    }

    function toggleChip(b) {
      const id = b.dataset.id;
      if (selected.has(id)) removeItem(id);
      else { addItem(id, b.textContent); track('list_add', { job: b.textContent }); }
      refresh();
    }

    /* search across all tabs + add your own */
    const STOP = new Set(['and', 'the', 'for', 'with', 'my', 'in', 'of', 'to', 'an', 'on', 'fix', 'fixing', 'repair', 'repairs', 'install', 'replace', 'need', 'new', 'old', 'some', 'help']);
    const words = s => s.toLowerCase().split(/[^a-z0-9]+/)
      .filter(w => w.length > 1 && !STOP.has(w))
      .map(w => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w));
    function filter() {
      const ws = words(q.value);
      const on = ws.length > 0;
      chipsRoot.classList.toggle('searching', on);
      if (builder) builder.classList.toggle('searching', on);
      $$('.group', chipsRoot).forEach(g => g.classList.remove('has-match'));
      let n = 0;
      chips.forEach(c => {
        const m = on && ws.some(w => c.text.includes(w));
        c.b.classList.toggle('match', m);
        if (m) { n++; c.group.classList.add('has-match'); }
      });
      if (!q.value.trim()) hint.textContent = '';
      else if (n) hint.textContent = `${n} matching job${n > 1 ? 's' : ''}. Tap one, or press Add to use your own words.`;
      else hint.textContent = 'No match. Press Add to put it on your list in your own words.';
      return n;
    }
    function addCustom() {
      const text = q.value.trim().replace(/\s+/g, ' ').slice(0, 80);
      if (!text) { q.focus(); return; }
      const matches = chips.filter(c => c.b.classList.contains('match'));
      const exact = chips.find(c => c.text === text.toLowerCase());
      const pick = exact || (matches.length === 1 ? matches[0] : null);
      if (pick) addItem(pick.b.dataset.id, pick.b.textContent);
      else addItem('u' + Date.now().toString(36), text.charAt(0).toUpperCase() + text.slice(1));
      track('list_add', { job: pick ? pick.b.textContent : 'custom' });
      q.value = '';
      filter();
      refresh();
      toast('Added to your list.');
    }
    q.addEventListener('input', filter);
    q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addCustom(); } });
    $('#b-add').addEventListener('click', addCustom);

    /* send, copy, clear */
    [sms, mail].forEach(a => a && a.addEventListener('click', e => {
      if (!selected.size) { e.preventDefault(); toast('Add at least one job first.'); return; }
      track('list_send', { via: a === sms ? 'text' : 'email', jobs: selected.size });
    }));
    $('#b-copy').addEventListener('click', async () => {
      if (!selected.size) { toast('Add at least one job first.'); return; }
      try {
        await navigator.clipboard.writeText(message());
        toast(`List copied. Text it to ${CONFIG.phoneDisplay}.`);
        track('list_copy', { jobs: selected.size });
      } catch (e) { toast(`Couldn't copy. Text your list to ${CONFIG.phoneDisplay}.`); }
    });
    $('#b-clear').addEventListener('click', () => { [...selected.keys()].forEach(removeItem); refresh(); });
    [nameIn, townIn].forEach(i => i.addEventListener('input', refresh));

    /* restore a list from an earlier visit */
    const saved = store.get(KEY);
    if (Array.isArray(saved)) {
      saved.forEach(item => {
        if (!Array.isArray(item) || typeof item[0] !== 'string' || typeof item[1] !== 'string') return;
        const [id, label] = item;
        const chip = chipById(id);
        if (chip && chip.textContent === label) addItem(id, label, false);
        else if (!chip) addItem(id.startsWith('u') ? id : 'u' + id, label, false);
      });
    }
    refresh();
  }

  /* ---------- before / after sliders (only when the section is switched on) ---------- */
  const row = $('#ba-row'), tpl = $('#ba-tpl');
  if (row && tpl && !row.closest('[hidden]')) {
    WORK.forEach(([title, desc]) => {
      const node = tpl.content.cloneNode(true);
      $('.ba-title', node).textContent = title;
      $('.ba-desc', node).textContent = desc;
      row.appendChild(node);
    });
    $$('.ba', row).forEach(ba => {
      const range = $('input', ba), after = $('.ba-after', ba), handle = $('.ba-handle', ba);
      let target = 50, cur = 50, raf = 0, drag = false;
      const paint = () => {
        cur = reduce ? target : cur + (target - cur) * 0.16;
        if (Math.abs(target - cur) < 0.05) { cur = target; raf = 0; } else raf = requestAnimationFrame(paint);
        after.style.clipPath = `inset(0 0 0 ${cur.toFixed(2)}%)`;
        handle.style.transform = `translateX(${cur.toFixed(2)}%)`;
      };
      const go = v => { target = clamp(v, 0, 100); range.value = Math.round(target); if (!raf) raf = requestAnimationFrame(paint); };
      const fromX = x => { const r = ba.getBoundingClientRect(); go(((x - r.left) / r.width) * 100); };
      ba.addEventListener('pointerdown', e => { drag = true; ba.setPointerCapture(e.pointerId); fromX(e.clientX); });
      ba.addEventListener('pointermove', e => { if (drag) fromX(e.clientX); });
      ['pointerup', 'pointercancel'].forEach(t => ba.addEventListener(t, () => { drag = false; }));
      range.addEventListener('input', () => go(+range.value));
      paint();
    });
  }

  /* ---------- count-up (once; real numbers only) ---------- */
  $$('[data-count]').filter(el => !el.closest('[hidden]')).forEach(el => {
    const n = parseFloat(el.dataset.count);
    if (isNaN(n) || !('IntersectionObserver' in window)) return;
    const final = el.dataset.count;
    el.textContent = '0';
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      if (reduce) { el.textContent = final; return; }
      const t0 = performance.now(), dur = 1100;
      const step = t => {
        const k = clamp((t - t0) / dur);
        el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step); else el.textContent = final;
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
  });

  /* ---------- NC + SC map with a Charlotte-area close-up ---------- */
  const map = $('#map');
  if (map) {
    const P =([lon, lat]) => [(lon + 84.6) * 100, (36.9 - lat) * 120];
    const mk = (tag, attrs = {}, parent = map) => {
      const n = document.createElementNS(NS, tag);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      parent.appendChild(n);
      return n;
    };
    const pathD = pts => 'M' + pts.map(p => P(p).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
    const NC = [[-84.32,35.0],[-83.1,35.78],[-82.0,36.1],[-81.68,36.59],[-75.87,36.55],[-75.5,35.25],[-76.52,34.6],[-77.9,33.9],[-78.55,33.86],[-79.68,34.8],[-80.8,34.82],[-81.04,35.15],[-82.35,35.2],[-83.1,35.0]];
    const SC = [[-78.55,33.86],[-79.68,34.8],[-80.8,34.82],[-81.04,35.15],[-82.35,35.2],[-83.1,35.0],[-83.35,34.7],[-82.9,34.45],[-82.2,33.8],[-81.9,33.4],[-81.45,33.0],[-80.9,32.1],[-80.7,32.3],[-79.9,32.7],[-79.2,33.2]];
    const ncD = pathD(NC), scD = pathD(SC);
    const base = mk('g', { class: 'base-map' }); // the full two-state map (hidden on phones when a close-up is shown)
    mk('path', { class: 'state', d: ncD }, base);
    mk('path', { class: 'state', d: scD }, base);
    [['NORTH CAROLINA', [-78.6, 35.75]], ['SOUTH CAROLINA', [-80.6, 33.6]]].forEach(([t, ll]) => {
      const [x, y] = P(ll);
      mk('text', { class: 'state-lbl', x, y }, base).textContent = t;
    });

    const C = { // public geography (lon, lat), not business facts
      'charlotte, nc':[-80.84,35.23],'raleigh, nc':[-78.64,35.78],'durham, nc':[-78.9,35.99],'greensboro, nc':[-79.79,36.07],
      'winston-salem, nc':[-80.24,36.1],'asheville, nc':[-82.55,35.6],'wilmington, nc':[-77.94,34.23],'fayetteville, nc':[-78.88,35.05],
      'cary, nc':[-78.78,35.79],'hickory, nc':[-81.34,35.73],'boone, nc':[-81.67,36.22],'jacksonville, nc':[-77.43,34.75],
      'concord, nc':[-80.58,35.41],'gastonia, nc':[-81.19,35.26],'salisbury, nc':[-80.47,35.67],'pinehurst, nc':[-79.47,35.19],
      'hendersonville, nc':[-82.46,35.32],'morehead city, nc':[-76.73,34.72],'southport, nc':[-78.02,33.92],'nags head, nc':[-75.62,35.96],
      'huntersville, nc':[-80.84,35.41],'matthews, nc':[-80.72,35.12],'mooresville, nc':[-80.81,35.58],'wake forest, nc':[-78.51,35.98],
      'mint hill, nc':[-80.65,35.18],'cornelius, nc':[-80.86,35.49],'davidson, nc':[-80.85,35.5],'indian trail, nc':[-80.67,35.08],
      'monroe, nc':[-80.55,34.99],'kannapolis, nc':[-80.62,35.49],'belmont, nc':[-81.04,35.24],'pineville, nc':[-80.89,35.08],
      'charleston, sc':[-79.93,32.78],'columbia, sc':[-81.03,34.0],'greenville, sc':[-82.39,34.85],'spartanburg, sc':[-81.93,34.95],
      'myrtle beach, sc':[-78.89,33.69],'hilton head, sc':[-80.75,32.22],'rock hill, sc':[-81.03,34.92],'florence, sc':[-79.76,34.2],
      'aiken, sc':[-81.72,33.56],'mount pleasant, sc':[-79.86,32.79],'summerville, sc':[-80.18,33.02],'beaufort, sc':[-80.67,32.43],
      'anderson, sc':[-82.65,34.5],'fort mill, sc':[-80.95,35.0],'clemson, sc':[-82.84,34.68],'sumter, sc':[-80.34,33.92],
      'lexington, sc':[-81.24,33.98],'pawleys island, sc':[-79.12,33.43],'bluffton, sc':[-80.86,32.24],'greer, sc':[-82.23,34.94],
      'tega cay, sc':[-81.03,35.02],'lancaster, sc':[-80.77,34.72],'indian land, sc':[-80.85,35.0]
    };
    const pins = $$('#city-list li').map(li => {
      const name = li.textContent.trim();
      const ll = C[name.toLowerCase().replace(/\s+/g, ' ')];
      if (!ll) return null;
      const [x, y] = P(ll);
      return { name: name.split(',')[0], x, y, home: li.hasAttribute('data-home') };
    }).filter(Boolean);

    // Place labels without overlapping pins or other labels.
    const labelPins = (list, b) => {
      const boxes = list.map(p => ({ x0: p.x - 10, y0: p.y - 10, x1: p.x + 10, y1: p.y + 10 }));
      const hit = r => r.x0 < b.x0 || r.x1 > b.x1 || r.y0 < b.y0 || r.y1 > b.y1 ||
        boxes.some(o => r.x0 < o.x1 && r.x1 > o.x0 && r.y0 < o.y1 && r.y1 > o.y0);
      list.forEach(p => {
        const w = p.name.length * 9.8, h = 17;
        const opts = [
          { x: p.x + 13, y: p.y + 6, a: 'start', r: { x0: p.x + 13, y0: p.y - h / 2, x1: p.x + 13 + w, y1: p.y + h / 2 } },
          { x: p.x - 13, y: p.y + 6, a: 'end', r: { x0: p.x - 13 - w, y0: p.y - h / 2, x1: p.x - 13, y1: p.y + h / 2 } },
          { x: p.x, y: p.y + 27, a: 'middle', r: { x0: p.x - w / 2, y0: p.y + 12, x1: p.x + w / 2, y1: p.y + 12 + h } },
          { x: p.x, y: p.y - 15, a: 'middle', r: { x0: p.x - w / 2, y0: p.y - 28, x1: p.x + w / 2, y1: p.y - 11 } }
        ];
        const o = opts.find(c => !hit(c.r)) || opts[0];
        boxes.push(o.r);
        mk('text', { class: 'pin-lbl' + (p.home ? ' home' : ''), x: o.x.toFixed(1), y: o.y.toFixed(1), 'text-anchor': o.a }).textContent = p.name;
      });
    };
    const drawPins = (list, parent = map) => list.forEach(p => {
      if (p.home) mk('circle', { class: 'pulse', cx: p.x, cy: p.y, r: 9 }, parent);
      mk('circle', { class: 'pin' + (p.home ? ' home' : ''), cx: p.x, cy: p.y, r: p.home ? 8 : 6 }, parent);
    });

    if (pins.length) {
      const xs = pins.map(p => p.x), ys = pins.map(p => p.y);
      const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
      const clustered = pins.length > 1 && maxX - minX < 160 && maxY - minY < 140;
      if (!clustered) {
        drawPins(pins);
        labelPins(pins, { x0: 0, y0: 0, x1: 940, y1: 600 });
      } else {
        // Main map: highlight the cluster. Close-up box in the empty ocean corner.
        pins.forEach(p => mk('circle', { class: 'pin' + (p.home ? ' home' : ''), cx: p.x, cy: p.y, r: p.home ? 6 : 4 }, base));
        mk('rect', { class: 'cluster', x: minX - 14, y: minY - 14, width: maxX - minX + 28, height: maxY - minY + 28, rx: 10 }, base);
        const box = { x: 560, y: 382, w: 368, h: 210 };
        const pad = 18, titleH = 34, labelRoom = 120;
        const k = Math.min((box.w - 2 * pad - labelRoom) / Math.max(maxX - minX, 1), (box.h - titleH - 2 * pad) / Math.max(maxY - minY, 1), 4);
        const cx0 = (minX + maxX) / 2, cy0 = (minY + maxY) / 2;
        const X0 = box.x + pad + (box.w - 2 * pad - labelRoom) / 2;
        const Y0 = box.y + titleH + pad + (box.h - titleH - 2 * pad) / 2;
        const T = (x, y) => [X0 + k * (x - cx0), Y0 + k * (y - cy0)];
        mk('path', { class: 'leader', d: `M${cx0.toFixed(1)} ${(maxY + 14).toFixed(1)}L${box.x + 40} ${box.y}` }, base);
        const defs = mk('defs');
        const clip = mk('clipPath', { id: 'inset-clip' }, defs);
        mk('rect', { x: box.x, y: box.y, width: box.w, height: box.h, rx: 14 }, clip);
        mk('rect', { class: 'inset-bg', x: box.x, y: box.y, width: box.w, height: box.h, rx: 14 });
        const g = mk('g', { 'clip-path': 'url(#inset-clip)' });
        const zoom = mk('g', { transform: `translate(${X0.toFixed(1)} ${Y0.toFixed(1)}) scale(${k.toFixed(3)}) translate(${(-cx0).toFixed(1)} ${(-cy0).toFixed(1)})` }, g);
        mk('path', { class: 'state inset-state', d: ncD }, zoom);
        mk('path', { class: 'state inset-state', d: scD }, zoom);
        [['NC', -80.5, 35.52], ['SC', -81.15, 34.8]].forEach(([t, lon, lat]) => {
          const [tx, ty] = T(...P([lon, lat]));
          if (tx > box.x + 30 && tx < box.x + box.w - 30 && ty > box.y + titleH + 20 && ty < box.y + box.h - 8) {
            mk('text', { class: 'st-mini', x: tx.toFixed(1), y: ty.toFixed(1) }, g).textContent = t;
          }
        });
        mk('rect', { class: 'inset-frame', x: box.x, y: box.y, width: box.w, height: box.h, rx: 14 });
        mk('text', { class: 'inset-title', x: box.x + pad, y: box.y + 26 }).textContent = 'CHARLOTTE AREA';
        const placed = pins.map(p => { const [x, y] = T(p.x, p.y); return { ...p, x, y }; });
        drawPins(placed);
        labelPins(placed, { x0: box.x + 6, y0: box.y + titleH, x1: box.x + box.w - 6, y1: box.y + box.h - 4 });
        // On phones, show just the close-up so labels stay readable.
        const mq = matchMedia('(max-width: 640px)');
        const fit = () => {
          map.setAttribute('viewBox', mq.matches ? `${box.x - 8} ${box.y - 8} ${box.w + 16} ${box.h + 16}` : '0 0 940 600');
          base.style.display = mq.matches ? 'none' : '';
        };
        fit();
        if (mq.addEventListener) mq.addEventListener('change', fit);
      }
    }
  }

  /* ---------- vCard + share ---------- */
  function vcard() {
    const lines = [
      'BEGIN:VCARD', 'VERSION:3.0',
      `N:${CONFIG.last};${CONFIG.first};;;`,
      `FN:${CONFIG.first} (${CONFIG.business})`,
      `ORG:${CONFIG.business}`,
      'TITLE:Handyman',
      `TEL;TYPE=CELL,VOICE:${CONFIG.phone}`
    ];
    if (CONFIG.email) lines.push(`EMAIL;TYPE=INTERNET:${CONFIG.email}`);
    lines.push(
      `URL:${CONFIG.url}`,
      `ADR;TYPE=WORK:;;;${CONFIG.city};${CONFIG.state};;US`,
      'NOTE:Handyman in Charlotte\\, NC. Open 7 days\\, 8 AM-7 PM. Text a photo for a free quote.',
      'END:VCARD'
    );
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8' }));
    a.download = 'EdwardCanFixit.vcf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('Contact card saved.');
    track('vcard_save');
  }
  async function share() {
    const data = { title: CONFIG.business, text: 'Handyman in Charlotte, NC. Small jobs done right.', url: location.href };
    try {
      if (navigator.share) { await navigator.share(data); track('share', { via: 'native' }); return; }
      await navigator.clipboard.writeText(location.href);
      toast('Link copied.');
      track('share', { via: 'copy' });
    } catch (e) { if (e && e.name !== 'AbortError') toast('Copy the link from your address bar.'); }
  }
  $$('[data-action="vcard"]').forEach(b => b.addEventListener('click', vcard));
  $$('[data-action="share"]').forEach(b => b.addEventListener('click', share));

  /* ---------- 3-step quote request ---------- */
  const form = $('#estimate');
  if (form) {
    const loadedAt = Date.now();
    const endpoint = (form.getAttribute('action') || '').trim();
    const live = /^https:\/\//.test(endpoint);
    const msg = $('#f-msg'), btn = $('#f-submit'), done = $('#f-done'), countEl = $('#q-count');
    const steps = $$('.q-step', form);
    const bar = $$('.q-progress li', form);
    const say = (t, cls) => { msg.textContent = t; msg.className = 'form-msg ' + (cls || ''); };
    const REQUIRED = { name: 'your name', phone: 'a phone number', town: 'your town' };
    let cur = 0;

    if (!live) {
      // No endpoint yet: the request becomes a pre-filled text to Edward. Photos get attached in the texting app.
      const photo = $('.f-photo', form);
      if (photo) photo.hidden = true;
      const note = $('#q-photo-note');
      if (note) note.hidden = false;
      btn.textContent = 'Send my request by text';
    }

    const kinds = () => $$('input[name="kind"]:checked', form).map(i => i.value);
    const field = n => form.elements[n];

    const show = (i, focus = true) => {
      cur = i;
      steps.forEach((s, k) => s.classList.toggle('active', k === i));
      bar.forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
      if (countEl) countEl.textContent = `Step ${i + 1} of ${steps.length}: ${$('legend', steps[i]).textContent}`;
      say('');
      if (focus) {
        const first = $('input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, select, input[type=checkbox], input[type=radio]:checked', steps[i]);
        if (first) first.focus({ preventScroll: true });
        const card = form.closest('.quote-card');
        if (card && card.getBoundingClientRect().top < 70) card.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
        track('quote_step', { step: i + 1 });
      }
    };

    // Step 1: a kind of job, a description or a honey-do list is enough.
    const validJob = () => {
      const txt = field('message');
      const ok = kinds().length > 0 || txt.value.trim().length >= 3 || !!(($('#f-list') || {}).value);
      txt.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    const validContact = () => {
      const missing = [];
      let first = null;
      Object.keys(REQUIRED).forEach(n => {
        const f = field(n);
        const v = f.value.trim();
        const ok = n === 'phone' ? v.replace(/\D/g, '').length >= 10 : v.length > 0;
        f.setAttribute('aria-invalid', String(!ok));
        if (!ok) { missing.push(n === 'phone' && v ? 'a full phone number (10 digits)' : REQUIRED[n]); if (!first) first = f; }
      });
      return { first, missing };
    };
    field('message').addEventListener('input', () => { if (field('message').getAttribute('aria-invalid') === 'true') validJob(); });
    Object.keys(REQUIRED).forEach(n => field(n).addEventListener('input', () => {
      if (field(n).getAttribute('aria-invalid') === 'true') validContact();
    }));

    const next = () => {
      if (cur === 0 && !validJob()) {
        say('Pick a kind of job, or tell me a little about it.', 'err');
        field('message').focus();
        return;
      }
      if (cur < steps.length - 1) show(cur + 1);
    };
    $$('[data-next]', form).forEach(b => b.addEventListener('click', next));
    $$('[data-back]', form).forEach(b => b.addEventListener('click', () => { if (cur > 0) show(cur - 1); }));

    const fields = () => ({
      kinds: kinds(),
      when: (form.querySelector('input[name="when"]:checked') || {}).value || '',
      name: field('name').value.trim(),
      phone: field('phone').value.trim(),
      town: field('town').value.trim(),
      message: field('message').value.trim(),
      time: field('contact_time').value,
      list: ($('#f-list') || {}).value || ''
    });

    function showDone(mode, d) {
      const first = d.name.split(' ')[0];
      const h = $('#f-done-h'), p = $('#f-done-p'), cta = $('#f-done-cta'), again = $('#f-again');
      cta.textContent = '';
      const link = (href, text, cls, ic) => {
        const a = document.createElement('a');
        a.className = 'btn ' + cls;
        a.href = href;
        if (ic) a.appendChild(icon(ic));
        a.append(text);
        cta.appendChild(a);
        return a;
      };
      if (mode === 'sms') {
        const lines = ['Hi Edward! Quote request from your website.'];
        if (d.kinds.length) lines.push('Job: ' + d.kinds.join(', '));
        if (d.message) lines.push('Details: ' + d.message);
        if (d.list) lines.push('List: ' + d.list);
        if (d.when) lines.push('When: ' + d.when);
        lines.push('Name: ' + d.name, 'Phone: ' + d.phone, 'Town: ' + d.town, 'Best time: ' + d.time);
        const body = lines.join('\n');
        h.textContent = `Almost done, ${first}!`;
        p.textContent = 'Tap the button to send your request to Edward as a text. Your texting app opens with everything filled in. Add photos there before you hit send.';
        link(smsHref(body), 'Send my request', 'btn-primary', 'i-chat');
        const copy = document.createElement('button');
        copy.type = 'button';
        copy.className = 'btn btn-secondary';
        copy.textContent = 'On a computer? Copy it';
        copy.addEventListener('click', async () => {
          try { await navigator.clipboard.writeText(body); toast(`Copied. Text it to ${CONFIG.phoneDisplay}.`); }
          catch (e) { toast(`Text your request to ${CONFIG.phoneDisplay}.`); }
        });
        cta.appendChild(copy);
        again.textContent = 'Edit my request';
      } else {
        h.textContent = `Thanks, ${first}! Your request is in.`;
        p.textContent = `I'll get back to you at ${d.phone}${CONFIG.responseTime ? ' within ' + CONFIG.responseTime : ''} to talk through the job and give you a clear price.`;
        link(smsHref('Hi Edward! I just sent a quote request on your website. Here are photos of the job:'), 'Text me photos to speed things up', 'btn-primary', 'i-camera');
        again.textContent = 'Send another request';
      }
      form.hidden = true;
      done.hidden = false;
      done.focus();
    }
    $('#f-again').addEventListener('click', () => {
      done.hidden = true;
      form.hidden = false;
      show(0);
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      // Enter in an earlier step moves forward instead of sending.
      if (cur < steps.length - 1) { next(); return; }
      if (!validJob()) { show(0); say('Pick a kind of job, or tell me a little about it.', 'err'); return; }
      const { first, missing } = validContact();
      if (first) {
        say(`Please add ${missing.join(', ')}.`, 'err');
        first.focus();
        return;
      }
      // Spam checks: honeypot filled, or submitted faster than a person could type.
      if (form.elements._gotcha.value || Date.now() - loadedAt < 3000) { showDone('sent', fields()); return; }
      const d = fields();
      if (!live) { track('form_submit', { via: 'text' }); showDone('sms', d); return; }
      btn.disabled = true;
      say('Sending…');
      try {
        const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        track('form_submit', { via: 'form' });
        say('');
        form.reset();
        showDone('sent', d);
      } catch (err) {
        say(`Something went wrong. Please text or call ${CONFIG.phoneDisplay}.`, 'err');
        track('form_error');
      } finally { btn.disabled = false; }
    });

    show(0, false);
  }

  /* ---------- FAQ structured data, built from the visible FAQ ---------- */
  const faqs = $$('.faq details').filter(d => !d.closest('[hidden]') && !d.hidden);
  if (faqs.length) {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(d => ({
        '@type': 'Question',
        name: $('summary', d).textContent.trim(),
        acceptedAnswer: { '@type': 'Answer', text: $('p', d).textContent.trim() }
      }))
    });
    document.head.appendChild(s);
  }

  const yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
