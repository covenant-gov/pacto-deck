/* Phone prototype: one floor at a time. Desktop (>=981) and tablet (768-980) keep the shipped isometric stack. */
(function () {
  'use strict';
  var DATA = JSON.parse(document.getElementById('four-layers-data').textContent);
  var ICONS = JSON.parse(document.getElementById('layer-icons').textContent);
  var SLABS = DATA.slabs;

  var ISO_W = 640, ISO_D = 280, ISO_T = 30;
  var KX = 0.86, KY = 0.27, MX = 0.5, MY = 0.34;
  var mqPhone = window.matchMedia('(max-width: 767px)');
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function esc(v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function project(u, v, z, dy) { return [u * KX + v * MX, u * KY - v * MY - z + dy]; }
  function pts(list) { return list.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }

  var panel = document.getElementById('layer-panel');
  var intro = document.querySelector('.layers-intro');
  var grid = document.querySelector('.layers-grid');

  function find(id) {
    for (var i = 0; i < SLABS.length; i++) {
      for (var k = 0; k < SLABS[i].cells.length; k++) {
        if (SLABS[i].cells[k].id === id) return { si: i, slab: SLABS[i], cell: SLABS[i].cells[k] };
      }
    }
    return null;
  }

  function panelHtml(id) {
    var f = find(id);
    return '<p class="lp-meta"><span class="lp-layer lp-layer--' + f.slab.id + '">' + esc(f.slab.num + ' / ' + f.slab.label) + '</span></p>' +
      '<h3 class="lp-title">' + esc(f.cell.title) + '</h3>' +
      '<dl class="lp-dl"><div><dt>' + esc(DATA.dtDoes) + '</dt><dd>' + esc(f.cell.does) + '</dd></div>' +
      '<div><dt>' + esc(DATA.dtProtects) + '</dt><dd>' + esc(f.cell.protects) + '</dd></div>' +
      '<div class="lp-limit"><dt>' + esc(DATA.dtHidesNot) + '</dt><dd>' + esc(f.cell.hidesNot) + '</dd></div></dl>';
  }

  function icon(name) {
    return '<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* one floor, large, labelled cells */
  function floorSvg(si, activeId) {
    var slab = SLABS[si];
    var topY = -ISO_D * MY - 8;
    var botY = ISO_W * KY + ISO_T + 8;
    var s = '<svg class="iso-svg floor-svg" viewBox="-10 ' + topY.toFixed(1) + ' 710 ' + (botY - topY).toFixed(1) + '" role="group" aria-label="' + esc(slab.num + ' ' + slab.label) + '">';
    var tl = project(0, ISO_D, 0, 0), tr = project(ISO_W, ISO_D, 0, 0), br = project(ISO_W, 0, 0, 0), bl = project(0, 0, 0, 0);
    s += '<g class="slab slab--' + slab.id + '" style="--i:0">';
    s += '<polygon class="slab-left" points="' + pts([tl, bl, project(0, 0, -ISO_T, 0), project(0, ISO_D, -ISO_T, 0)]) + '"/>';
    s += '<polygon class="slab-front" points="' + pts([bl, br, project(ISO_W, 0, -ISO_T, 0), project(0, 0, -ISO_T, 0)]) + '"/>';
    s += '<polygon class="slab-top" points="' + pts([tl, tr, br, bl]) + '"/>';
    var n = slab.cells.length;
    for (var k = 1; k < n; k++) {
      var u = ISO_W * k / n, a = project(u, 0, 0, 0), b = project(u, ISO_D, 0, 0);
      s += '<line class="slab-div" x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '"/>';
    }
    slab.cells.forEach(function (cell, k) {
      var u0 = ISO_W * k / n + 2, u1 = ISO_W * (k + 1) / n - 2;
      var q = [project(u0, ISO_D - 2, 0, 0), project(u1, ISO_D - 2, 0, 0), project(u1, 4, 0, 0), project(u0, 4, 0, 0)];
      var ctr = project((u0 + u1) / 2, ISO_D / 2, 0, 0);
      var on = cell.id === activeId;
      s += '<g class="cell' + (on ? ' is-active' : '') + '" data-cell="' + cell.id + '" role="button" tabindex="0" aria-pressed="' + on + '" aria-label="' + esc(slab.label + ': ' + cell.title) + '">';
      s += '<polygon class="cell-hit" points="' + pts(q) + '"/>';
      s += '<g class="cell-ic" transform="translate(' + (ctr[0] - 14).toFixed(1) + ' ' + (ctr[1] - 40).toFixed(1) + ') scale(1.4)">' + icon(cell.icon) + '</g>';
      s += '<text class="cell-lbl" text-anchor="middle" x="' + ctr[0].toFixed(1) + '" y="' + (ctr[1] + 16).toFixed(1) + '">' + esc(cell.label) + '</text>';
      s += '</g>';
    });
    var ang = Math.atan2(KY, KX) * 180 / Math.PI;
    var lp = project(18, 0, -ISO_T + 10, 0);
    s += '<text class="slab-label" transform="translate(' + lp[0].toFixed(1) + ' ' + lp[1].toFixed(1) + ') rotate(' + ang.toFixed(2) + ')">' + esc(slab.bevel) + '</text>';
    s += '</g></svg>';
    return s;
  }

  /* elevator mini-map: four thin isometric slabs */
  var EL_T = 12, EL_GAP = 118;
  function elevator(activeSi) {
    var topY = -ISO_D * MY - 6;
    var botY = 3 * EL_GAP + ISO_W * KY + EL_T + 6;
    var H = botY - topY;
    var s = '<svg class="elev-svg" viewBox="-6 ' + topY.toFixed(1) + ' 702 ' + H.toFixed(1) + '" aria-hidden="true">';
    for (var i = SLABS.length - 1; i >= 0; i--) {
      var dy = i * EL_GAP, slab = SLABS[i];
      var tl = project(0, ISO_D, 0, dy), tr = project(ISO_W, ISO_D, 0, dy), br = project(ISO_W, 0, 0, dy), bl = project(0, 0, 0, dy);
      s += '<g class="slab elev-slab slab--' + slab.id + (i === activeSi ? ' is-current' : '') + '" data-floor="' + i + '" style="--i:' + i + '">';
      s += '<polygon class="slab-left" points="' + pts([tl, bl, project(0, 0, -EL_T, dy), project(0, ISO_D, -EL_T, dy)]) + '"/>';
      s += '<polygon class="slab-front" points="' + pts([bl, br, project(ISO_W, 0, -EL_T, dy), project(0, 0, -EL_T, dy)]) + '"/>';
      s += '<polygon class="slab-top" points="' + pts([tl, tr, br, bl]) + '"/>';
      s += '</g>';
    }
    s += '</svg>';
    var hits = '';
    SLABS.forEach(function (slab, i) {
      // Non-overlapping horizontal bands, split halfway between neighbouring slabs,
      // so a tap always lands on the floor the user sees at that height.
      var y0 = topY + (H * i) / SLABS.length;
      var y1 = topY + (H * (i + 1)) / SLABS.length;
      hits += '<button type="button" class="elev-hit" data-floor="' + i + '" aria-pressed="' + (i === activeSi) + '" aria-label="' + esc('Show layer ' + slab.num + ' ' + slab.label) + '" style="top:' + ((y0 - topY) / H * 100).toFixed(2) + '%;height:' + ((y1 - y0) / H * 100).toFixed(2) + '%"></button>';
    });
    return '<div class="elev">' + s + hits + '</div>';
  }

  var phone = document.createElement('div');
  phone.className = 'floors-phone';
  phone.id = 'floors-phone';
  phone.innerHTML =
    '<div class="floors-nav">' +
      '<button type="button" class="floor-btn" id="floor-prev" aria-label="Previous layer"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5"/></svg></button>' +
      '<div><div id="elev-host"></div><p class="elev-caption" id="elev-caption"></p></div>' +
      '<button type="button" class="floor-btn" id="floor-next" aria-label="Next layer"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7.5 4.5L13 10l-5.5 5.5"/></svg></button>' +
    '</div>' +
    '<div id="phone-panel-slot"></div>' +
    '<div class="floor-stage" id="floor-stage"></div>';
  grid.appendChild(phone);

  var floor = 3;
  var active = 'safe';
  var introDone = false;

  function syncCells() {
    document.querySelectorAll('[data-cell]').forEach(function (el) {
      var on = el.getAttribute('data-cell') === active;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function renderPhone() {
    document.getElementById('elev-host').innerHTML = elevator(floor);
    var slab = SLABS[floor];
    document.getElementById('elev-caption').innerHTML = '<span>' + esc(slab.num) + '</span>' + esc(slab.label);
    document.getElementById('floor-stage').innerHTML = floorSvg(floor, active);
    document.getElementById('floor-prev').disabled = floor === 0;
    document.getElementById('floor-next').disabled = floor === SLABS.length - 1;
    lockPanelHeight();
  }

  function lockPanelHeight() {
    if (!mqPhone.matches) { panel.style.minHeight = ''; return; }
    var slot = document.getElementById('phone-panel-slot');
    if (panel.parentNode !== slot) slot.appendChild(panel);
    var max = 0;
    var saved = panel.innerHTML;
    var width = panel.getBoundingClientRect().width;
    SLABS.forEach(function (s) {
      s.cells.forEach(function (c) {
        panel.innerHTML = panelHtml(c.id);
        max = Math.max(max, panel.getBoundingClientRect().height);
      });
    });
    panel.innerHTML = saved;
    panel.style.minHeight = Math.ceil(max) + 'px';
  }

  function selectCell(id) {
    var f = find(id);
    if (!f) return;
    active = id;
    floor = f.si;
    panel.innerHTML = panelHtml(id);
    syncCells();
    if (mqPhone.matches) renderPhone();
  }

  function goFloor(i) {
    i = Math.max(0, Math.min(SLABS.length - 1, i));
    if (i === floor && mqPhone.matches) {
      // still select first cell if coming from intro skip? keep current if same floor
    }
    floor = i;
    selectCell(SLABS[i].cells[0].id);
  }

  function placePanel() {
    if (mqPhone.matches) {
      var slot = document.getElementById('phone-panel-slot');
      if (panel.parentNode !== slot) slot.appendChild(panel);
      renderPhone();
    } else {
      panel.style.minHeight = '';
      if (mqTablet()) {
        var stage = document.querySelector('.iso-stage');
        if (panel.previousElementSibling !== stage) stage.parentNode.insertBefore(panel, stage.nextSibling);
      } else if (panel.parentNode !== intro) {
        intro.appendChild(panel);
      }
    }
  }
  function mqTablet() { return window.matchMedia('(min-width: 768px) and (max-width: 980px)').matches; }

  document.addEventListener('click', function (ev) {
    var cell = ev.target.closest && ev.target.closest('[data-cell]');
    if (cell) { selectCell(cell.getAttribute('data-cell')); return; }
    var fl = ev.target.closest && ev.target.closest('[data-floor]');
    if (fl) { goFloor(parseInt(fl.getAttribute('data-floor'), 10)); return; }
    if (ev.target.closest && ev.target.closest('#floor-prev')) { goFloor(floor - 1); return; }
    if (ev.target.closest && ev.target.closest('#floor-next')) { goFloor(floor + 1); return; }
  });
  document.addEventListener('keydown', function (ev) {
    var cell = ev.target.closest && ev.target.closest('[data-cell]');
    if (cell && (ev.key === 'Enter' || ev.key === ' ')) {
      ev.preventDefault();
      selectCell(cell.getAttribute('data-cell'));
    }
  });

  /* theme toggle */
  var tt = document.getElementById('theme-toggle');
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    tt.textContent = t === 'dark' ? 'Light' : 'Dark';
    tt.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
  }
  var q = new URLSearchParams(location.search);
  applyTheme(q.get('theme') === 'light' ? 'light' : 'dark');
  tt.addEventListener('click', function () {
    applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
  var nt = document.getElementById('navToggle'), nav = document.getElementById('nav');
  if (nt) nt.addEventListener('click', function () {
    var open = nt.getAttribute('aria-expanded') === 'true';
    nt.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });

  /* one-time intro: staggered drop of floors, ~1.2s, skipped for reduced motion */
  function playIntro(root) {
    if (introDone || mqReduce.matches || !root) return;
    introDone = true;
    root.classList.add('intro-play');
    setTimeout(function () { root.classList.remove('intro-play'); }, 1400);
  }
  var section = document.getElementById('layers');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (mqPhone.matches) {
          // phone intro ends on floor 1, first cell, unless a cell was requested
          if (!q.get('cell')) { floor = 0; active = SLABS[0].cells[0].id; panel.innerHTML = panelHtml(active); renderPhone(); syncCells(); }
          playIntro(phone);
        } else {
          var stack = document.getElementById('iso-stack');
          if (stack) {
            stack.querySelectorAll('.slab').forEach(function (g, idx) {
              // slabs are drawn bottom-up; stagger top floor first
              var layer = g.getAttribute('data-layer');
              var i = SLABS.findIndex(function (s) { return s.id === layer; });
              g.style.setProperty('--i', String(i));
            });
            playIntro(stack);
          }
        }
      });
    }, { threshold: 0.35 });
    io.observe(section);
  }

  placePanel();
  var start = q.get('cell') && find(q.get('cell')) ? q.get('cell') : 'safe';
  selectCell(start);
  mqPhone.addEventListener('change', function () { placePanel(); selectCell(active); });
  window.addEventListener('resize', function () { if (mqPhone.matches) lockPanelHeight(); });

  window.__floors = { selectCell: selectCell, goFloor: goFloor };
})();
