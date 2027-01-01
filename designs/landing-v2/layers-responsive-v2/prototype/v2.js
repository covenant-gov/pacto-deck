/* Round-2 prototype: phone labelled elevator + heading, tablet pull-out view.
   Plain JS, no scroll effects, no swipe. Prototype-only query params: ?theme=light */
(function () {
  const ISO_W = 640, ISO_D = 280, ISO_T = 30;
  const KX = 0.86, KY = 0.27, MX = 0.5, MY = 0.34;
  const ANG = (Math.atan2(KY, KX) * 180) / Math.PI;
  // Labelled mini stacks (phone elevator + tablet stack share one drawing).
  const MINI_T = 40;      // slab thickness (shipped elevator: 12)
  const MINI_GAP = 112;   // vertical step between slabs (shipped: 118)
  const MINI_FONT = 34;   // label size in SVG units
  const PHONE = '(width < 768px)';
  const TABLET = '(768px <= width < 981px)';

  const payload = JSON.parse(document.getElementById('four-layers-data').textContent);
  const icons = JSON.parse(document.getElementById('layer-icons').textContent);
  const slabs = payload.slabs;
  const es = document.documentElement.lang === 'es';
  const copy = es
    ? { word: 'Capa', hint: 'Toca una parte para leer sobre ella', names: ['App', 'Tu dispositivo', 'Nostr', 'Registro distribuido'] }
    : { word: 'Layer', hint: 'Tap a part to read about it', names: ['App', 'Your device', 'Nostr', 'Distributed ledger'] };

  const params = new URLSearchParams(location.search);
  if (params.get('theme') === 'light') document.documentElement.setAttribute('data-theme', 'light');

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const proj = (u, v, z, dy) => [u * KX + v * MX, u * KY - v * MY - z + dy];
  const pts = (l) => l.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

  function faces(dy, t) {
    const tl = proj(0, ISO_D, 0, dy), tr = proj(ISO_W, ISO_D, 0, dy);
    const br = proj(ISO_W, 0, 0, dy), bl = proj(0, 0, 0, dy);
    return '<polygon class="slab-left" points="' + pts([tl, bl, proj(0, 0, -t, dy), proj(0, ISO_D, -t, dy)]) + '"/>' +
      '<polygon class="slab-front" points="' + pts([bl, br, proj(ISO_W, 0, -t, dy), proj(0, 0, -t, dy)]) + '"/>' +
      '<polygon class="slab-top" points="' + pts([tl, tr, br, bl]) + '"/>';
  }

  // Mini stack with each floor's bevel label ("01 APP" …) on the front edge.
  const MINI_TOP = -ISO_D * MY - 6;
  const MINI_BOTTOM = 3 * MINI_GAP + ISO_W * KY + MINI_T + 6;
  const MINI_VB = '-6 ' + MINI_TOP.toFixed(1) + ' 702 ' + (MINI_BOTTOM - MINI_TOP).toFixed(1);
  function miniStack(active, cls) {
    let s = '<svg class="elev-svg mini-svg ' + cls + '" viewBox="' + MINI_VB + '" aria-hidden="true">';
    for (let i = slabs.length - 1; i >= 0; i--) {
      const dy = i * MINI_GAP;
      s += '<g class="slab elev-slab slab--' + slabs[i].id + (i === active ? ' is-current' : '') + '" data-mini-floor="' + i + '" style="--i:' + i + '">';
      s += faces(dy, MINI_T);
      // baseline centred on the front face: face spans z 0..-T, cap height ~0.7em
      const z = -(MINI_T / 2) - MINI_FONT * 0.35;
      const lp = proj(22, 0, z, dy);
      s += '<text class="slab-label mini-label" transform="translate(' + lp[0].toFixed(1) + ' ' + lp[1].toFixed(1) + ') rotate(' + ANG.toFixed(2) + ')">' + esc(slabs[i].bevel) + '</text>';
      s += '</g>';
    }
    return s + '</svg>';
  }

  // One floor, drawn large with its clickable cells (same geometry as the shipped phone floor).
  function floorSvg(fi, activeId, cls) {
    const slab = slabs[fi];
    let s = '<svg class="iso-svg floor-svg ' + cls + '" viewBox="-10 -103.2 710 314" role="group" aria-label="' + esc(payload.floorPosition.replace('{n}', fi + 1) + ', ' + slab.bevel) + '">';
    s += '<g class="slab slab--' + slab.id + '" data-layer="' + slab.id + '">' + faces(0, ISO_T);
    const n = slab.cells.length;
    for (let k = 1; k < n; k++) {
      const u = (ISO_W * k) / n, a = proj(u, 0, 0, 0), b = proj(u, ISO_D, 0, 0);
      s += '<line class="slab-div" x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '"/>';
    }
    slab.cells.forEach((cell, k) => {
      const u0 = (ISO_W * k) / n + 4, u1 = (ISO_W * (k + 1)) / n - 4;
      const q = [proj(u0, ISO_D - 4, 0, 0), proj(u1, ISO_D - 4, 0, 0), proj(u1, 4, 0, 0), proj(u0, 4, 0, 0)];
      const c = proj((u0 + u1) / 2, ISO_D / 2, 0, 0);
      const on = cell.id === activeId;
      s += '<g class="cell' + (on ? ' is-active' : '') + '" data-cell="' + cell.id + '" role="button" tabindex="0" aria-pressed="' + on + '" aria-label="' + esc(slab.label + ': ' + cell.title) + '">';
      s += '<polygon class="cell-hit" points="' + pts(q) + '"/>';
      s += '<g class="cell-ic" transform="translate(' + (c[0] - 14).toFixed(1) + ' ' + (c[1] - 40).toFixed(1) + ') scale(1.4)"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + (icons[cell.icon] || '') + '</svg></g>';
      s += '<text class="cell-lbl" text-anchor="middle" x="' + c[0].toFixed(1) + '" y="' + (c[1] + 16).toFixed(1) + '">' + esc(cell.label) + '</text></g>';
    });
    const lp = proj(18, 0, -ISO_T + 10, 0);
    s += '<text class="slab-label" transform="translate(' + lp[0].toFixed(1) + ' ' + lp[1].toFixed(1) + ') rotate(' + ANG.toFixed(2) + ')">' + esc(slab.bevel) + '</text></g></svg>';
    return s;
  }

  function heading(cls) {
    return '<div class="floor-head ' + cls + '"><p class="floor-head-title"></p><p class="floor-head-hint">' + esc(copy.hint) + '</p></div>';
  }
  function setHeading(root, fi) {
    root.querySelector('.floor-head-title').textContent = copy.word + ' ' + slabs[fi].num + ' · ' + copy.names[fi];
  }

  function find(id) {
    for (let i = 0; i < slabs.length; i++) for (const c of slabs[i].cells) if (c.id === id) return { fi: i, slab: slabs[i], cell: c };
    return null;
  }
  function panelHtml(f) {
    const row = (dt, dd, lim) => '<div' + (lim ? ' class="lp-limit"' : '') + '><dt>' + esc(dt) + '</dt><dd>' + esc(dd) + '</dd></div>';
    return '<p class="lp-meta"><span class="lp-layer lp-layer--' + f.slab.id + '">' + esc(f.slab.num + ' / ' + f.slab.label) + '</span></p>' +
      '<h3 class="lp-title">' + esc(f.cell.title) + '</h3><dl class="lp-dl">' +
      row(payload.dtDoes, f.cell.does) + row(payload.dtProtects, f.cell.protects) + row(payload.dtHidesNot, f.cell.hidesNot, true) + '</dl>';
  }

  const isPhone = () => matchMedia(PHONE).matches;
  const isTablet = () => matchMedia(TABLET).matches;

  /* ---------------- Phone ---------------- */
  const phone = document.getElementById('floors-phone');
  const elevHost = document.getElementById('elev-host');
  const stage = document.getElementById('floor-stage');
  const phonePanel = document.getElementById('layer-panel-phone');
  let phoneFloor = 0, phoneCell = slabs[0].cells[0].id;

  elevHost.querySelector('svg').outerHTML = miniStack(0, 'phone-mini');
  document.getElementById('elev-caption')?.remove();
  stage.querySelectorAll('.phone-floor').forEach((w, i) => { w.innerHTML = floorSvg(i, i === 0 ? phoneCell : '', ''); });
  stage.insertAdjacentHTML('beforebegin', heading('phone-head'));
  const phoneHead = phone.querySelector('.phone-head');

  function lockPanel(panel) {
    panel.style.minHeight = '';
    const clone = panel.cloneNode(false);
    clone.style.cssText = 'position:absolute;visibility:hidden;display:block;width:' + panel.getBoundingClientRect().width + 'px;min-height:0';
    panel.parentElement.append(clone);
    let max = 0;
    for (const s of slabs) for (const c of s.cells) { clone.innerHTML = panelHtml({ slab: s, cell: c }); max = Math.max(max, clone.getBoundingClientRect().height); }
    clone.remove();
    panel.style.minHeight = Math.ceil(max) + 'px';
  }

  function renderPhone() {
    const f = find(phoneCell);
    phoneFloor = f.fi;
    phonePanel.innerHTML = panelHtml(f);
    phone.querySelectorAll('.phone-mini .elev-slab').forEach((g) => g.classList.toggle('is-current', +g.dataset.miniFloor === phoneFloor));
    elevHost.querySelectorAll('.elev-hit').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.floor === phoneFloor)));
    stage.querySelectorAll('.phone-floor').forEach((w, i) => { w.hidden = i !== phoneFloor; });
    stage.querySelectorAll('[data-cell]').forEach((el) => {
      const on = el.dataset.cell === phoneCell && +el.closest('.phone-floor').dataset.phoneFloor === phoneFloor;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', String(on));
    });
    setHeading(phoneHead, phoneFloor);
    document.getElementById('floor-prev').disabled = phoneFloor === 0;
    document.getElementById('floor-next').disabled = phoneFloor === slabs.length - 1;
  }
  function phoneGo(i) {
    i = Math.max(0, Math.min(slabs.length - 1, i));
    if (i === phoneFloor) return;
    phoneCell = slabs[i].cells[0].id;
    renderPhone();
  }
  elevHost.querySelectorAll('.elev-hit').forEach((b) => b.addEventListener('click', () => phoneGo(+b.dataset.floor)));
  document.getElementById('floor-prev').addEventListener('click', () => phoneGo(phoneFloor - 1));
  document.getElementById('floor-next').addEventListener('click', () => phoneGo(phoneFloor + 1));

  /* ---------------- Tablet pull-out ---------------- */
  const grid = document.querySelector('#layers .layers-grid');
  const tablet = document.createElement('div');
  tablet.className = 'tablet-pull is-open';
  tablet.id = 'tablet-pull';
  tablet.innerHTML =
    '<div class="tp-row">' +
      '<div class="tp-stack" id="tp-stack">' + miniStack(0, 'tablet-mini') +
        slabs.map((s, i) => '<button type="button" class="tp-hit" data-floor="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="' + esc(payload.floorPosition.replace('{n}', i + 1) + ', ' + s.bevel) + '" style="top:' + (i * 25) + '%;height:25%"></button>').join('') +
      '</div>' +
      '<div class="tp-floor" id="tp-floor">' + heading('tablet-head') + '<div class="tp-floor-svg" id="tp-floor-svg"></div></div>' +
    '</div>' +
    '<div class="layer-panel tp-panel" id="layer-panel-tablet-v2" aria-live="polite"></div>';
  grid.append(tablet);
  const tpStack = tablet.querySelector('#tp-stack');
  const tpFloor = tablet.querySelector('#tp-floor');
  const tpSvg = tablet.querySelector('#tp-floor-svg');
  const tpPanel = tablet.querySelector('#layer-panel-tablet-v2');
  const tpHead = tablet.querySelector('.tablet-head');
  // Initial state: floor 1 already pulled out, its first cell selected.
  let tabletFloor = 0, tabletCell = slabs[0].cells[0].id;

  function renderTablet(animate) {
    const f = find(tabletCell);
    tabletFloor = f.fi;
    tpSvg.innerHTML = floorSvg(tabletFloor, tabletCell, '');
    tpPanel.innerHTML = panelHtml(f);
    setHeading(tpHead, tabletFloor);
    tpStack.querySelectorAll('.elev-slab').forEach((g) => g.classList.toggle('is-current', +g.dataset.miniFloor === tabletFloor));
    tpStack.querySelectorAll('.tp-hit').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.floor === tabletFloor)));
    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tpFloor.classList.remove('pull');
      void tpFloor.offsetWidth;
      tpFloor.classList.add('pull');
    }
  }
  function tabletGo(i) {
    if (i === tabletFloor) return; // tapping the active floor does nothing
    tabletCell = slabs[i].cells[0].id;
    renderTablet(true);
  }
  tpStack.querySelectorAll('.tp-hit').forEach((b) => b.addEventListener('click', () => tabletGo(+b.dataset.floor)));

  /* ---------------- Desktop stack + shared cell handling ---------------- */
  const deskStack = document.getElementById('iso-stack');
  const deskPanel = document.getElementById('layer-panel');
  let deskCell = 'safe';
  function renderDesk() {
    const f = find(deskCell);
    deskPanel.innerHTML = panelHtml(f);
    deskStack.querySelectorAll('[data-cell]').forEach((el) => {
      const on = el.dataset.cell === deskCell;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', String(on));
    });
  }
  function onCell(ev) {
    const t = ev.target.closest('[data-cell]');
    if (!t) return;
    if (ev.type === 'keydown') {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      ev.preventDefault();
    }
    const id = t.dataset.cell;
    if (t.closest('#tablet-pull')) { tabletCell = id; renderTablet(false); }
    else if (t.closest('#floor-stage')) { phoneCell = id; renderPhone(); }
    else { deskCell = id; renderDesk(); }
  }
  document.getElementById('layers').addEventListener('click', onCell);
  document.getElementById('layers').addEventListener('keydown', onCell);

  const toggle = document.getElementById('theme-toggle');
  toggle?.addEventListener('click', () => {
    const light = document.documentElement.getAttribute('data-theme') !== 'light';
    document.documentElement.setAttribute('data-theme', light ? 'light' : 'dark');
  });

  function lockAll() {
    if (isPhone()) lockPanel(phonePanel);
    if (isTablet()) lockPanel(tpPanel);
  }
  renderPhone();
  renderTablet(false);
  renderDesk();
  lockAll();
  document.fonts?.ready.then(lockAll);
  let lastW = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; lockAll(); } });

  // Phone intro: same one-time staggered drop as shipped, once per page load.
  if (isPhone() && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const section = document.getElementById('layers');
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting || e.intersectionRatio < 0.35) continue;
        io.disconnect();
        phone.classList.add('intro-play');
        setTimeout(() => phone.classList.remove('intro-play'), 1030);
      }
    }, { threshold: 0.35 });
    io.observe(section);
  }
})();
