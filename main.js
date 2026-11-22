/* Edward's digital business card. No dependencies.
   Placeholders like [[PHONE_E164]] are replaced with find-and-replace across the folder (see README). */
(() => {
  'use strict';

  const CONFIG = {
    first: 'Edward',
    last: '[[LAST NAME]]',
    business: '[[BUSINESS NAME]]',
    phone: '[[PHONE_E164]]',
    email: '[[EMAIL]]',
    city: '[[CITY]]',
    state: '[[STATE]]',
    url: '[[SITE_URL]]'
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* ---------- reveals (once) ---------- */
  $$('[data-stagger]').forEach(g => [...g.children].forEach((c, i) => {
    c.classList.add('reveal');
    c.style.setProperty('--i', i);
  }));
  const rv = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    rv.forEach(e => e.classList.add('in'));
  } else {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(e => io.observe(e));
  }

  /* ---------- hero scroll story ---------- */
  const hero = $('#top');
  const frame = $('#s-frame'), screw = $('#s-screw'), crack = $('#s-crack'),
        patch = $('#s-patch'), check = $('#s-check');
  function scene(p) {
    const e = 1 - Math.pow(1 - p, 3);
    frame.style.transform = `rotate(${(-11 * (1 - e)).toFixed(2)}deg)`;
    screw.style.transform = `rotate(${(p * 720).toFixed(1)}deg)`;
    const heal = clamp((p - 0.3) / 0.5);
    crack.style.opacity = (1 - heal).toFixed(3);
    patch.style.opacity = heal.toFixed(3);
    patch.style.transform = `scale(${(0.6 + 0.4 * heal).toFixed(3)})`;
    check.style.opacity = clamp((p - 0.85) / 0.15).toFixed(3);
  }
  if (hero && frame && !reduce) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = hero.getBoundingClientRect();
      const denom = Math.max(r.height - innerHeight, innerHeight * 0.6);
      scene(clamp(-r.top / denom));
    };
    addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    addEventListener('resize', update);
    update();
  }

  /* ---------- mobile sticky bar (after hero buttons leave view) ---------- */
  const mbar = $('#mbar'), sentinel = $('#hero-cta');
  if (mbar && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => {
      mbar.classList.toggle('show', !en.isIntersecting && en.boundingClientRect.top < 0);
    }).observe(sentinel);
  } else if (mbar) mbar.classList.add('show');

  /* ---------- service cards: expand/collapse ---------- */
  $$('.card-toggle').forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!open));
    b.closest('.card').classList.toggle('open', !open);
    $('.t', b).textContent = open ? 'See the jobs' : 'Hide the jobs';
  }));

  /* ---------- honey-do list builder ---------- */
  const chipsRoot = $('#chips'), padList = $('#pad-list');
  if (chipsRoot && padList) {
    const selected = new Map();
    const empty = $('#pad-empty'), count = $('#b-count');
    const sms = $('#b-sms'), mail = $('#b-mail');

    $$('#fix .card').forEach((card, ci) => {
      const g = document.createElement('div');
      g.className = 'group';
      const h = document.createElement('h3');
      h.textContent = $('h3', card).textContent;
      const wrap = document.createElement('div');
      wrap.className = 'chips';
      wrap.setAttribute('role', 'group');
      wrap.setAttribute('aria-label', h.textContent);
      $$('li', card).forEach((li, i) => {
        const label = li.textContent.trim();
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip';
        b.setAttribute('aria-pressed', 'false');
        b.dataset.id = `c${ci}-${i}`;
        b.textContent = label;
        b.addEventListener('click', () => toggle(b, label));
        wrap.appendChild(b);
      });
      g.append(h, wrap);
      chipsRoot.appendChild(g);
    });

    function message() {
      const who = $('#b-name').value.trim(), town = $('#b-town').value.trim();
      const intro = `Hi Edward, ${who ? 'this is ' + who : 'I found you online'}${town ? ' in ' + town : ''}. Could I get a free estimate for these jobs?`;
      return intro + '\n\n' + [...selected.values()].map(l => '• ' + l).join('\n') + '\n\nThanks!';
    }

    function refresh() {
      const n = selected.size;
      empty.hidden = n > 0;
      count.textContent = n === 0 ? 'Your list is empty' : `${n} job${n > 1 ? 's' : ''} on your list`;
      [sms, mail].forEach(a => a.setAttribute('aria-disabled', String(n === 0)));
      const body = encodeURIComponent(message());
      sms.href = `sms:${CONFIG.phone}?&body=${body}`;
      mail.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Estimate request: honey-do list')}&body=${body}`;
      const f = $('#f-list');
      if (f) f.value = [...selected.values()].join('; ');
    }

    function toggle(chip, label) {
      const id = chip.dataset.id;
      if (selected.has(id)) { removeItem(id); return; }
      selected.set(id, label);
      chip.setAttribute('aria-pressed', 'true');
      const li = document.createElement('li');
      li.dataset.id = id;
      li.className = 'new';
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
      rm.addEventListener('click', () => removeItem(id));
      li.append(t, st, rm);
      padList.appendChild(li);
      padList.scrollTop = padList.scrollHeight;
      refresh();
    }

    function removeItem(id) {
      selected.delete(id);
      const chip = $(`.chip[data-id="${id}"]`);
      if (chip) chip.setAttribute('aria-pressed', 'false');
      const li = $(`li[data-id="${id}"]`, padList);
      if (li) li.remove();
      refresh();
    }

    $('#b-clear').addEventListener('click', () => [...selected.keys()].forEach(removeItem));
    ['#b-name', '#b-town'].forEach(s => $(s).addEventListener('input', refresh));
    [sms, mail].forEach(a => a.addEventListener('click', e => {
      if (selected.size === 0) { e.preventDefault(); toast('Tap at least one job first.'); }
    }));
    refresh();
  }

  /* ---------- before / after sliders ---------- */
  const row = $('#ba-row'), tpl = $('#ba-tpl');
  if (row && tpl) {
    const jobs = [
      ['Job 1: [[JOB_TITLE_1]]', '[[DESCRIBE THE JOB]]'],
      ['Job 2: [[JOB_TITLE_2]]', '[[DESCRIBE THE JOB]]'],
      ['Job 3: [[JOB_TITLE_3]]', '[[DESCRIBE THE JOB]]']
    ];
    jobs.forEach(([title, desc]) => {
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

  /* ---------- count-up (once; only for real numbers) ---------- */
  $$('[data-count]').forEach(el => {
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

  /* ---------- NC + SC map ---------- */
  const map = $('#map');
  if (map) {
    const NS = 'http://www.w3.org/2000/svg';
    const proj = ([lon, lat]) => [(lon + 84.6) * 100, (36.9 - lat) * 120];
    const path = pts => 'M' + pts.map(p => proj(p).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
    const NC = [[-84.32,35.0],[-83.1,35.78],[-82.0,36.1],[-81.68,36.59],[-75.87,36.55],[-75.5,35.25],[-76.52,34.6],[-77.9,33.9],[-78.55,33.86],[-79.68,34.8],[-80.8,34.82],[-81.04,35.15],[-82.35,35.2],[-83.1,35.0]];
    const SC = [[-78.55,33.86],[-79.68,34.8],[-80.8,34.82],[-81.04,35.15],[-82.35,35.2],[-83.1,35.0],[-83.35,34.7],[-82.9,34.45],[-82.2,33.8],[-81.9,33.4],[-81.45,33.0],[-80.9,32.1],[-80.7,32.3],[-79.9,32.7],[-79.2,33.2]];
    const el = (n, a = {}) => { const e = document.createElementNS(NS, n); Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
    map.append(el('path', { class: 'state', d: path(NC) }), el('path', { class: 'state', d: path(SC) }));
    [['NORTH CAROLINA', [-79.9, 35.45]], ['SOUTH CAROLINA', [-80.9, 33.7]]].forEach(([t, ll]) => {
      const [x, y] = proj(ll);
      const tx = el('text', { class: 'state-lbl', x, y }); tx.textContent = t; map.appendChild(tx);
    });

    const C = { // lon, lat lookup (public geography, not business facts)
      'charlotte, nc':[-80.84,35.23],'raleigh, nc':[-78.64,35.78],'durham, nc':[-78.9,35.99],'greensboro, nc':[-79.79,36.07],
      'winston-salem, nc':[-80.24,36.1],'asheville, nc':[-82.55,35.6],'wilmington, nc':[-77.94,34.23],'fayetteville, nc':[-78.88,35.05],
      'cary, nc':[-78.78,35.79],'hickory, nc':[-81.34,35.73],'boone, nc':[-81.67,36.22],'jacksonville, nc':[-77.43,34.75],
      'concord, nc':[-80.58,35.41],'gastonia, nc':[-81.19,35.26],'salisbury, nc':[-80.47,35.67],'pinehurst, nc':[-79.47,35.19],
      'hendersonville, nc':[-82.46,35.32],'morehead city, nc':[-76.73,34.72],'southport, nc':[-78.02,33.92],'nags head, nc':[-75.62,35.96],
      'huntersville, nc':[-80.84,35.41],'matthews, nc':[-80.72,35.12],'mooresville, nc':[-80.81,35.58],'wake forest, nc':[-78.51,35.98],
      'charleston, sc':[-79.93,32.78],'columbia, sc':[-81.03,34.0],'greenville, sc':[-82.39,34.85],'spartanburg, sc':[-81.93,34.95],
      'myrtle beach, sc':[-78.89,33.69],'hilton head, sc':[-80.75,32.22],'rock hill, sc':[-81.03,34.92],'florence, sc':[-79.76,34.2],
      'aiken, sc':[-81.72,33.56],'mount pleasant, sc':[-79.86,32.79],'summerville, sc':[-80.18,33.02],'beaufort, sc':[-80.67,32.43],
      'anderson, sc':[-82.65,34.5],'fort mill, sc':[-80.95,35.0],'clemson, sc':[-82.84,34.68],'sumter, sc':[-80.34,33.92],
      'lexington, sc':[-81.24,33.98],'pawleys island, sc':[-79.12,33.43],'bluffton, sc':[-80.86,32.24],'greer, sc':[-82.23,34.94]
    };
    $$('#city-list li').forEach(li => {
      const key = li.textContent.trim().toLowerCase().replace(/\s+/g, ' ');
      const ll = C[key];
      if (!ll) return;
      const [x, y] = proj(ll);
      const home = li.hasAttribute('data-home');
      if (home) map.appendChild(el('circle', { class: 'pulse', cx: x, cy: y, r: 10 }));
      map.appendChild(el('circle', { class: 'pin' + (home ? ' home' : ''), cx: x, cy: y, r: home ? 9 : 6.5 }));
      const lbl = el('text', { class: 'pin-lbl', x: x + 11, y: y + 5 });
      lbl.textContent = li.textContent.trim().split(',')[0];
      map.appendChild(lbl);
    });
  }

  /* ---------- vCard + share ---------- */
  function vcard() {
    const v = [
      'BEGIN:VCARD', 'VERSION:3.0',
      `N:${CONFIG.last};${CONFIG.first};;;`,
      `FN:${CONFIG.first} ${CONFIG.last}`,
      `ORG:${CONFIG.business}`,
      'TITLE:Handyman',
      `TEL;TYPE=CELL,VOICE:${CONFIG.phone}`,
      `EMAIL;TYPE=INTERNET:${CONFIG.email}`,
      `URL:${CONFIG.url}`,
      `ADR;TYPE=WORK:;;;${CONFIG.city};${CONFIG.state};;US`,
      'NOTE:Handyman serving NC & SC. One call. One list. Done right.',
      'END:VCARD'
    ].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([v], { type: 'text/vcard;charset=utf-8' }));
    a.download = 'Edward-Handyman.vcf';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('Contact card saved.');
  }
  async function share() {
    const data = { title: CONFIG.business, text: 'Handyman in NC & SC. One call. One list. Done right.', url: location.href };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(location.href);
      toast('Link copied.');
    } catch (e) { if (e && e.name !== 'AbortError') toast('Copy the link from your address bar.'); }
  }
  $$('[data-action="vcard"]').forEach(b => b.addEventListener('click', vcard));
  $$('[data-action="share"]').forEach(b => b.addEventListener('click', share));

  /* ---------- contact form ---------- */
  const form = $('#estimate');
  if (form) {
    const msg = $('#f-msg'), btn = $('#f-submit');
    const say = (t, cls) => { msg.textContent = t; msg.className = 'form-msg ' + (cls || ''); };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); say('Please fill in name, phone, town and the job.', 'err'); return; }
      if (form._gotcha && form._gotcha.value) { say('Thanks! Edward will be in touch.', 'ok'); form.reset(); return; } // honeypot
      if (form.action.includes('[[')) { say('The form is not connected yet. Please call or text instead.', 'err'); return; }
      btn.disabled = true; say('Sending…');
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        say('Thanks! Edward will be in touch soon.', 'ok');
        form.reset();
      } catch (err) {
        say('Something went wrong. Please call or text instead.', 'err');
      } finally { btn.disabled = false; }
    });
  }

  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
})();
