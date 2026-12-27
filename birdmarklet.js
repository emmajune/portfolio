setTimeout(()=>{// Create an empty "constructed" stylesheet
const sheet = new CSSStyleSheet();
// Apply a rule to the sheet
sheet.replaceSync(`
    /* ==========================================================================
   8-Direction Pixel Bird Cursor Trailer (Pure CSS Sprites & Animations)
   from https://github.com/KonradBartlett/bird-cursor-trailer/
   ========================================================================== */

:root {
  --bird-px: 4px;
  --bird-dark: #1b263b;
  --bird-body: #3a86ff;
  --bird-light: #72b5ff;
  --bird-belly: #ffd166;
  --bird-beak: #ff9f1c;
}

.bird-cursor {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 99999999999999;
  will-change: transform;
  /* Center the 12x12 sprite on its (x, y) anchor */
  margin-left: calc(var(--bird-px) * -6);
  margin-top: calc(var(--bird-px) * -6);
}

/* Base 1px-in-em pixel canvas */
.bird-sprite {
  position: relative;
  width: 12em;
  height: 12em;
  font-size: var(--bird-px);
  transform-origin: center center;
}

/* Body pixel layer */
.bird-sprite::before,
.bird-sprite::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 1em;
  height: 1em;
  background: transparent;
}

/* Mirror left-facing cardinal directions from right-facing sprites */
.bird-cursor[data-dir="w"] .bird-sprite,
.bird-cursor[data-dir="nw"] .bird-sprite,
.bird-cursor[data-dir="sw"] .bird-sprite {
  transform: scaleX(-1);
}

/* --------------------------------------------------------------------------
   State Animations (Pure CSS)
   -------------------------------------------------------------------------- */

.bird-cursor[data-state="fly"] .bird-sprite::after {
  animation: bird-flap-e 0.24s steps(1, end) infinite;
}

.bird-cursor[data-state="fly"][data-dir="ne"] .bird-sprite::after,
.bird-cursor[data-state="fly"][data-dir="nw"] .bird-sprite::after {
  animation-name: bird-flap-ne;
}

.bird-cursor[data-state="fly"][data-dir="se"] .bird-sprite::after,
.bird-cursor[data-state="fly"][data-dir="sw"] .bird-sprite::after {
  animation-name: bird-flap-se;
}

.bird-cursor[data-state="fly"][data-dir="n"] .bird-sprite::after {
  animation-name: bird-flap-n;
}

.bird-cursor[data-state="fly"][data-dir="s"] .bird-sprite::after {
  animation-name: bird-flap-s;
}

/* Perched: gentle idle bob + tucked wing + feet */
.bird-cursor[data-state="perch"] .bird-sprite {
  animation: bird-perch-bob 1.1s steps(2, end) infinite;
}

/* Falling: startled drop & brief flutter */
.bird-cursor[data-state="fall"] .bird-sprite {
  animation: bird-fall-tumble 0.25s steps(2, end) infinite;
}

@keyframes bird-perch-bob {
  0%, 100% { translate: 0 0; }
  /* 50%      { translate: 0 -1em; } */
}

@keyframes bird-fall-tumble {
  0%   { rotate: -14deg; }
  50%  { rotate: 14deg; }
  100% { rotate: -14deg; }
}

/* --------------------------------------------------------------------------
   1. E / W (Horizontal Flight & Perch)
   -------------------------------------------------------------------------- */
.bird-cursor[data-dir="e"] .bird-sprite::before,
.bird-cursor[data-dir="w"] .bird-sprite::before,
.bird-cursor[data-state="perch"] .bird-sprite::before,
.bird-cursor[data-state="fall"] .bird-sprite::before {
  box-shadow:
    /* Head */
    7em 3em 0 var(--bird-body), 8em 3em 0 var(--bird-body),
    6em 4em 0 var(--bird-body), 7em 4em 0 var(--bird-body), 8em 4em 0 var(--bird-dark), 9em 4em 0 var(--bird-body),
    /* Beak */
    10em 4em 0 var(--bird-beak), 11em 4em 0 var(--bird-beak), 10em 5em 0 var(--bird-beak),
    /* Back & Neck */
    5em 5em 0 var(--bird-body), 6em 5em 0 var(--bird-body), 7em 5em 0 var(--bird-body), 8em 5em 0 var(--bird-body), 9em 5em 0 var(--bird-belly),
    /* Body & Belly */
    3em 6em 0 var(--bird-body), 4em 6em 0 var(--bird-body), 5em 6em 0 var(--bird-body), 6em 6em 0 var(--bird-body),
    7em 6em 0 var(--bird-belly), 8em 6em 0 var(--bird-belly), 9em 6em 0 var(--bird-belly),
    4em 7em 0 var(--bird-belly), 5em 7em 0 var(--bird-belly), 6em 7em 0 var(--bird-belly), 7em 7em 0 var(--bird-belly), 8em 7em 0 var(--bird-belly),
    /* Tail */
    1em 5em 0 var(--bird-dark), 2em 5em 0 var(--bird-dark),
    1em 6em 0 var(--bird-body), 2em 6em 0 var(--bird-body),
    0em 7em 0 var(--bird-dark), 1em 7em 0 var(--bird-dark);
}

/* Perch wings + feet */
.bird-cursor[data-state="perch"] .bird-sprite::after {
  box-shadow:
    /* Tucked wing */
    4em 5em 0 var(--bird-light), 5em 5em 0 var(--bird-light), 6em 5em 0 var(--bird-light),
    4em 6em 0 var(--bird-dark), 5em 6em 0 var(--bird-dark),
    /* Little perched feet */
    5em 8em 0 var(--bird-beak), 7em 8em 0 var(--bird-beak),
    5em 9em 0 var(--bird-beak), 6em 9em 0 var(--bird-beak), 7em 9em 0 var(--bird-beak), 8em 9em 0 var(--bird-beak);
}

/* Fall startled tucked/raised wing */
.bird-cursor[data-state="fall"] .bird-sprite::after {
  box-shadow:
    4em 3em 0 var(--bird-dark), 5em 3em 0 var(--bird-dark),
    4em 4em 0 var(--bird-light), 5em 4em 0 var(--bird-light),
    5em 8em 0 var(--bird-beak), 7em 8em 0 var(--bird-beak);
}

@keyframes bird-flap-e {
  0%, 100% {
    box-shadow:
      5em 1em 0 var(--bird-dark), 6em 1em 0 var(--bird-dark),
      4em 2em 0 var(--bird-light), 5em 2em 0 var(--bird-light), 6em 2em 0 var(--bird-light),
      4em 3em 0 var(--bird-body), 5em 3em 0 var(--bird-body), 6em 3em 0 var(--bird-body),
      5em 4em 0 var(--bird-light), 6em 4em 0 var(--bird-light);
  }
  50% {
    box-shadow:
      4em 6em 0 var(--bird-light), 5em 6em 0 var(--bird-light), 6em 6em 0 var(--bird-light),
      4em 7em 0 var(--bird-body), 5em 7em 0 var(--bird-body), 6em 7em 0 var(--bird-body),
      5em 8em 0 var(--bird-dark), 6em 8em 0 var(--bird-dark);
  }
}

/* --------------------------------------------------------------------------
   2. NE / NW (Diagonal Up-Right / Up-Left)
   -------------------------------------------------------------------------- */
.bird-cursor[data-state="fly"][data-dir="ne"] .bird-sprite::before,
.bird-cursor[data-state="fly"][data-dir="nw"] .bird-sprite::before {
  box-shadow:
    /* Head & Beak */
    7em 2em 0 var(--bird-body), 8em 2em 0 var(--bird-body),
    9em 2em 0 var(--bird-beak), 10em 2em 0 var(--bird-beak), 9em 3em 0 var(--bird-beak),
    6em 3em 0 var(--bird-body), 7em 3em 0 var(--bird-body), 8em 3em 0 var(--bird-dark),
    /* Diagonal Body */
    5em 4em 0 var(--bird-body), 6em 4em 0 var(--bird-body), 7em 4em 0 var(--bird-body), 8em 4em 0 var(--bird-belly),
    4em 5em 0 var(--bird-body), 5em 5em 0 var(--bird-body), 6em 5em 0 var(--bird-body), 7em 5em 0 var(--bird-belly),
    3em 6em 0 var(--bird-body), 4em 6em 0 var(--bird-body), 5em 6em 0 var(--bird-belly), 6em 6em 0 var(--bird-belly),
    2em 7em 0 var(--bird-body), 3em 7em 0 var(--bird-body), 4em 7em 0 var(--bird-belly),
    /* Tail */
    1em 8em 0 var(--bird-dark), 2em 8em 0 var(--bird-dark),
    0em 9em 0 var(--bird-dark), 1em 9em 0 var(--bird-dark);
}

@keyframes bird-flap-ne {
  0%, 100% {
    box-shadow:
      3em 1em 0 var(--bird-dark), 4em 1em 0 var(--bird-dark),
      3em 2em 0 var(--bird-light), 4em 2em 0 var(--bird-light), 5em 2em 0 var(--bird-light),
      4em 3em 0 var(--bird-body), 5em 3em 0 var(--bird-body);
  }
  50% {
    box-shadow:
      5em 6em 0 var(--bird-light), 6em 6em 0 var(--bird-light),
      6em 7em 0 var(--bird-body), 7em 7em 0 var(--bird-body),
      7em 8em 0 var(--bird-dark), 8em 8em 0 var(--bird-dark);
  }
}

/* --------------------------------------------------------------------------
   3. SE / SW (Diagonal Down-Right / Down-Left)
   -------------------------------------------------------------------------- */
.bird-cursor[data-state="fly"][data-dir="se"] .bird-sprite::before,
.bird-cursor[data-state="fly"][data-dir="sw"] .bird-sprite::before {
  box-shadow:
    /* Tail */
    1em 2em 0 var(--bird-dark), 2em 2em 0 var(--bird-dark),
    2em 3em 0 var(--bird-dark),
    /* Diagonal Body */
    3em 3em 0 var(--bird-body), 4em 3em 0 var(--bird-body),
    4em 4em 0 var(--bird-body), 5em 4em 0 var(--bird-body), 6em 4em 0 var(--bird-body),
    5em 5em 0 var(--bird-body), 6em 5em 0 var(--bird-body), 7em 5em 0 var(--bird-belly),
    /* Head & Beak */
    7em 5em 0 var(--bird-body), 8em 5em 0 var(--bird-body),
    6em 6em 0 var(--bird-body), 7em 6em 0 var(--bird-body), 8em 6em 0 var(--bird-dark), 9em 6em 0 var(--bird-body),
    6em 7em 0 var(--bird-belly), 7em 7em 0 var(--bird-belly), 8em 7em 0 var(--bird-belly),
    9em 7em 0 var(--bird-beak), 10em 7em 0 var(--bird-beak), 9em 8em 0 var(--bird-beak);
}

@keyframes bird-flap-se {
  0%, 100% {
    box-shadow:
      5em 1em 0 var(--bird-dark), 6em 1em 0 var(--bird-dark),
      4em 2em 0 var(--bird-light), 5em 2em 0 var(--bird-light), 6em 2em 0 var(--bird-light),
      4em 3em 0 var(--bird-body), 5em 3em 0 var(--bird-body);
  }
  50% {
    box-shadow:
      4em 6em 0 var(--bird-light), 5em 6em 0 var(--bird-light),
      4em 7em 0 var(--bird-body), 5em 7em 0 var(--bird-body),
      5em 8em 0 var(--bird-dark), 6em 8em 0 var(--bird-dark);
  }
}

/* --------------------------------------------------------------------------
   4. N (Flying Straight Up)
   -------------------------------------------------------------------------- */
.bird-cursor[data-state="fly"][data-dir="n"] .bird-sprite::before {
  box-shadow:
    /* Beak */
    5em 1em 0 var(--bird-beak), 6em 1em 0 var(--bird-beak),
    /* Head */
    5em 2em 0 var(--bird-body), 6em 2em 0 var(--bird-body),
    4em 3em 0 var(--bird-body), 5em 3em 0 var(--bird-body), 6em 3em 0 var(--bird-body), 7em 3em 0 var(--bird-body),
    /* Back */
    4em 4em 0 var(--bird-body), 5em 4em 0 var(--bird-light), 6em 4em 0 var(--bird-light), 7em 4em 0 var(--bird-body),
    4em 5em 0 var(--bird-body), 5em 5em 0 var(--bird-body), 6em 5em 0 var(--bird-body), 7em 5em 0 var(--bird-body),
    5em 6em 0 var(--bird-body), 6em 6em 0 var(--bird-body),
    5em 7em 0 var(--bird-light), 6em 7em 0 var(--bird-light),
    /* Tail */
    4em 8em 0 var(--bird-dark), 5em 8em 0 var(--bird-dark), 6em 8em 0 var(--bird-dark), 7em 8em 0 var(--bird-dark),
    4em 9em 0 var(--bird-dark), 7em 9em 0 var(--bird-dark);
}

@keyframes bird-flap-n {
  0%, 100% {
    box-shadow:
      1em 3em 0 var(--bird-light), 2em 3em 0 var(--bird-light), 3em 3em 0 var(--bird-light),
      8em 3em 0 var(--bird-light), 9em 3em 0 var(--bird-light), 10em 3em 0 var(--bird-light),
      0em 4em 0 var(--bird-dark), 1em 4em 0 var(--bird-dark), 2em 4em 0 var(--bird-body), 3em 4em 0 var(--bird-body),
      8em 4em 0 var(--bird-body), 9em 4em 0 var(--bird-body), 10em 4em 0 var(--bird-dark), 11em 4em 0 var(--bird-dark);
  }
  50% {
    box-shadow:
      2em 5em 0 var(--bird-light), 3em 5em 0 var(--bird-light),
      8em 5em 0 var(--bird-light), 9em 5em 0 var(--bird-light),
      1em 6em 0 var(--bird-dark), 2em 6em 0 var(--bird-dark), 3em 6em 0 var(--bird-body),
      8em 6em 0 var(--bird-body), 9em 6em 0 var(--bird-dark), 10em 6em 0 var(--bird-dark);
  }
}

/* --------------------------------------------------------------------------
   5. S (Flying Straight Down)
   -------------------------------------------------------------------------- */
.bird-cursor[data-state="fly"][data-dir="s"] .bird-sprite::before {
  box-shadow:
    /* Tail peeking behind */
    5em 2em 0 var(--bird-dark), 6em 2em 0 var(--bird-dark),
    /* Head & Eyes */
    5em 3em 0 var(--bird-body), 6em 3em 0 var(--bird-body),
    4em 4em 0 var(--bird-body), 5em 4em 0 var(--bird-body), 6em 4em 0 var(--bird-body), 7em 4em 0 var(--bird-body),
    4em 5em 0 var(--bird-dark), 5em 5em 0 var(--bird-body), 6em 5em 0 var(--bird-body), 7em 5em 0 var(--bird-dark),
    /* Beak */
    5em 6em 0 var(--bird-beak), 6em 6em 0 var(--bird-beak),
    /* Belly */
    4em 7em 0 var(--bird-belly), 5em 7em 0 var(--bird-belly), 6em 7em 0 var(--bird-belly), 7em 7em 0 var(--bird-belly),
    4em 8em 0 var(--bird-belly), 5em 8em 0 var(--bird-belly), 6em 8em 0 var(--bird-belly), 7em 8em 0 var(--bird-belly);
}

@keyframes bird-flap-s {
  0%, 100% {
    box-shadow:
      1em 2em 0 var(--bird-dark), 2em 2em 0 var(--bird-dark),
      9em 2em 0 var(--bird-dark), 10em 2em 0 var(--bird-dark),
      2em 3em 0 var(--bird-light), 3em 3em 0 var(--bird-light),
      8em 3em 0 var(--bird-light), 9em 3em 0 var(--bird-light),
      3em 4em 0 var(--bird-body), 8em 4em 0 var(--bird-body);
  }
  50% {
    box-shadow:
      2em 5em 0 var(--bird-light), 3em 5em 0 var(--bird-light),
      8em 5em 0 var(--bird-light), 9em 5em 0 var(--bird-light),
      1em 6em 0 var(--bird-dark), 2em 6em 0 var(--bird-dark), 3em 6em 0 var(--bird-body),
      8em 6em 0 var(--bird-body), 9em 6em 0 var(--bird-dark), 10em 6em 0 var(--bird-dark);
  }
}
    `);
// Apply the stylesheet to a document
document.adoptedStyleSheets.push(sheet);

(() => {
    const DIRS = ["e", "se", "s", "sw", "w", "nw", "n", "ne"];
    const el = document.createElement("div");
    el.className = "bird-cursor";
    el.dataset.dir = "e";
    el.dataset.state = "fly";
    el.innerHTML = '<div class="bird-sprite"></div>';
    document.body.appendChild(el);
  
    let tx = innerWidth / 2, ty = innerHeight / 2;
    let x = tx, y = ty - 40, vx = 0, vy = 0;
    let state = "fly", dir = "e", facing = "e";
    let lastMove = 0, fallUntil = 0, visible = false;
  
    const onPointer = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      lastMove = performance.now();
      if (!visible) {
        visible = true;
        el.style.opacity = "1";
      }
    };
  
    addEventListener("pointerdown", onPointer, { passive: true });
    addEventListener("pointermove", onPointer, { passive: true });
    addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });
  
    const setAttr = (nextState, nextDir) => {
      if (state !== nextState) el.dataset.state = state = nextState;
      if (dir !== nextDir) el.dataset.dir = dir = nextDir;
    };
  
    const tick = (now) => {
      const px = tx, py = ty - 12; // perch slightly above cursor tip
      const dx = px - x, dy = py - y;
      const dist = Math.hypot(dx, dy);
  
      if (state === "perch") {
        if (dist > 6) {
          vy = 0.6;
          fallUntil = now + 240;
          setAttr("fall", facing);
        }
      } else if (state === "fall") {
        vy += 0.34;
        x += vx;
        y += vy;
        if (now >= fallUntil) {
          vy = -2.6; // catch itself with a wingbeat
          setAttr("fly", facing);
        }
      } else {
        // Flap-and-glide speed cycle (independent of distance), tapering in to land
        const beat = Math.sin(now * 0.0055);
        const cruise = 7.2 + beat * 2.4;
        const approach = Math.min(1, dist / 95);
        const targetSpeed = dist < 95 ? Math.min(cruise, Math.max(1.2, dist * 0.095)) : cruise;
        const nx = dist > 0.001 ? dx / dist : 0;
        const ny = dist > 0.001 ? dy / dist : 0;
  
        // Wide lateral swoop + vertical lift arc so it never flies on a straight rail
        const sway = Math.sin(now * 0.0024) * 3.8 * approach;
        const lift = -Math.cos(now * 0.0055) * 1.8 * approach;
  
        const dvx = nx * targetSpeed - ny * sway;
        const dvy = ny * targetSpeed + nx * sway + lift;
  
        // Steering factor = momentum, wider turns, smooth accel/decel
        vx += (dvx - vx) * 0.048;
        vy += (dvy - vy) * 0.048;
        x += vx;
        y += vy;
  
        const speed = Math.hypot(vx, vy);
        if (speed > 0.25) {
          if (speed > 1.6 && Math.abs(vx) > 0.4) facing = vx >= 0 ? "e" : "w";
          const idx = Math.round(Math.atan2(vy, vx) / (Math.PI / 4)) & 7;
          setAttr("fly", DIRS[idx]);
        }
  
        if (now - lastMove > 140 && dist < 10 && speed < 1.5) {
          x = px; y = py; vx = 0; vy = 0;
          setAttr("perch", facing);
        }
      }
  
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      requestAnimationFrame(tick);
    };
  
    el.style.opacity = "0";
    requestAnimationFrame(tick);
})();}, 500)