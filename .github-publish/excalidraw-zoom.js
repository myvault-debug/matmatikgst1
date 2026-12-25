/* Smooth pan/zoom for Quartz Excalidraw embeds + drawing pages.
   Intercepts the built-in plugin's events (capture phase) and replaces them with:
   - zoom toward the cursor (wheel) / pinch midpoint (touch), anchored correctly
   - smooth animated zoom for the +/- buttons (centered) and reset
   - double-click to toggle zoom
*/
(function () {
  "use strict";
  if (window.__qzExZoom) return;
  window.__qzExZoom = true;

  var MIN = 1, MAX = 18;
  var states = new WeakMap();
  var drag = null;
  var touch = null;

  // small style tweaks
  try {
    var style = document.createElement("style");
    style.textContent =
      ".excalidraw-container svg{will-change:transform;}" +
      ".excalidraw-container{cursor:grab;}" +
      ".excalidraw-container.exz-grabbing{cursor:grabbing;}";
    document.head.appendChild(style);
  } catch (e) {}

  function pageOf(el) {
    return el.closest(".excalidraw-page") || el.closest("[data-frame='excalidraw']");
  }

  function isInteractive(container) {
    var page = pageOf(container);
    if (page && page.getAttribute("data-interactive") === "false") return false;
    return true;
  }

  function stateFor(container) {
    var st = states.get(container);
    if (st) return st;
    var svg = container.querySelector("svg");
    if (!svg) return null;
    st = { container: container, svg: svg, s: 1, tx: 0, ty: 0, ts: 1, ttx: 0, tty: 0, raf: 0 };
    states.set(container, st);
    return st;
  }

  function base(st) {
    var cr = st.container.getBoundingClientRect();
    var sr = st.svg.getBoundingClientRect();
    return {
      cr: cr,
      bx: sr.left - cr.left - st.tx,
      by: sr.top - cr.top - st.ty,
      bw: sr.width / st.s,
      bh: sr.height / st.s
    };
  }

  function apply(st) {
    st.svg.style.transform = "translate(" + st.tx + "px," + st.ty + "px) scale(" + st.s + ")";
  }

  function snap(st) {
    if (st.raf) { cancelAnimationFrame(st.raf); st.raf = 0; }
    st.s = st.ts; st.tx = st.ttx; st.ty = st.tty;
    apply(st);
  }

  function animate(st) {
    if (st.raf) return;
    var step = function () {
      var ds = st.ts - st.s, dx = st.ttx - st.tx, dy = st.tty - st.ty;
      if (Math.abs(ds) < 0.0004 && Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        st.s = st.ts; st.tx = st.ttx; st.ty = st.tty;
        st.raf = 0; apply(st); return;
      }
      st.s += ds * 0.28;
      st.tx += dx * 0.28;
      st.ty += dy * 0.28;
      apply(st);
      st.raf = requestAnimationFrame(step);
    };
    st.raf = requestAnimationFrame(step);
  }

  // zoom around container-space point (cx, cy)
  function zoomAt(st, cx, cy, factor) {
    var b = base(st);
    var ns = st.ts * factor;
    if (ns < MIN) ns = MIN;
    if (ns > MAX) ns = MAX;
    if (Math.abs(ns - st.ts) < 1e-6) return;
    var ux = (cx - b.bx - st.ttx) / st.ts;
    var uy = (cy - b.by - st.tty) / st.ts;
    st.ttx = cx - b.bx - ns * ux;
    st.tty = cy - b.by - ns * uy;
    st.ts = ns;
  }

  function zoomCenter(st, factor) {
    var cr = st.container.getBoundingClientRect();
    zoomAt(st, cr.width / 2, cr.height / 2, factor);
    animate(st);
  }

  // ---------- wheel: zoom toward cursor ----------
  document.addEventListener("wheel", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var container = t.closest(".excalidraw-container");
    if (!container || !isInteractive(container)) return;
    var st = stateFor(container);
    if (!st) return;
    e.preventDefault();
    e.stopPropagation();
    var cr = container.getBoundingClientRect();
    var dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 16;
    else if (e.deltaMode === 2) dy *= cr.height;
    if (!dy) return;
    var factor = Math.exp(-dy * 0.0022);
    if (factor > 1.6) factor = 1.6;
    else if (factor < 0.625) factor = 0.625;
    zoomAt(st, e.clientX - cr.left, e.clientY - cr.top, factor);
    animate(st);
  }, { capture: true, passive: false });

  // ---------- buttons: zoom in / out / reset ----------
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var btn = t.closest(".excalidraw-zoom-in, .excalidraw-zoom-out, .excalidraw-reset");
    if (!btn) return;
    var page = pageOf(btn);
    if (!page) return;
    var container = page.querySelector(".excalidraw-container");
    if (!container || !isInteractive(container)) return;
    var st = stateFor(container);
    if (!st) return;
    e.preventDefault();
    e.stopPropagation();
    if (btn.classList.contains("excalidraw-zoom-in")) {
      zoomCenter(st, 1.3);
    } else if (btn.classList.contains("excalidraw-zoom-out")) {
      zoomCenter(st, 1 / 1.3);
    } else {
      st.ts = 1; st.ttx = 0; st.tty = 0;
      animate(st);
    }
  }, true);

  // ---------- double-click: toggle zoom at point ----------
  document.addEventListener("dblclick", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var container = t.closest(".excalidraw-container");
    if (!container || !isInteractive(container)) return;
    var st = stateFor(container);
    if (!st) return;
    e.preventDefault();
    e.stopPropagation();
    if (st.ts > 1.2) {
      st.ts = 1; st.ttx = 0; st.tty = 0;
    } else {
      var cr = container.getBoundingClientRect();
      zoomAt(st, e.clientX - cr.left, e.clientY - cr.top, 2.2);
    }
    animate(st);
  }, true);

  // ---------- mouse drag: pan ----------
  document.addEventListener("mousedown", function (e) {
    if (e.button !== 0) return;
    var t = e.target;
    if (!t || !t.closest) return;
    var container = t.closest(".excalidraw-container");
    if (!container || !isInteractive(container)) return;
    var st = stateFor(container);
    if (!st) return;
    e.preventDefault();
    e.stopPropagation();
    snap(st);
    drag = { st: st, container: container, x: e.clientX, y: e.clientY };
    container.classList.add("exz-grabbing");
  }, true);

  document.addEventListener("mousemove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY;
    var st = drag.st;
    st.tx += dx; st.ty += dy;
    st.ttx = st.tx; st.tty = st.ty;
    e.preventDefault();
    apply(st);
  }, true);

  document.addEventListener("mouseup", function () {
    if (!drag) return;
    drag.container.classList.remove("exz-grabbing");
    drag = null;
  }, true);

  // ---------- touch: pan + pinch zoom ----------
  document.addEventListener("touchstart", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var container = t.closest(".excalidraw-container");
    if (!container || !isInteractive(container)) return;
    var st = stateFor(container);
    if (!st) return;
    e.stopPropagation();
    snap(st);
    if (e.touches.length === 1) {
      touch = { st: st, container: container, mode: "pan", x: e.touches[0].clientX, y: e.touches[0].clientY };
    } else if (e.touches.length === 2) {
      var a = e.touches[0], b = e.touches[1];
      var dx = a.clientX - b.clientX, dy = a.clientY - b.clientY;
      touch = {
        st: st, container: container, mode: "pinch",
        dist: Math.sqrt(dx * dx + dy * dy),
        mx: (a.clientX + b.clientX) / 2,
        my: (a.clientY + b.clientY) / 2
      };
    }
  }, { capture: true, passive: true });

  document.addEventListener("touchmove", function (e) {
    if (!touch) return;
    var st = touch.st;
    e.preventDefault();
    e.stopPropagation();
    if (e.touches.length === 1) {
      var p = e.touches[0];
      if (touch.mode === "pan") {
        var dx = p.clientX - touch.x, dy = p.clientY - touch.y;
        touch.x = p.clientX; touch.y = p.clientY;
        st.tx += dx; st.ty += dy;
        st.ttx = st.tx; st.tty = st.ty;
        apply(st);
      }
    } else if (e.touches.length >= 2) {
      var a = e.touches[0], b = e.touches[1];
      var ddx = a.clientX - b.clientX, ddy = a.clientY - b.clientY;
      var dist = Math.sqrt(ddx * ddx + ddy * ddy);
      var mx = (a.clientX + b.clientX) / 2;
      var my = (a.clientY + b.clientY) / 2;
      if (touch.mode !== "pinch") {
        touch.mode = "pinch"; touch.dist = dist; touch.mx = mx; touch.my = my;
        return;
      }
      var cr = touch.container.getBoundingClientRect();
      // pan by midpoint movement first
      st.tx += mx - touch.mx; st.ty += my - touch.my;
      st.ttx = st.tx; st.tty = st.ty;
      apply(st);
      // then pinch zoom around the midpoint
      var factor = dist / touch.dist;
      if (factor > 1.5) factor = 1.5; else if (factor < 0.6667) factor = 0.6667;
      zoomAt(st, mx - cr.left, my - cr.top, factor);
      st.s = st.ts; st.tx = st.ttx; st.ty = st.tty;
      apply(st);
      touch.dist = dist; touch.mx = mx; touch.my = my;
    }
  }, { capture: true, passive: false });

  document.addEventListener("touchend", function () {
    touch = null;
  }, true);

  document.addEventListener("touchcancel", function () {
    touch = null;
  }, true);
})();
