(function () {
  "use strict";

  // ── 1. Theme toggle (respects prefers-color-scheme, persists in localStorage) ──
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  function currentTheme() { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function renderThemeBtn() {
    if (!themeBtn) return;
    var isLight = currentTheme() === "light";
    themeBtn.setAttribute("aria-pressed", isLight ? "true" : "false");
    themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    themeBtn.innerHTML = isLight
      ? '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M15.8 12.6A6.5 6.5 0 0 1 7.4 4.2a6.5 6.5 0 1 0 8.4 8.4z"/></svg><span>Dark</span>'
      : '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="3.6"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4"/></svg><span>Light</span>';
  }
  renderThemeBtn();
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("pacto-theme", next); } catch (e) {}
      renderThemeBtn();
    });
  }

  // ── 2. Mobile nav toggle ──
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ── 3. Section 4: Bylaws Document <-> Permissions Table Diff (interactive + play) ──
  var STEPS_4B = [
    {
      stamp: "PROPOSED",
      tally: "Voting open · Quorum 60% required",
      rows: [
        { cap: "Officer Role · Treasurer", prev: "Alex", next: "Alex (unchanged)", cls: "diff-hold" },
        { cap: "Private Channel · #treasury-ops", prev: "Alex, Devon, Sora", next: "No change yet", cls: "diff-hold" },
        { cap: "Treasury Signer (2 of 3)", prev: "Alex", next: "Alex (unchanged)", cls: "diff-hold" },
        { cap: "Officer Privileges", prev: "Alex", next: "Waiting on vote", cls: "diff-hold" }
      ],
      foot: "State: Pre-vote · Current permissions stay enforced until quorum passes."
    },
    {
      stamp: "PASSED · 14–2",
      tally: "Quorum 82% · Recorded on public ledger",
      rows: [
        { cap: "Officer Role · Treasurer", prev: "Alex", next: "Queued → Marta", cls: "diff-hold" },
        { cap: "Private Channel · #treasury-ops", prev: "Alex", next: "Queued → Marta", cls: "diff-hold" },
        { cap: "Treasury Signer (2 of 3)", prev: "Alex", next: "Queued → Marta", cls: "diff-hold" },
        { cap: "Officer Privileges", prev: "Alex", next: "Queued → Marta", cls: "diff-hold" }
      ],
      foot: "State: Vote passed · Governance rules trigger the role swap directly."
    },
    {
      stamp: "ENFORCED",
      tally: "14 For · 2 Against · 0 manual admin steps",
      rows: [
        { cap: "Officer Role · Treasurer", prev: "Alex", next: "+ Marta", cls: "diff-new", struck: true },
        { cap: "Private Channel · #treasury-ops", prev: "Alex", next: "+ Marta", cls: "diff-new", struck: true },
        { cap: "Treasury Signer (2 of 3)", prev: "Alex", next: "+ Marta", cls: "diff-new", struck: true },
        { cap: "Officer Privileges", prev: "Alex", next: "+ Marta", cls: "diff-new", struck: true }
      ],
      foot: "State: Live · Alex is removed from #treasury-ops and signing; Marta gains both automatically."
    }
  ];

  var step4B = 2;
  var playTimer = null;
  var playBtn = document.getElementById("s4b-play");

  function render4B(idx) {
    var s = STEPS_4B[idx];
    if (!s) return;
    step4B = idx;
    document.querySelectorAll("[data-step4b]").forEach(function (el) {
      var on = Number(el.getAttribute("data-step4b")) === idx;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var st = document.getElementById("s4b-stamp");
    var tl = document.getElementById("s4b-tally");
    var tb = document.getElementById("s4b-tbody");
    var ft = document.getElementById("s4b-foot");
    if (!st || !tl || !tb || !ft) return;
    st.textContent = s.stamp;
    tl.textContent = s.tally;
    tb.innerHTML = s.rows.map(function (r) {
      var prevCls = r.struck ? "diff-old" : "diff-hold";
      return '<tr><td class="diff-cap">' + r.cap + '</td><td class="' + prevCls + '">' + r.prev + '</td><td class="' + r.cls + '">' + r.next + '</td></tr>';
    }).join("");
    ft.textContent = s.foot;
  }

  function stopPlay() {
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
    if (playBtn) { playBtn.textContent = "Play walkthrough"; playBtn.setAttribute("aria-pressed", "false"); }
  }

  document.querySelectorAll("[data-step4b]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      stopPlay();
      render4B(Number(btn.getAttribute("data-step4b")));
    });
  });

  if (playBtn) {
    playBtn.addEventListener("click", function () {
      if (playTimer) { stopPlay(); return; }
      playBtn.textContent = "Pause";
      playBtn.setAttribute("aria-pressed", "true");
      step4B = 0;
      render4B(0);
      var delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 2600 : 1800;
      playTimer = setInterval(function () {
        step4B = (step4B + 1) % STEPS_4B.length;
        render4B(step4B);
      }, delay);
    });
  }
  render4B(2);

  // ── 4. Section 5: Four-Layer Isometric Stack ──
  var LAYERS = [
    { id: "app", num: "01", label: "APP", sub: "DESKTOP CLIENT", cells: [
      { id: "squads", label: "SQUADS & CHAT", icon: "chat", title: "Squads and chat",
        does: "Encrypted group channels and direct messages for a chapter, crew, or working group.",
        protects: "No phone number or email is needed to join, and the group does not depend on one company's server.",
        hidesNot: "Text and encrypted file attachments for now; there is no voice or video. Commons broadcasts and public channels are public." },
      { id: "governance", label: "GOVERNANCE", icon: "vote", title: "Counted decisions",
        does: "Proposals, votes, and recalls are recorded as decisions, separate from the chat.",
        protects: "No admin can quietly rewrite a result or keep control of the group.",
        hidesNot: "Votes are recorded on Ethereum, a public ledger." },
      { id: "treasury", label: "TREASURY", icon: "vault", title: "Treasury",
        does: "Members use this view in the app to check the group's funds, propose spending, and approve payments.",
        protects: "Every member can follow how funds are used, and no treasurer can move them alone.",
        hidesNot: "Balances and transfers are public on the ledger." },
      { id: "roles", label: "ROLES", icon: "shield", title: "Replaceable roles",
        does: "Officer and committee roles are recorded on the distributed ledger and checked before sensitive actions.",
        protects: "The group can remove a role through the same process that granted it.",
        hidesNot: "Role assignments are public on the ledger." }
    ]},
    { id: "device", num: "02", label: "YOUR DEVICE", sub: "LOCAL ENCRYPTION", cells: [
      { id: "local-enc", label: "LOCAL STORAGE", icon: "lock", title: "Encrypted local storage",
        does: "Your PIN unlocks a key that encrypts saved messages, your recovery phrase, and signing keys on your machine.",
        protects: "If a locked laptop is copied or seized, the stored data cannot be read without the PIN.",
        hidesNot: "While the app is unlocked, keys and history can be read on the device." },
      { id: "mls-keys", label: "GROUP KEYS", icon: "key", title: "Group encryption keys",
        does: "Keys for encrypted squad messages (MLS) are created and kept on your device.",
        protects: "Messages are encrypted before they leave your machine, and keys change as members join or leave.",
        hidesNot: "Anyone who is a member of the squad can read its messages." },
      { id: "seed-local", label: "YOUR KEYS", icon: "cpu", title: "Keys stay with you",
        does: "Your Nostr identity and your Ethereum accounts, used for the public ledger, come from one recovery phrase stored on your machine.",
        protects: "No company or server admin holds your keys or can be pressured to hand them over.",
        hidesNot: "If you lose the phrase and your device, no one can restore the account." }
    ]},
    { id: "nostr", num: "03", label: "NOSTR", sub: "RELAYS", cells: [
      { id: "relays", label: "MANY RELAYS", icon: "nodes", title: "Many independent relays",
        does: "Messages pass through Nostr relays: public, community-run, or your own.",
        protects: "No single server owns your accounts. If one relay goes down or is pressured, the squad switches to another.",
        hidesNot: "Relays see your IP address and when you connect, unless you use Tor." },
      { id: "transit", label: "ENCRYPTED MESSAGES", icon: "mail", title: "Encrypted messages",
        does: "Squad messages are encrypted with MLS and signed with a fresh one-time key. Direct messages use NIP-17 gift wrap.",
        protects: "Relays cannot read message contents. In squads they cannot tell which member sent a message; in direct messages the sender is hidden.",
        hidesNot: "Relays see the squad's group ID and timing. For direct messages they see the recipient and timing." },
      { id: "tor", label: "TOR (OPTIONAL)", icon: "onion", title: "Optional Tor routing",
        does: "On desktop, an optional setting routes connections through Tor. It is off by default.",
        protects: "It hides your IP address from relays and other services you connect to.",
        hidesNot: "Tor hides your IP, not the fact or timing of a connection." },
      { id: "commons", label: "PUBLIC COMMONS", icon: "broadcast", title: "Public Commons",
        does: "Open broadcasts and public channels for announcements.",
        protects: "Public posts are copied across relays, so no single platform can take them down.",
        hidesNot: "Commons broadcasts and public channels are public and unencrypted." }
    ]},
    { id: "chain", num: "04", label: "DISTRIBUTED LEDGER", sub: "PUBLIC LEDGER", cells: [
      { id: "chain-gov", label: "VOTES & ROLES", icon: "scale", title: "Public votes and roles",
        does: "Proposals, vote tallies, and roles are recorded in smart contracts on Ethereum, a public ledger.",
        protects: "Any member can recount a vote, including those who lost it.",
        hidesNot: "Votes and roles are public on the ledger." },
      { id: "safe", label: "FINANCE", icon: "bank", title: "Finance",
        does: "The group's funds sit in a multi-signature account that moves only with the approvals members agreed to.",
        protects: "No bank or platform holds the keys or can freeze the account alone.",
        hidesNot: "Balances and transactions are publicly visible on the ledger." },
      { id: "identity", label: "LINKED IDENTITY", icon: "link", title: "Linked identity",
        does: "Each member links their Nostr identity to an account for the squad on Ethereum, a public ledger, using a signed EIP-712 message.",
        protects: "Roles and voting rights follow an account the member controls.",
        hidesNot: "Linked accounts that hold roles are visible on the ledger." },
      { id: "sponsored", label: "SPONSORED FEES", icon: "zap", title: "Sponsored fees",
        does: "Using EIP-7702 and ERC-4337, the squad can pay the network fee for members' votes and other actions.",
        protects: "Members can take part without first paying network fees themselves.",
        hidesNot: "Sponsored actions are still public transactions on Ethereum, a public ledger." }
    ]}
  ];

  var ICONS = {
    chat: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6A1.5 1.5 0 0 1 14.5 13H9l-3.5 3v-3H5.5A1.5 1.5 0 0 1 4 11.5z"/>',
    vote: '<rect x="3.5" y="3.5" width="13" height="13" rx="1"/><path d="M6.5 10.2l2.4 2.4 4.8-5"/>',
    vault: '<rect x="3.5" y="4.5" width="13" height="11" rx="1"/><circle cx="10" cy="10" r="2.4"/>',
    shield: '<path d="M10 3l6 2.5v4.8c0 3.4-2.5 5.8-6 6.7-3.5-.9-6-3.3-6-6.7V5.5z"/>',
    lock: '<rect x="4.5" y="9" width="11" height="7.5" rx="1"/><path d="M7 9V6.8a3 3 0 0 1 6 0V9"/>',
    key: '<circle cx="7" cy="10" r="3"/><path d="M10 10h6.5M14 10v2.5M16.5 10v2"/>',
    cpu: '<rect x="6" y="6" width="8" height="8" rx="1"/><path d="M8 3.5V6M12 3.5V6M8 14v2.5M12 14v2.5M3.5 8H6M3.5 12H6M14 8h2.5M14 12h2.5"/>',
    nodes: '<circle cx="5" cy="10" r="2"/><circle cx="15" cy="5.5" r="2"/><circle cx="15" cy="14.5" r="2"/><path d="M6.8 9.1l6.4-2.8M6.8 10.9l6.4 2.8"/>',
    mail: '<rect x="3.5" y="5" width="13" height="10" rx="1"/><path d="M4 6l6 4.8L16 6"/>',
    onion: '<circle cx="10" cy="10" r="6.5"/><circle cx="10" cy="10" r="3.8"/><circle cx="10" cy="10" r="1.4"/>',
    broadcast: '<circle cx="10" cy="10" r="1.6"/><path d="M6.8 6.8a4.5 4.5 0 0 0 0 6.4M13.2 6.8a4.5 4.5 0 0 1 0 6.4M4.4 4.4a8 8 0 0 0 0 11.2M15.6 4.4a8 8 0 0 1 0 11.2"/>',
    scale: '<path d="M10 4v12M5 16h10M4.5 7h11M6.5 7L4.5 11h4zM13.5 7l-2 4h4z"/>',
    bank: '<path d="M3.5 8h13L10 4zM5 8v6M8.3 8v6M11.7 8v6M15 8v6M3.5 15.5h13"/>',
    link: '<path d="M8.5 11.5l3-3M7 13.5l-1.5 1.5a2.5 2.5 0 0 1-3.5-3.5L3.5 10M13 6.5l1.5-1.5a2.5 2.5 0 0 1 3.5 3.5L16.5 10"/>',
    zap: '<path d="M11 3L5.5 11h4.2L9 17l5.5-8h-4.2z"/>'
  };

  var stackEl = document.getElementById("iso-stack");
  var flatEl = document.getElementById("flat-stack");
  var panelEl = document.getElementById("layer-panel");
  if (!stackEl || !panelEl) return;

  var cellMap = {};
  LAYERS.forEach(function (l) { l.cells.forEach(function (c) { cellMap[c.id] = { layer: l, cell: c }; }); });

  var W = 640, D = 280, T = 30, STEP = 176;
  var KX = 0.86, KY = 0.27, MX = 0.50, MY = 0.34;
  function P(u, v, z, dy) { return [u * KX + v * MX, u * KY - v * MY - z + dy]; }
  function pts(arr) { return arr.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  var svg = '<svg class="iso-svg" viewBox="-14 -128 800 905" role="group" aria-label="Four layers of Pacto">';
  var corners = [[0, 0], [W, 0], [W, D], [0, D]];
  corners.forEach(function (c) {
    var top = P(c[0], c[1], 0, -84);
    var bot = P(c[0], c[1], -T, 3 * STEP + 64);
    svg += '<line class="iso-guide" x1="' + top[0].toFixed(1) + '" y1="' + top[1].toFixed(1) + '" x2="' + bot[0].toFixed(1) + '" y2="' + bot[1].toFixed(1) + '"/>';
  });

  for (var i = LAYERS.length - 1; i >= 0; i--) {
    var L = LAYERS[i], dy = i * STEP;
    var tl = P(0, D, 0, dy), tr = P(W, D, 0, dy), br = P(W, 0, 0, dy), bl = P(0, 0, 0, dy);
    var blb = P(0, 0, -T, dy), brb = P(W, 0, -T, dy);
    svg += '<g class="slab slab--' + L.id + '" data-layer="' + L.id + '">';
    svg += '<polygon class="slab-left" points="' + pts([tl, bl, blb, P(0, D, -T, dy)]) + '"/>';
    svg += '<polygon class="slab-front" points="' + pts([bl, br, brb, blb]) + '"/>';
    svg += '<polygon class="slab-top" points="' + pts([tl, tr, br, bl]) + '"/>';
    var n = L.cells.length;
    for (var k = 1; k < n; k++) {
      var u = W * k / n;
      var a = P(u, 0, 0, dy), b = P(u, D, 0, dy);
      svg += '<line class="slab-div" x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '"/>';
    }
    L.cells.forEach(function (c, k) {
      var u0 = W * k / n + 2, u1 = W * (k + 1) / n - 2;
      var q = [P(u0, D - 2, 0, dy), P(u1, D - 2, 0, dy), P(u1, 4, 0, dy), P(u0, 4, 0, dy)];
      var cu = (u0 + u1) / 2, cv = D / 2;
      var ctr = P(cu, cv, 0, dy);
      svg += '<g class="cell" data-cell="' + c.id + '" role="button" tabindex="0" aria-pressed="false" aria-label="' + esc(L.label + ": " + c.title) + '">';
      svg += '<polygon class="cell-hit" points="' + pts(q) + '"/>';
      svg += '<g class="cell-ic" transform="translate(' + (ctr[0] - 14).toFixed(1) + ' ' + (ctr[1] - 40).toFixed(1) + ') scale(1.4)"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + ICONS[c.icon] + '</svg></g>';
      svg += '<text class="cell-lbl" text-anchor="middle" x="' + ctr[0].toFixed(1) + '" y="' + (ctr[1] + 16).toFixed(1) + '">' + esc(c.label) + '</text>';
      svg += '</g>';
    });
    var ang = Math.atan2(KY, KX) * 180 / Math.PI;
    var lp = P(18, 0, -T + 10, dy);
    svg += '<text class="slab-label" transform="translate(' + lp[0].toFixed(1) + ' ' + lp[1].toFixed(1) + ') rotate(' + ang.toFixed(2) + ')">' + L.num + '  ' + esc(L.label) + '</text>';
    svg += '</g>';
  }
  svg += '</svg>';
  stackEl.innerHTML = svg;

  if (flatEl) {
    var fh = "";
    LAYERS.forEach(function (L) {
      fh += '<div class="flat-layer flat-layer--' + L.id + '"><p class="flat-label"><span>' + L.num + '</span> ' + esc(L.label) + '</p><div class="flat-cells flat-cells--' + L.cells.length + '">';
      L.cells.forEach(function (c) {
        fh += '<button type="button" class="flat-cell" data-cell="' + c.id + '" aria-pressed="false"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[c.icon] + '</svg><span>' + esc(c.label) + '</span></button>';
      });
      fh += '</div></div>';
    });
    flatEl.innerHTML = fh;
  }

  function selectCell(id) {
    var e = cellMap[id];
    if (!e) return;
    document.querySelectorAll("[data-cell]").forEach(function (el) {
      var on = el.getAttribute("data-cell") === id;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var c = e.cell;
    panelEl.innerHTML =
      '<p class="lp-meta"><span class="lp-layer lp-layer--' + e.layer.id + '">' + e.layer.num + ' / ' + esc(e.layer.label) + '</span></p>' +
      '<h3 class="lp-title">' + esc(c.title) + '</h3>' +
      '<dl class="lp-dl">' +
      '<div><dt>What it does</dt><dd>' + esc(c.does) + '</dd></div>' +
      '<div><dt>Why it protects you</dt><dd>' + esc(c.protects) + '</dd></div>' +
      '<div class="lp-limit"><dt>What it does not hide</dt><dd>' + esc(c.hidesNot) + '</dd></div>' +
      '</dl>';
  }

  function onActivate(ev) {
    var t = ev.target.closest("[data-cell]");
    if (!t) return;
    if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return;
    if (ev.type === "keydown") ev.preventDefault();
    selectCell(t.getAttribute("data-cell"));
  }
  stackEl.addEventListener("click", onActivate);
  stackEl.addEventListener("keydown", onActivate);
  if (flatEl) flatEl.addEventListener("click", onActivate);
  selectCell("safe");
})();
