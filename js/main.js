/* ============================================================
   MIND THE MACHINE — interactions
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav ---------- */
  var navToggle = document.querySelector(".nav__toggle");
  var navLinks = document.querySelector(".nav__links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ============================================================
     Before / After illustrations (inline SVG, theme-matched)
     ============================================================ */
  var BEFORE_SVG = [
    '<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Analog, disconnected manual systems">',
    '<rect width="800" height="450" fill="#EDEDE8"/>',
    // scattered "paper" stacks
    '<g fill="#ffffff" stroke="#cfcfc8" stroke-width="2">',
    '<rect x="60" y="70" width="120" height="150" rx="4" transform="rotate(-6 120 145)"/>',
    '<rect x="75" y="60" width="120" height="150" rx="4" transform="rotate(-2 135 135)"/>',
    '<rect x="600" y="240" width="120" height="150" rx="4" transform="rotate(7 660 315)"/>',
    '<rect x="585" y="250" width="120" height="150" rx="4" transform="rotate(3 645 325)"/>',
    "</g>",
    // paper lines
    '<g stroke="#d9d9d2" stroke-width="4" stroke-linecap="round">',
    '<line x1="95" y1="95" x2="180" y2="95"/><line x1="95" y1="115" x2="170" y2="115"/><line x1="95" y1="135" x2="185" y2="135"/>',
    '<line x1="610" y1="285" x2="695" y2="285"/><line x1="610" y1="305" x2="685" y2="305"/>',
    "</g>",
    // filing cabinet
    '<g>',
    '<rect x="330" y="120" width="140" height="220" rx="6" fill="#3a3a3a"/>',
    '<rect x="345" y="140" width="110" height="55" rx="4" fill="#555"/>',
    '<rect x="345" y="205" width="110" height="55" rx="4" fill="#555"/>',
    '<rect x="345" y="270" width="110" height="55" rx="4" fill="#555"/>',
    '<rect x="388" y="162" width="24" height="8" rx="4" fill="#bbb"/>',
    '<rect x="388" y="227" width="24" height="8" rx="4" fill="#bbb"/>',
    '<rect x="388" y="292" width="24" height="8" rx="4" fill="#bbb"/>',
    "</g>",
    // disconnected boxes with X links
    '<g fill="none" stroke="#b8b8b0" stroke-width="3" stroke-dasharray="7 9">',
    '<path d="M200 180 Q 280 120 330 170"/>',
    '<path d="M470 200 Q 540 250 595 290"/>',
    "</g>",
    // broken-link X marks
    '<g stroke="#c44" stroke-width="4" stroke-linecap="round">',
    '<line x1="262" y1="138" x2="278" y2="154"/><line x1="278" y1="138" x2="262" y2="154"/>',
    '<line x1="532" y1="235" x2="548" y2="251"/><line x1="548" y1="235" x2="532" y2="251"/>',
    "</g>",
    // clock = manual/slow
    '<g><circle cx="160" cy="330" r="42" fill="#fff" stroke="#3a3a3a" stroke-width="5"/>',
    '<line x1="160" y1="330" x2="160" y2="302" stroke="#3a3a3a" stroke-width="5" stroke-linecap="round"/>',
    '<line x1="160" y1="330" x2="184" y2="340" stroke="#c44" stroke-width="5" stroke-linecap="round"/></g>',
    // label
    '<text x="400" y="415" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700" fill="#7a7a72">DISCONNECTED · MANUAL · SLOW</text>',
    "</svg>",
  ].join("");

  var AFTER_SVG = [
    '<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Connected AI-native interface">',
    '<rect width="800" height="450" fill="#0A0A0A"/>',
    // subtle grid
    '<g stroke="#1c1c1c" stroke-width="1">',
    '<line x1="0" y1="112" x2="800" y2="112"/><line x1="0" y1="225" x2="800" y2="225"/><line x1="0" y1="337" x2="800" y2="337"/>',
    '<line x1="200" y1="0" x2="200" y2="450"/><line x1="400" y1="0" x2="400" y2="450"/><line x1="600" y1="0" x2="600" y2="450"/>',
    "</g>",
    // connection lines (network)
    '<g stroke="#FFE000" stroke-width="2.5" opacity="0.55">',
    '<line x1="400" y1="225" x2="170" y2="110"/><line x1="400" y1="225" x2="640" y2="110"/>',
    '<line x1="400" y1="225" x2="160" y2="340"/><line x1="400" y1="225" x2="650" y2="340"/>',
    '<line x1="170" y1="110" x2="640" y2="110"/><line x1="160" y1="340" x2="650" y2="340"/>',
    "</g>",
    // central AI hub
    '<circle cx="400" cy="225" r="58" fill="#FFE000"/>',
    '<circle cx="400" cy="225" r="58" fill="none" stroke="#FFE000" stroke-width="2" opacity="0.4"><animate attributeName="r" values="58;78;58" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite"/></circle>',
    '<text x="400" y="234" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="26" font-weight="700" fill="#0A0A0A">AI</text>',
    // satellite nodes (the virtual c-suite)
    nodeSVG(170, 110, "CFO"),
    nodeSVG(640, 110, "CMO"),
    nodeSVG(160, 340, "COO"),
    nodeSVG(650, 340, "CTO"),
    // mini dashboard bars inside hub area top
    '<g fill="#FFE000" opacity="0.9">',
    '<rect x="70" y="40" width="8" height="26" rx="2"/><rect x="84" y="30" width="8" height="36" rx="2"/><rect x="98" y="20" width="8" height="46" rx="2"/><rect x="112" y="34" width="8" height="32" rx="2"/>',
    "</g>",
    '<text x="400" y="418" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700" fill="#FFE000">CONNECTED · INTELLIGENT · REAL-TIME</text>',
    "</svg>",
  ].join("");

  function nodeSVG(x, y, label) {
    return (
      '<g><circle cx="' + x + '" cy="' + y + '" r="34" fill="#141414" stroke="#FFE000" stroke-width="2.5"/>' +
      '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="15" font-weight="700" fill="#FFE000">' + label + "</text></g>"
    );
  }

  var illusBefore = document.getElementById("illusBefore");
  var illusAfter = document.getElementById("illusAfter");
  if (illusBefore) illusBefore.innerHTML = BEFORE_SVG;
  if (illusAfter) illusAfter.innerHTML = AFTER_SVG;

  /* ============================================================
     Toggle switch + draggable divider (synced)
     ============================================================ */
  var stage = document.getElementById("stage");
  var beforePanel = document.getElementById("beforePanel");
  var handle = document.getElementById("stageHandle");
  var sw = document.getElementById("modeSwitch");
  var labels = document.querySelectorAll(".toggle-label");

  var pos = 50; // percent revealed of BEFORE panel (100 = all analog, 0 = all AI)

  function applyPos(p) {
    pos = Math.max(0, Math.min(100, p));
    if (beforePanel) beforePanel.style.clipPath = "inset(0 " + (100 - pos) + "% 0 0)";
    if (handle) {
      handle.style.left = pos + "%";
      handle.setAttribute("aria-valuenow", String(Math.round(pos)));
    }
    // sync switch + labels based on which side dominates
    var isAfter = pos < 50;
    if (sw) {
      sw.classList.toggle("is-on", isAfter);
      sw.setAttribute("aria-checked", String(isAfter));
    }
    labels.forEach(function (l) {
      var s = l.getAttribute("data-state");
      if (s === "before") l.classList.toggle("is-muted", isAfter);
      if (s === "after") l.classList.toggle("is-muted", !isAfter);
    });
  }

  // Switch toggles full before <-> full after with animation
  if (sw) {
    sw.addEventListener("click", function () {
      animateTo(pos < 50 ? 100 : 0);
    });
  }

  function animateTo(target) {
    var start = pos, t0 = null, dur = 600;
    function step(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur);
      var eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; // easeInOutQuad
      applyPos(start + (target - start) * eased);
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Drag the divider
  var dragging = false;
  function setFromClientX(clientX) {
    if (!stage) return;
    var rect = stage.getBoundingClientRect();
    applyPos(((clientX - rect.left) / rect.width) * 100);
  }
  function startDrag(e) {
    dragging = true;
    document.body.style.cursor = "ew-resize";
    setFromClientX(e.touches ? e.touches[0].clientX : e.clientX);
    e.preventDefault();
  }
  function moveDrag(e) {
    if (!dragging) return;
    setFromClientX(e.touches ? e.touches[0].clientX : e.clientX);
  }
  function endDrag() { dragging = false; document.body.style.cursor = ""; }

  if (handle) {
    handle.addEventListener("mousedown", startDrag);
    handle.addEventListener("touchstart", startDrag, { passive: false });
    handle.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { applyPos(pos - 5); e.preventDefault(); }
      if (e.key === "ArrowRight") { applyPos(pos + 5); e.preventDefault(); }
    });
  }
  // allow clicking anywhere on the stage to move the divider
  if (stage) {
    stage.addEventListener("mousedown", function (e) {
      if (e.target === handle || handle.contains(e.target)) return;
      startDrag(e);
    });
  }
  window.addEventListener("mousemove", moveDrag);
  window.addEventListener("touchmove", moveDrag, { passive: false });
  window.addEventListener("mouseup", endDrag);
  window.addEventListener("touchend", endDrag);

  applyPos(50);

  /* ============================================================
     Count-up stats + scroll reveal
     ============================================================ */
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1400, t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // tag elements for reveal
  var revealEls = document.querySelectorAll(
    ".section-head, .stat-card, .exec-card, .timeline__item, .front, .topic-chip, .res-card, .podcast__inner, .final-cta__inner"
  );
  revealEls.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        var num = entry.target.querySelector ? entry.target.querySelector("[data-count]") : null;
        if (entry.target.hasAttribute && entry.target.hasAttribute("data-count")) countUp(entry.target);
        if (num) countUp(num);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.18 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Friendly note for placeholder podcast links ---------- */
  document.querySelectorAll("[data-podcast]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (a.getAttribute("href") === "#") {
        e.preventDefault();
        alert("Add your " + a.getAttribute("data-podcast") + " show link in index.html (the data-podcast buttons).");
      }
    });
  });
})();
