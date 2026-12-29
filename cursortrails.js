setTimeout(()=>{(function () {
    function pcTrail(style, opt) {
      opt = Object.assign({ size: 1, amount: 1, colors: style.colors }, opt);
      var off = { set: function () {}, stop: function () {} };
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return off;
      var c = document.createElement("canvas"), x = c.getContext("2d");
      c.setAttribute("aria-hidden", "true");
      c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647";
      document.body.appendChild(c);
      var W, H;
      function size() {
        var d = Math.min(window.devicePixelRatio || 1, 2);
        W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      }
      size(); addEventListener("resize", size);
      var parts = [], pts = [], last = null, acc = 0, raf = 0, prev = 0;
      var a = {
        opt: opt,
        R: function (lo, hi) { return lo + Math.random() * (hi - lo); },
        pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
        // the same colour at zero opacity, so glows fade out cleanly
        fade: function (hex) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + ",0)"; }
      };
      function add(px, py, burst) { var p = { x: px, y: py, vx: 0, vy: 0, age: 0 }; style.spawn(p, a, burst); parts.push(p); }
      function move(e) {
        var px = e.clientX, py = e.clientY;
        if (style.path) pts.push({ x: px, y: py, age: 0 });
        else if (last) {
          var dx = px - last.x, dy = py - last.y;
          acc += Math.hypot(dx, dy) * opt.amount / style.gap;
          for (var n = 0; acc >= 1 && n < 40; n++) { acc--; var t = Math.random(); add(last.x + dx * t, last.y + dy * t, false); }
        }
        last = { x: px, y: py }; wake();
      }
      function burst(e) { for (var i = 0; i < 26 * opt.amount; i++) add(e.clientX, e.clientY, true); wake(); }
      function frame(t) {
        var dt = Math.min(0.05, (t - prev) / 1000 || 0.016); prev = t;
        x.clearRect(0, 0, W, H);
        parts = parts.filter(function (p) { return (p.age += dt) < p.life; });
        parts.forEach(function (p) {
          var f = Math.exp(-(p.drag || 0) * dt);
          p.vx *= f; p.vy = p.vy * f + (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          style.draw(x, p, p.age / p.life, a);
        });
        if (style.path) { pts = pts.filter(function (p) { return (p.age += dt) < style.life; }); style.drawPath(x, pts, a); }
        x.globalAlpha = 1;
        raf = parts.length || pts.length ? requestAnimationFrame(frame) : 0;
      }
      function wake() { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } }
      addEventListener("pointermove", move, { passive: true });
      addEventListener("pointerdown", burst, { passive: true });
      return {
        set: function (s, o) { if (s) { style = s; opt.colors = s.colors; } Object.assign(opt, o || {}); parts = []; pts = []; last = null; },
        stop: function () { removeEventListener("pointermove", move); removeEventListener("pointerdown", burst); cancelAnimationFrame(raf); c.remove(); }
      };
    }
    var style = {
      colors: ["#FFD23F", "#FF7AA8", "#5AA9FF", "#FFB13B"], gap: 9,
      spawn: function (p, a, burst) {
        var s = burst ? a.R(60, 280) : a.R(10, 50), ang = a.R(0, 6.283);
        p.vx = Math.cos(ang) * s; p.vy = Math.sin(ang) * s; p.g = 60; p.drag = 1.5;
        p.life = a.R(0.5, 1); p.r = a.R(3, 7) * a.opt.size; p.c = a.pick(a.opt.colors); p.tw = a.R(0, 6);
      },
      draw: function (x, p, k) {
        var r = p.r * (1 - k) * (0.75 + 0.25 * Math.sin(p.age * 30 + p.tw));
        x.fillStyle = p.c; x.beginPath();
        x.moveTo(p.x, p.y - r * 2); x.quadraticCurveTo(p.x, p.y, p.x + r * 2, p.y); x.quadraticCurveTo(p.x, p.y, p.x, p.y + r * 2);
        x.quadraticCurveTo(p.x, p.y, p.x - r * 2, p.y); x.quadraticCurveTo(p.x, p.y, p.x, p.y - r * 2); x.fill();
      }
    };
    function run() { pcTrail(style, {"size":1,"amount":1,"colors":["#FFD23F","#FF7AA8","#5AA9FF","#FFB13B"]}); }
    if (document.body) run(); else addEventListener("DOMContentLoaded", run);
    })();
    <!-- Cursor trail by Prakash Collective: https://prakashcollective.com/cursor-trails/ -->
    (function () {
    function pcTrail(style, opt) {
      opt = Object.assign({ size: 1, amount: 1, colors: style.colors }, opt);
      var off = { set: function () {}, stop: function () {} };
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return off;
      var c = document.createElement("canvas"), x = c.getContext("2d");
      c.setAttribute("aria-hidden", "true");
      c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647";
      document.body.appendChild(c);
      var W, H;
      function size() {
        var d = Math.min(window.devicePixelRatio || 1, 2);
        W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      }
      size(); addEventListener("resize", size);
      var parts = [], pts = [], last = null, acc = 0, raf = 0, prev = 0;
      var a = {
        opt: opt,
        R: function (lo, hi) { return lo + Math.random() * (hi - lo); },
        pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
        // the same colour at zero opacity, so glows fade out cleanly
        fade: function (hex) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + ",0)"; }
      };
      function add(px, py, burst) { var p = { x: px, y: py, vx: 0, vy: 0, age: 0 }; style.spawn(p, a, burst); parts.push(p); }
      function move(e) {
        var px = e.clientX, py = e.clientY;
        if (style.path) pts.push({ x: px, y: py, age: 0 });
        else if (last) {
          var dx = px - last.x, dy = py - last.y;
          acc += Math.hypot(dx, dy) * opt.amount / style.gap;
          for (var n = 0; acc >= 1 && n < 40; n++) { acc--; var t = Math.random(); add(last.x + dx * t, last.y + dy * t, false); }
        }
        last = { x: px, y: py }; wake();
      }
      function burst(e) { for (var i = 0; i < 26 * opt.amount; i++) add(e.clientX, e.clientY, true); wake(); }
      function frame(t) {
        var dt = Math.min(0.05, (t - prev) / 1000 || 0.016); prev = t;
        x.clearRect(0, 0, W, H);
        parts = parts.filter(function (p) { return (p.age += dt) < p.life; });
        parts.forEach(function (p) {
          var f = Math.exp(-(p.drag || 0) * dt);
          p.vx *= f; p.vy = p.vy * f + (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          style.draw(x, p, p.age / p.life, a);
        });
        if (style.path) { pts = pts.filter(function (p) { return (p.age += dt) < style.life; }); style.drawPath(x, pts, a); }
        x.globalAlpha = 1;
        raf = parts.length || pts.length ? requestAnimationFrame(frame) : 0;
      }
      function wake() { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } }
      addEventListener("pointermove", move, { passive: true });
      addEventListener("pointerdown", burst, { passive: true });
      return {
        set: function (s, o) { if (s) { style = s; opt.colors = s.colors; } Object.assign(opt, o || {}); parts = []; pts = []; last = null; },
        stop: function () { removeEventListener("pointermove", move); removeEventListener("pointerdown", burst); cancelAnimationFrame(raf); c.remove(); }
      };
    }
    var style = {
      colors: ["#FFB3C7", "#FF8FAB", "#FFD1DD", "#F7739A"], gap: 16,
      spawn: function (p, a, burst) {
        var s = burst ? a.R(80, 260) : a.R(5, 30), ang = a.R(0, 6.283);
        p.vx = Math.cos(ang) * s; p.vy = Math.sin(ang) * s - (burst ? 60 : 0); p.g = 70; p.drag = 2;
        p.life = a.R(1.6, 2.6); p.r = a.R(5, 9) * a.opt.size; p.c = a.pick(a.opt.colors); p.rot = a.R(0, 6.283); p.vr = a.R(-3, 3); p.sw = a.R(0, 6.283);
      },
      draw: function (x, p, k) {
        p.rot += p.vr * 0.016;
        x.save(); x.translate(p.x + Math.sin(p.age * 3 + p.sw) * 12, p.y); x.rotate(p.rot);
        x.scale(1, Math.abs(Math.cos(p.age * 4 + p.sw)) * 0.6 + 0.4);
        x.globalAlpha = 1 - k * k; x.fillStyle = p.c; x.beginPath();
        x.moveTo(0, -p.r); x.quadraticCurveTo(p.r, 0, 0, p.r); x.quadraticCurveTo(-p.r, 0, 0, -p.r); x.fill(); x.restore();
      }
    };
    function run() { pcTrail(style, {"size":1,"amount":1,"colors":["#FFB3C7","#FF8FAB","#FFD1DD","#F7739A"]}); }
    if (document.body) run(); else addEventListener("DOMContentLoaded", run);
    })();
    
    (function () {
    function pcTrail(style, opt) {
      opt = Object.assign({ size: 1, amount: 1, colors: style.colors }, opt);
      var off = { set: function () {}, stop: function () {} };
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return off;
      var c = document.createElement("canvas"), x = c.getContext("2d");
      c.setAttribute("aria-hidden", "true");
      c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647";
      document.body.appendChild(c);
      var W, H;
      function size() {
        var d = Math.min(window.devicePixelRatio || 1, 2);
        W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      }
      size(); addEventListener("resize", size);
      var parts = [], pts = [], last = null, acc = 0, raf = 0, prev = 0;
      var a = {
        opt: opt,
        R: function (lo, hi) { return lo + Math.random() * (hi - lo); },
        pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
        // the same colour at zero opacity, so glows fade out cleanly
        fade: function (hex) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + ",0)"; }
      };
      function add(px, py, burst) { var p = { x: px, y: py, vx: 0, vy: 0, age: 0 }; style.spawn(p, a, burst); parts.push(p); }
      function move(e) {
        var px = e.clientX, py = e.clientY;
        if (style.path) pts.push({ x: px, y: py, age: 0 });
        else if (last) {
          var dx = px - last.x, dy = py - last.y;
          acc += Math.hypot(dx, dy) * opt.amount / style.gap;
          for (var n = 0; acc >= 1 && n < 40; n++) { acc--; var t = Math.random(); add(last.x + dx * t, last.y + dy * t, false); }
        }
        last = { x: px, y: py }; wake();
      }
      function burst(e) { for (var i = 0; i < 26 * opt.amount; i++) add(e.clientX, e.clientY, true); wake(); }
      function frame(t) {
        var dt = Math.min(0.05, (t - prev) / 1000 || 0.016); prev = t;
        x.clearRect(0, 0, W, H);
        parts = parts.filter(function (p) { return (p.age += dt) < p.life; });
        parts.forEach(function (p) {
          var f = Math.exp(-(p.drag || 0) * dt);
          p.vx *= f; p.vy = p.vy * f + (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          style.draw(x, p, p.age / p.life, a);
        });
        if (style.path) { pts = pts.filter(function (p) { return (p.age += dt) < style.life; }); style.drawPath(x, pts, a); }
        x.globalAlpha = 1;
        raf = parts.length || pts.length ? requestAnimationFrame(frame) : 0;
      }
      function wake() { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } }
      addEventListener("pointermove", move, { passive: true });
      addEventListener("pointerdown", burst, { passive: true });
      return {
        set: function (s, o) { if (s) { style = s; opt.colors = s.colors; } Object.assign(opt, o || {}); parts = []; pts = []; last = null; },
        stop: function () { removeEventListener("pointermove", move); removeEventListener("pointerdown", burst); cancelAnimationFrame(raf); c.remove(); }
      };
    }
    var style = {
      colors: ["#FFD23F", "#FF7A3D"], gap: 14, path: true, life: 0.6,
      spawn: function (p, a) {
        var s = a.R(80, 320), ang = a.R(0, 6.283);
        p.vx = Math.cos(ang) * s; p.vy = Math.sin(ang) * s; p.drag = 3; p.life = a.R(0.4, 0.8); p.r = a.R(2, 4) * a.opt.size; p.c = a.pick(a.opt.colors);
      },
      draw: function (x, p, k) { x.globalAlpha = 1 - k; x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fill(); },
      drawPath: function (x, pts, a) {
        var n = pts.length; if (n < 2) return;
        var w = 12 * a.opt.size, cs = a.opt.colors;
        x.lineCap = "round";
        for (var i = 1; i < n; i++) {
          var k = i / n;
          x.globalAlpha = k * (1 - pts[i].age / this.life); x.strokeStyle = cs[cs.length - 1 - Math.floor(k * (cs.length - 0.01))] || cs[0];
          x.lineWidth = w * k; x.beginPath(); x.moveTo(pts[i - 1].x, pts[i - 1].y); x.lineTo(pts[i].x, pts[i].y); x.stroke();
        }
        var h = pts[n - 1], g = x.createRadialGradient(h.x, h.y, 0, h.x, h.y, w * 1.8);
        g.addColorStop(0, "#FFFFFF"); g.addColorStop(0.3, cs[0]); g.addColorStop(1, a.fade(cs[0]));
        x.globalAlpha = 1 - h.age / this.life; x.fillStyle = g; x.beginPath(); x.arc(h.x, h.y, w * 1.8, 0, 6.283); x.fill();
      }
    };
    function run() { pcTrail(style, {"size":1,"amount":1,"colors":["#FFD23F","#FF7A3D"]}); }
    if (document.body) run(); else addEventListener("DOMContentLoaded", run);
    })();
     (function () {
    function pcTrail(style, opt) {
      opt = Object.assign({ size: 1, amount: 1, colors: style.colors }, opt);
      var off = { set: function () {}, stop: function () {} };
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return off;
      var c = document.createElement("canvas"), x = c.getContext("2d");
      c.setAttribute("aria-hidden", "true");
      c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647";
      document.body.appendChild(c);
      var W, H;
      function size() {
        var d = Math.min(window.devicePixelRatio || 1, 2);
        W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      }
      size(); addEventListener("resize", size);
      var parts = [], pts = [], last = null, acc = 0, raf = 0, prev = 0;
      var a = {
        opt: opt,
        R: function (lo, hi) { return lo + Math.random() * (hi - lo); },
        pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
        // the same colour at zero opacity, so glows fade out cleanly
        fade: function (hex) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + ",0)"; }
      };
      function add(px, py, burst) { var p = { x: px, y: py, vx: 0, vy: 0, age: 0 }; style.spawn(p, a, burst); parts.push(p); }
      function move(e) {
        var px = e.clientX, py = e.clientY;
        if (style.path) pts.push({ x: px, y: py, age: 0 });
        else if (last) {
          var dx = px - last.x, dy = py - last.y;
          acc += Math.hypot(dx, dy) * opt.amount / style.gap;
          for (var n = 0; acc >= 1 && n < 40; n++) { acc--; var t = Math.random(); add(last.x + dx * t, last.y + dy * t, false); }
        }
        last = { x: px, y: py }; wake();
      }
      function burst(e) { for (var i = 0; i < 26 * opt.amount; i++) add(e.clientX, e.clientY, true); wake(); }
      function frame(t) {
        var dt = Math.min(0.05, (t - prev) / 1000 || 0.016); prev = t;
        x.clearRect(0, 0, W, H);
        parts = parts.filter(function (p) { return (p.age += dt) < p.life; });
        parts.forEach(function (p) {
          var f = Math.exp(-(p.drag || 0) * dt);
          p.vx *= f; p.vy = p.vy * f + (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          style.draw(x, p, p.age / p.life, a);
        });
        if (style.path) { pts = pts.filter(function (p) { return (p.age += dt) < style.life; }); style.drawPath(x, pts, a); }
        x.globalAlpha = 1;
        raf = parts.length || pts.length ? requestAnimationFrame(frame) : 0;
      }
      function wake() { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } }
      addEventListener("pointermove", move, { passive: true });
      addEventListener("pointerdown", burst, { passive: true });
      return {
        set: function (s, o) { if (s) { style = s; opt.colors = s.colors; } Object.assign(opt, o || {}); parts = []; pts = []; last = null; },
        stop: function () { removeEventListener("pointermove", move); removeEventListener("pointerdown", burst); cancelAnimationFrame(raf); c.remove(); }
      };
    }
    var style = {
      colors: ["#5AA9FF", "#FF7AA8", "#3DCFB4"], gap: 22,
      spawn: function (p, a, burst) {
        var s = burst ? a.R(60, 220) : a.R(0, 20), ang = a.R(0, 6.283);
        p.vx = Math.cos(ang) * s; p.vy = Math.sin(ang) * s - a.R(40, 90); p.drag = 1.2; p.g = -30;
        p.life = a.R(1.2, 2); p.r = a.R(5, 12) * a.opt.size; p.c = a.pick(a.opt.colors); p.wb = a.R(0, 6);
      },
      draw: function (x, p, k) {
        var pop = k > 0.9, r = p.r * (pop ? 1 + (k - 0.9) * 8 : 1), bx = p.x + Math.sin(p.age * 6 + p.wb) * 3;
        x.strokeStyle = p.c; x.lineWidth = 1.8; x.globalAlpha = pop ? (1 - k) * 10 : 0.95;
        x.beginPath(); x.arc(bx, p.y, r, 0, 6.283); x.stroke();
        if (!pop) {
          x.fillStyle = p.c; x.globalAlpha = 0.18; x.fill();
          x.globalAlpha = 0.9; x.fillStyle = "#FFFFFF"; x.beginPath(); x.arc(bx - r * 0.35, p.y - r * 0.35, r * 0.22, 0, 6.283); x.fill();
        }
      }
    };
    function run() { pcTrail(style, {"size":1,"amount":1,"colors":["#5AA9FF","#FF7AA8","#3DCFB4"]}); }
    if (document.body) run(); else addEventListener("DOMContentLoaded", run);
    })();
    (function () {
    function pcTrail(style, opt) {
      opt = Object.assign({ size: 1, amount: 1, colors: style.colors }, opt);
      var off = { set: function () {}, stop: function () {} };
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return off;
      var c = document.createElement("canvas"), x = c.getContext("2d");
      c.setAttribute("aria-hidden", "true");
      c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647";
      document.body.appendChild(c);
      var W, H;
      function size() {
        var d = Math.min(window.devicePixelRatio || 1, 2);
        W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      }
      size(); addEventListener("resize", size);
      var parts = [], pts = [], last = null, acc = 0, raf = 0, prev = 0;
      var a = {
        opt: opt,
        R: function (lo, hi) { return lo + Math.random() * (hi - lo); },
        pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
        // the same colour at zero opacity, so glows fade out cleanly
        fade: function (hex) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + ",0)"; }
      };
      function add(px, py, burst) { var p = { x: px, y: py, vx: 0, vy: 0, age: 0 }; style.spawn(p, a, burst); parts.push(p); }
      function move(e) {
        var px = e.clientX, py = e.clientY;
        if (style.path) pts.push({ x: px, y: py, age: 0 });
        else if (last) {
          var dx = px - last.x, dy = py - last.y;
          acc += Math.hypot(dx, dy) * opt.amount / style.gap;
          for (var n = 0; acc >= 1 && n < 40; n++) { acc--; var t = Math.random(); add(last.x + dx * t, last.y + dy * t, false); }
        }
        last = { x: px, y: py }; wake();
      }
      function burst(e) { for (var i = 0; i < 26 * opt.amount; i++) add(e.clientX, e.clientY, true); wake(); }
      function frame(t) {
        var dt = Math.min(0.05, (t - prev) / 1000 || 0.016); prev = t;
        x.clearRect(0, 0, W, H);
        parts = parts.filter(function (p) { return (p.age += dt) < p.life; });
        parts.forEach(function (p) {
          var f = Math.exp(-(p.drag || 0) * dt);
          p.vx *= f; p.vy = p.vy * f + (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          style.draw(x, p, p.age / p.life, a);
        });
        if (style.path) { pts = pts.filter(function (p) { return (p.age += dt) < style.life; }); style.drawPath(x, pts, a); }
        x.globalAlpha = 1;
        raf = parts.length || pts.length ? requestAnimationFrame(frame) : 0;
      }
      function wake() { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } }
      addEventListener("pointermove", move, { passive: true });
      addEventListener("pointerdown", burst, { passive: true });
      return {
        set: function (s, o) { if (s) { style = s; opt.colors = s.colors; } Object.assign(opt, o || {}); parts = []; pts = []; last = null; },
        stop: function () { removeEventListener("pointermove", move); removeEventListener("pointerdown", burst); cancelAnimationFrame(raf); c.remove(); }
      };
    }
    var style = {
      colors: ["#FF5C5C", "#FFD23F", "#3DD68C", "#3D7BFF", "#FF7AA8"], gap: 10,
      spawn: function (p, a, burst) {
        var s = burst ? a.R(150, 480) : a.R(20, 120), ang = burst ? a.R(0, 6.283) : a.R(-2.6, -0.5);
        p.vx = Math.cos(ang) * s; p.vy = Math.sin(ang) * s; p.g = 500; p.drag = 1.5; p.life = a.R(1, 1.8);
        p.w = a.R(5, 9) * a.opt.size; p.h = p.w * a.R(0.4, 0.7); p.c = a.pick(a.opt.colors); p.rot = a.R(0, 6.283); p.vr = a.R(-10, 10);
      },
      draw: function (x, p, k) {
        p.rot += p.vr * 0.016;
        x.save(); x.translate(p.x, p.y); x.rotate(p.rot); x.scale(1, Math.cos(p.age * 12));
        x.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : 1; x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore();
      }
    };
    function run() { pcTrail(style, {"size":1,"amount":1,"colors":["#FF5C5C","#FFD23F","#3DD68C","#3D7BFF","#FF7AA8"]}); }
    if (document.body) run(); else addEventListener("DOMContentLoaded", run);
    })();
    (function () {
    function pcTrail(style, opt) {
      opt = Object.assign({ size: 1, amount: 1, colors: style.colors }, opt);
      var off = { set: function () {}, stop: function () {} };
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return off;
      var c = document.createElement("canvas"), x = c.getContext("2d");
      c.setAttribute("aria-hidden", "true");
      c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647";
      document.body.appendChild(c);
      var W, H;
      function size() {
        var d = Math.min(window.devicePixelRatio || 1, 2);
        W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      }
      size(); addEventListener("resize", size);
      var parts = [], pts = [], last = null, acc = 0, raf = 0, prev = 0;
      var a = {
        opt: opt,
        R: function (lo, hi) { return lo + Math.random() * (hi - lo); },
        pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
        // the same colour at zero opacity, so glows fade out cleanly
        fade: function (hex) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + ",0)"; }
      };
      function add(px, py, burst) { var p = { x: px, y: py, vx: 0, vy: 0, age: 0 }; style.spawn(p, a, burst); parts.push(p); }
      function move(e) {
        var px = e.clientX, py = e.clientY;
        if (style.path) pts.push({ x: px, y: py, age: 0 });
        else if (last) {
          var dx = px - last.x, dy = py - last.y;
          acc += Math.hypot(dx, dy) * opt.amount / style.gap;
          for (var n = 0; acc >= 1 && n < 40; n++) { acc--; var t = Math.random(); add(last.x + dx * t, last.y + dy * t, false); }
        }
        last = { x: px, y: py }; wake();
      }
      function burst(e) { for (var i = 0; i < 26 * opt.amount; i++) add(e.clientX, e.clientY, true); wake(); }
      function frame(t) {
        var dt = Math.min(0.05, (t - prev) / 1000 || 0.016); prev = t;
        x.clearRect(0, 0, W, H);
        parts = parts.filter(function (p) { return (p.age += dt) < p.life; });
        parts.forEach(function (p) {
          var f = Math.exp(-(p.drag || 0) * dt);
          p.vx *= f; p.vy = p.vy * f + (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          style.draw(x, p, p.age / p.life, a);
        });
        if (style.path) { pts = pts.filter(function (p) { return (p.age += dt) < style.life; }); style.drawPath(x, pts, a); }
        x.globalAlpha = 1;
        raf = parts.length || pts.length ? requestAnimationFrame(frame) : 0;
      }
      function wake() { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } }
      addEventListener("pointermove", move, { passive: true });
      addEventListener("pointerdown", burst, { passive: true });
      return {
        set: function (s, o) { if (s) { style = s; opt.colors = s.colors; } Object.assign(opt, o || {}); parts = []; pts = []; last = null; },
        stop: function () { removeEventListener("pointermove", move); removeEventListener("pointerdown", burst); cancelAnimationFrame(raf); c.remove(); }
      };
    }
    var style = {
      colors: ["#FFE66B", "#C8FF6B", "#FFD23F"], gap: 28,
      spawn: function (p, a, burst) {
        var s = burst ? a.R(40, 170) : a.R(5, 25), ang = a.R(0, 6.283);
        p.vx = Math.cos(ang) * s; p.vy = Math.sin(ang) * s; p.drag = 0.8; p.life = a.R(1.8, 3.2);
        p.r = a.R(2, 3.5) * a.opt.size; p.c = a.pick(a.opt.colors); p.f = a.R(0, 6);
      },
      draw: function (x, p, k, a) {
        p.vx += Math.sin(p.age * 2 + p.f) * 4; p.vy += Math.cos(p.age * 1.7 + p.f) * 4;
        var al = (0.55 + 0.45 * Math.sin(p.age * 7 + p.f)) * Math.min(1, (1 - k) * 3) * Math.min(1, p.age * 4);
        var g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        g.addColorStop(0, p.c); g.addColorStop(1, a.fade(p.c));
        x.globalAlpha = al * 0.6; x.fillStyle = g; x.beginPath(); x.arc(p.x, p.y, p.r * 5, 0, 6.283); x.fill();
        x.globalAlpha = al; x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r * 0.8, 0, 6.283); x.fill();
      }
    };
    function run() { pcTrail(style, {"size":1,"amount":1,"colors":["#FFE66B","#C8FF6B","#FFD23F"]}); }
    if (document.body) run(); else addEventListener("DOMContentLoaded", run);
    })();
    (function () {
    function pcTrail(style, opt) {
      opt = Object.assign({ size: 1, amount: 1, colors: style.colors }, opt);
      var off = { set: function () {}, stop: function () {} };
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return off;
      var c = document.createElement("canvas"), x = c.getContext("2d");
      c.setAttribute("aria-hidden", "true");
      c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647";
      document.body.appendChild(c);
      var W, H;
      function size() {
        var d = Math.min(window.devicePixelRatio || 1, 2);
        W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      }
      size(); addEventListener("resize", size);
      var parts = [], pts = [], last = null, acc = 0, raf = 0, prev = 0;
      var a = {
        opt: opt,
        R: function (lo, hi) { return lo + Math.random() * (hi - lo); },
        pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
        // the same colour at zero opacity, so glows fade out cleanly
        fade: function (hex) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + ",0)"; }
      };
      function add(px, py, burst) { var p = { x: px, y: py, vx: 0, vy: 0, age: 0 }; style.spawn(p, a, burst); parts.push(p); }
      function move(e) {
        var px = e.clientX, py = e.clientY;
        if (style.path) pts.push({ x: px, y: py, age: 0 });
        else if (last) {
          var dx = px - last.x, dy = py - last.y;
          acc += Math.hypot(dx, dy) * opt.amount / style.gap;
          for (var n = 0; acc >= 1 && n < 40; n++) { acc--; var t = Math.random(); add(last.x + dx * t, last.y + dy * t, false); }
        }
        last = { x: px, y: py }; wake();
      }
      function burst(e) { for (var i = 0; i < 26 * opt.amount; i++) add(e.clientX, e.clientY, true); wake(); }
      function frame(t) {
        var dt = Math.min(0.05, (t - prev) / 1000 || 0.016); prev = t;
        x.clearRect(0, 0, W, H);
        parts = parts.filter(function (p) { return (p.age += dt) < p.life; });
        parts.forEach(function (p) {
          var f = Math.exp(-(p.drag || 0) * dt);
          p.vx *= f; p.vy = p.vy * f + (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          style.draw(x, p, p.age / p.life, a);
        });
        if (style.path) { pts = pts.filter(function (p) { return (p.age += dt) < style.life; }); style.drawPath(x, pts, a); }
        x.globalAlpha = 1;
        raf = parts.length || pts.length ? requestAnimationFrame(frame) : 0;
      }
      function wake() { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } }
      addEventListener("pointermove", move, { passive: true });
      addEventListener("pointerdown", burst, { passive: true });
      return {
        set: function (s, o) { if (s) { style = s; opt.colors = s.colors; } Object.assign(opt, o || {}); parts = []; pts = []; last = null; },
        stop: function () { removeEventListener("pointermove", move); removeEventListener("pointerdown", burst); cancelAnimationFrame(raf); c.remove(); }
      };
    }
    var style = {
      colors: ["#FF5C1D", "#FFD23F", "#3DD68C", "#3D7BFF"], gap: 12,
      spawn: function (p, a, burst) {
        var s = burst ? a.R(80, 260) : a.R(0, 40), ang = a.R(0, 6.283);
        p.vx = Math.cos(ang) * s; p.vy = Math.sin(ang) * s; p.drag = 4; p.life = a.R(0.4, 0.8);
        p.s = Math.round(a.R(1, 3)) * 4 * a.opt.size; p.c = a.pick(a.opt.colors);
      },
      draw: function (x, p, k) {
        var g = 4, sz = Math.max(g, Math.round(p.s * (1 - Math.floor(k * 4) / 4) / g) * g);
        x.fillStyle = p.c; x.fillRect(Math.round(p.x / g) * g, Math.round(p.y / g) * g, sz, sz);
      }
    };
    function run() { pcTrail(style, {"size":1,"amount":1,"colors":["#FF5C1D","#FFD23F","#3DD68C","#3D7BFF"]}); }
    if (document.body) run(); else addEventListener("DOMContentLoaded", run);
    })();}, 1000);