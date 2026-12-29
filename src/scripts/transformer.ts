/**
 * The hero centrepiece: a real client's old website dissolving into the
 * relaunch we built. Pairs are screenshots chosen with the switcher below it.
 *
 * Progressive enhancement in three stages so the wow never costs the page:
 *   1. Canvas 2D composite paints immediately (works everywhere, no deps).
 *   2. Three.js loads lazily once the hero is visible and the browser is idle,
 *      then upgrades to a shader morph with noise dissolve + chromatic seam.
 *   3. prefers-reduced-motion stops at stage 1 with a static 50/50 split.
 *
 * Interaction: on load the seam slides from the middle to the left (new site
 *   covers the old) and stops; after that only drag or arrow keys move it.
 */

/* Backing resolution. Kept modest on purpose: the composite is redrawn every
   frame, and 2400×1350 costs enough main-thread time on throttled CPUs to
   delay first paint. CSS scales this up; the art is vector-ish so it holds. */
const W = 1600;
const H = 900;

/* A pointer resting on the stage pauses the opening sweep; once it has left
   for this long, the sweep finishes. It never resumes after the visitor has
   moved the seam themselves — from then on the split is theirs. */
const RESUME_DELAY_MS = 1200;

interface Options {
  /** WebGL target — must never receive a 2D context */
  canvas: HTMLCanvasElement;
  /** 2D layer painted on top until WebGL takes over */
  fallback: HTMLCanvasElement;
  frame: HTMLElement;
  slider: HTMLInputElement;
}

/** A real before/after pair: screenshots of the old and the new home page. */
export type Pair = { before: CanvasImageSource; after: CanvasImageSource };

export interface TransformerHandle {
  /** Swap what the stage compares. Safe to call before the stage has started. */
  setPair(pair: Pair): void;
}

export function initTransformer(options: Options): TransformerHandle {
  // Calls that arrive before run() has built the stage are kept and replayed.
  let apply: ((pair: Pair) => void) | null = null;
  let pending: Pair | undefined;

  // Draw as soon as the page has loaded — never gated on scrolling into view.
  // The frame is often below the fold at common viewport heights, and an
  // uninitialised frame is just a black rectangle where the centrepiece
  // should be. First paint is still protected by waiting for `load`; the
  // animation loop and the WebGL upgrade are what get deferred, inside run().
  const start = () =>
    requestAnimationFrame(() => {
      apply = run(options);
      if (pending !== undefined) apply(pending);
    });

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });

  return {
    setPair(pair) {
      if (apply) apply(pair);
      else pending = pair;
    },
  };
}

function run({ canvas, fallback, frame, slider }: Options): (pair: Pair) => void {
  // Until the first pair has decoded, both sides are the frame's own dark
  // surface, so the stage never flashes white or shows a broken image.
  const blank = document.createElement('canvas');
  blank.width = W;
  blank.height = H;
  const bctx = blank.getContext('2d');
  if (bctx) {
    bctx.fillStyle = '#0b0a0c';
    bctx.fillRect(0, 0, W, H);
  }
  let before: CanvasImageSource = blank;
  let after: CanvasImageSource = blank;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // One opening move: the stage starts half old, half new, then slowly
  // slides the seam left until the new site covers the old one — and stops.
  // After that it never moves on its own; the visitor plays with it.
  const START = 0.5;
  const NEW_SIDE = 0.06;
  const REVEAL_S = 3.6;
  let split = START;
  let target = split;
  let auto = !reduced;
  let pointerActive = false;
  /** The visitor has moved the seam; the sweep stays off until the pair changes. */
  let touched = false;
  /** Seconds of *visible* sweep: the clock stands still off-screen and while
      scrolling, so the move plays when someone is actually looking. */
  let clock = 0;

  const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  const sweepTarget = (c: number) => START + (NEW_SIDE - START) * easeInOut(Math.min(1, c / REVEAL_S));
  let webgl: {
    render: (s: number) => void;
    swap: (a: CanvasImageSource, b: CanvasImageSource) => void;
    dispose: () => void;
  } | null = null;

  const ctx2d = fallback.getContext('2d');

  function paint2d(s: number) {
    if (!ctx2d) return;
    const x = Math.round(W * s);
    ctx2d.clearRect(0, 0, W, H);
    ctx2d.drawImage(before, 0, 0, W, H);
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(x, 0, W - x, H);
    ctx2d.clip();
    ctx2d.drawImage(after, 0, 0, W, H);
    ctx2d.restore();

    const sg = ctx2d.createLinearGradient(x - 90, 0, x + 90, 0);
    sg.addColorStop(0, 'rgba(255,61,119,0)');
    sg.addColorStop(0.5, 'rgba(255,61,119,0.5)');
    sg.addColorStop(1, 'rgba(255,61,119,0)');
    ctx2d.fillStyle = sg;
    ctx2d.fillRect(x - 90, 0, 180, H);
    ctx2d.fillStyle = '#ff3d77';
    ctx2d.fillRect(x - 3, 0, 6, H);
  }

  paint2d(split);

  // ---- interaction ------------------------------------------------
  /** With reduced motion there is no animation loop, so repaint on the spot. */
  function applyIfStatic() {
    if (!reduced) return;
    split = target;
    paint2d(split);
  }

  function setFromClientX(clientX: number) {
    const r = frame.getBoundingClientRect();
    const v = (clientX - r.left) / r.width;
    target = Math.max(0.03, Math.min(0.97, v));
    slider.value = String(Math.round(target * 100));
    applyIfStatic();
  }

  let resumeTimer: number | undefined;
  /** A mouse or pen is inside the frame. */
  let hovering = false;

  function cancelResume() {
    if (resumeTimer === undefined) return;
    clearTimeout(resumeTimer);
    resumeTimer = undefined;
  }

  /** Let an interrupted opening sweep finish — unless the visitor took over. */
  function scheduleResume() {
    if (reduced || touched || clock >= REVEAL_S) return;
    cancelResume();
    resumeTimer = window.setTimeout(() => {
      resumeTimer = undefined;
      // Still here after all: leaving or blurring will schedule it again.
      if (hovering || touched || document.activeElement === slider) return;
      auto = true;
    }, RESUME_DELAY_MS);
  }

  /** Mouse and pen hover; touch does not. Only hovering pointers can use
      enter/leave to say whether the visitor is still here — a lifted finger
      always fires `pointerleave`, which means nothing. */
  const hovers = (type: string) => type === 'mouse' || type === 'pen';

  // Before/After labels are buttons: each slides the seam fully to its side.
  // Their presses must not start a drag on the frame underneath.
  frame.querySelectorAll<HTMLButtonElement>('[data-reveal]').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => e.stopPropagation());
    btn.addEventListener('click', () => {
      touched = true;
      auto = false;
      cancelResume();
      // Seam right = the old site fills the frame; seam left = the new one.
      target = btn.dataset.reveal === 'before' ? 0.97 : 0.03;
      slider.value = String(Math.round(target * 100));
      applyIfStatic();
    });
  });

  frame.addEventListener('pointerdown', (e: PointerEvent) => {
    pointerActive = true;
    touched = true;
    auto = false;
    cancelResume();
    setFromClientX(e.clientX);
    // Throws InvalidPointerId if the pointer is already gone (fast tap, or a
    // gesture the browser claimed). The window listeners below are what
    // actually guarantee the drag ends, so failing here is survivable.
    try {
      frame.setPointerCapture(e.pointerId);
    } catch {
      /* no capture: dragging past the frame edge just stops updating */
    }
  });

  frame.addEventListener('pointermove', (e: PointerEvent) => {
    if (pointerActive) setFromClientX(e.clientX);
  });

  const release = (e: PointerEvent) => {
    // Guard so a tap anywhere else on the page cannot restart the sweep.
    if (!pointerActive) return;
    pointerActive = false;
    // Touch has no hover to hold the split, so start the countdown here.
    if (!hovers(e.pointerType)) scheduleResume();
  };
  // On window, not the frame: if `setPointerCapture` threw, a release outside
  // the frame never reaches it and the divider would stay glued to the cursor.
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  frame.addEventListener('pointerenter', (e: PointerEvent) => {
    if (!hovers(e.pointerType)) return;
    hovering = true;
    auto = false;
    cancelResume();
  });
  frame.addEventListener('pointerleave', (e: PointerEvent) => {
    // Only a hovering pointer leaving means the visitor has moved on; a touch
    // release is handled above.
    if (!hovers(e.pointerType)) return;
    hovering = false;
    if (pointerActive) return;
    scheduleResume();
  });

  // Keyboard + assistive tech drive the same value through a real range input
  slider.addEventListener('input', () => {
    touched = true;
    auto = false;
    cancelResume();
    target = Number(slider.value) / 100;
    applyIfStatic();
  });

  // Focus is the keyboard's "hover": a focused range input that keeps moving
  // on its own floods screen readers with value changes.
  slider.addEventListener('focus', () => {
    auto = false;
    cancelResume();
  });
  slider.addEventListener('blur', () => {
    if (!pointerActive) scheduleResume();
  });

  // ---- loop --------------------------------------------------------
  // Animate only while the hero is on screen — no background CPU burn. The
  // margin starts it just before it scrolls in, so it is never caught static.
  let onScreen = false;
  const visIo = new IntersectionObserver(
    (entries) => {
      for (const e of entries) onScreen = e.isIntersecting;
    },
    { rootMargin: '200px' }
  );
  visIo.observe(frame);

  // Hold the stage still while the page is being scrolled: the frame is moving
  // off-screen anyway, and rendering it competed with the scroll itself for
  // every frame. It picks up again ~140ms after the last scroll event.
  let scrollingUntil = 0;
  window.addEventListener(
    'scroll',
    () => {
      scrollingUntil = performance.now() + 140;
    },
    { passive: true }
  );

  if (!reduced) {
    let last = performance.now();
    const tick = () => {
      const now = performance.now();
      if (!onScreen || now < scrollingUntil) {
        last = now;
        requestAnimationFrame(tick);
        return;
      }
      if (auto) {
        clock += Math.min(now - last, 50) / 1000;
        target = sweepTarget(clock);
        if (clock >= REVEAL_S) auto = false;
        slider.value = String(Math.round(Math.max(0.03, Math.min(0.97, target)) * 100));
      }
      last = now;
      split += (target - split) * 0.1;

      if (webgl) webgl.render(split);
      else paint2d(split);

      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // ---- switching pairs ----------------------------------------------
  function setPair(pair: Pair) {
    before = pair.before;
    after = pair.after;
    webgl?.swap(before, after);
    if (reduced) {
      paint2d(split);
      return;
    }
    // Replay the opening move so every pair is seen morphing.
    cancelResume();
    split = target = START;
    slider.value = String(START * 100);
    touched = false;
    clock = 0;
    auto = true;
    if (!webgl) paint2d(split);
  }

  // ---- stage 2: upgrade to WebGL -----------------------------------
  if (reduced) return setPair;

  const upgrade = async () => {
    try {
      const THREE = await import('three');

      // Bail out cleanly if WebGL is unavailable rather than logging errors
      const probe = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
      if (!probe) return;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        context: probe as WebGL2RenderingContext,
        antialias: false,
        alpha: false,
        powerPreference: 'low-power',
      });
      // 1×, not devicePixelRatio: the textures are 1600×900, so a 2× buffer
      // (3200×1800) quadruples fragment work for no visible gain — and that
      // work competed with page scrolling.
      renderer.setPixelRatio(1);
      renderer.setSize(W, H, false);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0, 1);

      const makeTex = (src: CanvasImageSource) => {
        const t = new THREE.Texture(src as TexImageSource);
        // Deliberately not tagged sRGB: the GPU would decode the texture to
        // linear, and this shader writes straight to the canvas without
        // encoding back, which showed every client's colours far too dark.
        // Untagged, it blends in display space, like the 2D composite.
        t.minFilter = THREE.LinearFilter;
        t.generateMipmaps = false;
        t.needsUpdate = true;
        return t;
      };
      // Read `before`/`after` now, not at import time: a pair chosen while
      // Three.js was still loading must be the one the shader starts with.
      let texA = makeTex(before);
      let texB = makeTex(after);

      const material = new THREE.ShaderMaterial({
        uniforms: {
          uA: { value: texA },
          uB: { value: texB },
          uSplit: { value: split },
          uTime: { value: 0 },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          precision highp float;
          varying vec2 vUv;
          uniform sampler2D uA;
          uniform sampler2D uB;
          uniform float uSplit;
          uniform float uTime;

          // cheap value noise
          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
          }

          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }

          void main() {
            // ragged dissolve edge instead of a hard wipe
            float n = noise(vUv * vec2(9.0, 5.0) + uTime * 0.06);
            float edge = uSplit + (n - 0.5) * 0.055;
            float d = vUv.x - edge;

            // width of the transition band
            float band = 0.045;
            float m = smoothstep(-band, band, d);

            // pixels near the seam get pulled and colour-split
            float pull = exp(-abs(d) * 26.0);
            vec2 uvA = vUv + vec2(pull * 0.02, 0.0);
            vec2 uvB = vUv - vec2(pull * 0.02, 0.0);

            vec3 a = texture2D(uA, uvA).rgb;
            vec3 b;
            b.r = texture2D(uB, uvB + vec2(pull * 0.006, 0.0)).r;
            b.g = texture2D(uB, uvB).g;
            b.b = texture2D(uB, uvB - vec2(pull * 0.006, 0.0)).b;

            vec3 col = mix(a, b, m);

            // magenta glow along the seam
            float glow = exp(-abs(d) * 38.0);
            col += vec3(1.0, 0.24, 0.47) * glow * 0.55;

            gl_FragColor = vec4(col, 1.0);
          }
        `,
      });

      const quad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
      scene.add(quad);

      webgl = {
        render(s: number) {
          material.uniforms.uSplit.value = s;
          material.uniforms.uTime.value = performance.now() / 1000;
          renderer.render(scene, camera);
        },
        swap(a: CanvasImageSource, b: CanvasImageSource) {
          texA.dispose();
          texB.dispose();
          texA = makeTex(a);
          texB = makeTex(b);
          material.uniforms.uA.value = texA;
          material.uniforms.uB.value = texB;
        },
        dispose() {
          material.dispose();
          quad.geometry.dispose();
          texA.dispose();
          texB.dispose();
          renderer.dispose();
        },
      };

      // Paint one WebGL frame before revealing it, so no blank flash
      webgl.render(split);
      frame.classList.add('transformer__frame--gl');

      // Drop the reference as well as the GPU resources: with bfcache the page
      // can come back and the loop would otherwise render into a dead context.
      window.addEventListener('pagehide', () => {
        webgl?.dispose();
        webgl = null;
        frame.classList.remove('transformer__frame--gl');
      });

      // A lost context (GPU reset, eviction on mobile) makes render() a no-op;
      // hand the frame back to the 2D layer instead of leaving it blank.
      canvas.addEventListener('webglcontextlost', () => {
        webgl = null;
        frame.classList.remove('transformer__frame--gl');
      });
    } catch {
      // WebGL unavailable or chunk failed — canvas 2D keeps running
      webgl = null;
    }
  };

  // Upgrade to WebGL once the browser is idle and the hero is actually near
  // the viewport — no point compiling shaders for a frame nobody will see.
  const idle =
    (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback ??
    ((cb: () => void) => setTimeout(cb, 900));

  const upgradeIo = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      upgradeIo.disconnect();
      idle(() => void upgrade());
    },
    { rootMargin: '200px' }
  );
  upgradeIo.observe(frame);

  return setPair;
}
