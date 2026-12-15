<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";

/**
 * MASTER SCROLL TIMING CONSTANTS (0.00 -> 1.00)
 * Tune these ranges to adjust when each stage starts and finishes.
 */
const TIMING = {
  // 1. Center badge + Heading (0.00 - 0.30)
  badge: { start: 0.0, end: 0.05 },
  heading: { start: 0.0, end: 0.3 },

  // 2. Center description (0.25 - 0.50)
  description: { start: 0.25, end: 0.5 },

  // 3. Vue right column (0.50 - 0.75)
  vueOutlineDraw: { start: 0.5, end: 0.6 },
  vueFlicker: { start: 0.6, end: 0.68 },
  vueIgnite: { start: 0.68, end: 0.73 },
  vueCopy: { start: 0.7, end: 0.75 },

  // 4. Rust left column (0.75 - 1.00)
  rustFracturedFade: { start: 0.75, end: 0.78 },
  rustAssemble: { start: 0.76, end: 0.95 },
  rustSeamHeal: { start: 0.92, end: 0.97 },
  rustGlow: { start: 0.9, end: 0.99 },
  rustEmbers: { start: 0.88, end: 1.0 },
  rustCopy: { start: 0.93, end: 1.0 },
};

const HEADING_WORDS = "Built for efficiency, speed, and reliability.".split(" ");
const DESCRIPTION_WORDS =
  "Ikazuchi combines native Rust file I/O with a lightweight Vue interface so code analysis and transformation stay fast, consistent, and entirely local.".split(
    " ",
  );

/**
 * 12 seamless clipPath polygons partitioning [-10, 110] x [-10, 110]
 * around the 100x100 Rust gear viewBox (6 inner wedges + 6 outer sectors).
 * Every shard ends at identity (tx: 0, ty: 0, rot: 0, scale: 1, opacity: 1).
 */
const RUST_SHARDS = [
  // Inner 6 shards meeting at (48, 50)
  {
    id: "ikz-rust-shard-0",
    points: "48,50 48,28 68,36",
    tx: 8,
    ty: -34,
    rot: -26,
    scale: 0.82,
    startOpacity: 0.26,
    delay: 0.0,
  },
  {
    id: "ikz-rust-shard-1",
    points: "48,50 68,36 66,62",
    tx: 38,
    ty: 6,
    rot: 34,
    scale: 0.78,
    startOpacity: 0.22,
    delay: 0.05,
  },
  {
    id: "ikz-rust-shard-2",
    points: "48,50 66,62 44,68",
    tx: 14,
    ty: 38,
    rot: -32,
    scale: 0.84,
    startOpacity: 0.24,
    delay: 0.1,
  },
  {
    id: "ikz-rust-shard-3",
    points: "48,50 44,68 30,52",
    tx: -28,
    ty: 32,
    rot: 28,
    scale: 0.8,
    startOpacity: 0.25,
    delay: 0.04,
  },
  {
    id: "ikz-rust-shard-4",
    points: "48,50 30,52 34,32",
    tx: -40,
    ty: -6,
    rot: -38,
    scale: 0.76,
    startOpacity: 0.22,
    delay: 0.12,
  },
  {
    id: "ikz-rust-shard-5",
    points: "48,50 34,32 48,28",
    tx: -16,
    ty: -38,
    rot: 24,
    scale: 0.85,
    startOpacity: 0.26,
    delay: 0.07,
  },
  // Outer 6 shards tiling out to [-10, 110]
  {
    id: "ikz-rust-shard-6",
    points: "48,28 50,-10 110,-10 110,22 68,36",
    tx: 46,
    ty: -44,
    rot: 42,
    scale: 0.72,
    startOpacity: 0.18,
    delay: 0.14,
  },
  {
    id: "ikz-rust-shard-7",
    points: "68,36 110,22 110,78 66,62",
    tx: 56,
    ty: 8,
    rot: -44,
    scale: 0.74,
    startOpacity: 0.2,
    delay: 0.09,
  },
  {
    id: "ikz-rust-shard-8",
    points: "66,62 110,78 110,110 40,110 44,68",
    tx: 44,
    ty: 48,
    rot: 36,
    scale: 0.72,
    startOpacity: 0.18,
    delay: 0.16,
  },
  {
    id: "ikz-rust-shard-9",
    points: "44,68 40,110 -10,110 -10,56 30,52",
    tx: -42,
    ty: 46,
    rot: -40,
    scale: 0.75,
    startOpacity: 0.2,
    delay: 0.11,
  },
  {
    id: "ikz-rust-shard-10",
    points: "30,52 -10,56 -10,10 34,32",
    tx: -56,
    ty: -8,
    rot: 46,
    scale: 0.72,
    startOpacity: 0.18,
    delay: 0.18,
  },
  {
    id: "ikz-rust-shard-11",
    points: "34,32 -10,10 -10,-10 50,-10 48,28",
    tx: -44,
    ty: -46,
    rot: -34,
    scale: 0.76,
    startOpacity: 0.2,
    delay: 0.06,
  },
];

// Deterministic ember sparks emitted near Rust assembly completion
const RUST_EMBERS = [
  { x0: 44, y0: 42, x1: 22, y1: 14, size: 3.0, color: "#FACC15", start: 0.0, end: 0.65 },
  { x0: 58, y0: 36, x1: 84, y1: 12, size: 2.6, color: "#F74C00", start: 0.08, end: 0.72 },
  { x0: 66, y0: 54, x1: 94, y1: 58, size: 2.8, color: "#F59E0B", start: 0.15, end: 0.8 },
  { x0: 52, y0: 66, x1: 68, y1: 92, size: 2.4, color: "#FACC15", start: 0.22, end: 0.88 },
  { x0: 38, y0: 64, x1: 16, y1: 88, size: 2.8, color: "#F74C00", start: 0.12, end: 0.78 },
  { x0: 32, y0: 46, x1: 6, y1: 38, size: 2.5, color: "#F59E0B", start: 0.28, end: 0.92 },
  { x0: 50, y0: 32, x1: 48, y1: 4, size: 2.2, color: "#FDBA74", start: 0.35, end: 0.96 },
  { x0: 62, y0: 44, x1: 90, y1: 30, size: 2.4, color: "#FACC15", start: 0.4, end: 1.0 },
];

const sectionRef = ref(null);
const scrollP = ref(0);
const isReducedMotion = ref(false);

let rafId = null;
let mediaQuery = null;

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function seg(p, start, end) {
  if (end <= start) return p >= end ? 1 : 0;
  return clamp((p - start) / (end - start), 0, 1);
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function computeNeonFlicker(t) {
  if (t <= 0 || t >= 1) return 1;
  const harmonic =
    0.52 +
    0.34 * Math.sin(t * Math.PI * 11) +
    0.22 * Math.sin(t * Math.PI * 23 + 0.9);
  const blackoutA = t > 0.38 && t < 0.48 ? 0.12 : 1;
  const blackoutB = t > 0.7 && t < 0.78 ? 0.18 : 1;
  return clamp((harmonic * 0.82 + 0.26) * blackoutA * blackoutB, 0.08, 1);
}

// Effective progress locks at 1 when reduced motion is preferred
const effectiveP = computed(() => (isReducedMotion.value ? 1 : scrollP.value));

// 1. Center Badge & Heading (0.00 - 0.30)
const badgeStyle = computed(() => {
  const t = easeOutCubic(
    seg(effectiveP.value, TIMING.badge.start, TIMING.badge.end),
  );
  return {
    opacity: t.toFixed(3),
    transform: `translate3d(0, ${((1 - t) * 10).toFixed(2)}px, 0)`,
  };
});

const headingWordStyles = computed(() => {
  const segmentProgress = seg(
    effectiveP.value,
    TIMING.heading.start,
    TIMING.heading.end,
  );
  const count = HEADING_WORDS.length;
  const windowWidth = 0.36;

  return HEADING_WORDS.map((_, idx) => {
    const wordStart = (idx / Math.max(count - 1, 1)) * (1 - windowWidth);
    const local = easeOutCubic(
      seg(segmentProgress, wordStart, wordStart + windowWidth),
    );
    return {
      opacity: local.toFixed(3),
      transform: `translate3d(0, ${((1 - local) * 14).toFixed(2)}px, 0)`,
      filter: `blur(${((1 - local) * 8).toFixed(2)}px)`,
    };
  });
});

// 2. Center Description (0.25 - 0.50) — GPU opacity ramp simulating zinc-700 -> zinc-300
const descriptionWordStyles = computed(() => {
  const segmentProgress = seg(
    effectiveP.value,
    TIMING.description.start,
    TIMING.description.end,
  );
  const count = DESCRIPTION_WORDS.length;
  const windowWidth = 0.2;

  return DESCRIPTION_WORDS.map((_, idx) => {
    const wordStart = (idx / Math.max(count - 1, 1)) * (1 - windowWidth);
    const local = easeOutCubic(
      seg(segmentProgress, wordStart, wordStart + windowWidth),
    );
    const opacity = lerp(0.24, 1, local);
    return {
      opacity: opacity.toFixed(3),
      transform: `translate3d(0, ${((1 - local) * 4).toFixed(2)}px, 0)`,
    };
  });
});

// 3. Vue Right Column (0.50 - 0.75)
const vueState = computed(() => {
  const p = effectiveP.value;
  const drawT = easeInOutCubic(
    seg(p, TIMING.vueOutlineDraw.start, TIMING.vueOutlineDraw.end),
  );
  const entryFade = easeOutCubic(
    seg(p, TIMING.vueOutlineDraw.start, TIMING.vueOutlineDraw.start + 0.025),
  );
  const flickerT = seg(p, TIMING.vueFlicker.start, TIMING.vueFlicker.end);
  const igniteT = easeOutCubic(
    seg(p, TIMING.vueIgnite.start, TIMING.vueIgnite.end),
  );
  const copyT = easeOutCubic(seg(p, TIMING.vueCopy.start, TIMING.vueCopy.end));

  const inFlicker =
    p >= TIMING.vueFlicker.start && p < TIMING.vueFlicker.end;
  const flickerOpacity = inFlicker ? computeNeonFlicker(flickerT) : 1;

  const strokeOffset = 1 - drawT;
  const strokeOpacity =
    p < TIMING.vueOutlineDraw.start
      ? 0
      : clamp(entryFade * flickerOpacity * (1 - igniteT * 0.92), 0, 1);

  const fillOpacity = igniteT;
  const logoScale = lerp(0.95, 1, igniteT);
  const glowOpacity = igniteT * 0.75 + (inFlicker ? flickerOpacity * 0.14 : 0);

  return {
    strokeOffset: strokeOffset.toFixed(4),
    strokeOpacity: strokeOpacity.toFixed(3),
    fillOpacity: fillOpacity.toFixed(3),
    logoTransform: `scale(${logoScale.toFixed(3)})`,
    glowStyle: {
      opacity: glowOpacity.toFixed(3),
      transform: `scale(${lerp(0.82, 1, igniteT).toFixed(3)})`,
    },
    copyStyle: {
      opacity: copyT.toFixed(3),
      transform: `translate3d(0, ${((1 - copyT) * 12).toFixed(2)}px, 0)`,
    },
  };
});

// 4. Rust Left Column (0.75 - 1.00)
const rustState = computed(() => {
  const p = effectiveP.value;
  const baseFade = easeOutCubic(
    seg(p, TIMING.rustFracturedFade.start, TIMING.rustFracturedFade.end),
  );
  const assembleRaw = seg(
    p,
    TIMING.rustAssemble.start,
    TIMING.rustAssemble.end,
  );
  const seamHeal = easeInOutCubic(
    seg(p, TIMING.rustSeamHeal.start, TIMING.rustSeamHeal.end),
  );
  const glowT = easeOutCubic(seg(p, TIMING.rustGlow.start, TIMING.rustGlow.end));
  const copyT = easeOutCubic(seg(p, TIMING.rustCopy.start, TIMING.rustCopy.end));

  // Crack lines are bright when fractured, fade out completely as shards lock
  const crackOpacity =
    baseFade * (1 - easeInOutCubic(seg(assembleRaw, 0.55, 0.96)));

  const shardStyles = RUST_SHARDS.map((shard) => {
    const localT = easeOutCubic(seg(assembleRaw, shard.delay, 1.0));
    const tx = lerp(shard.tx, 0, localT);
    const ty = lerp(shard.ty, 0, localT);
    const rot = lerp(shard.rot, 0, localT);
    const scale = lerp(shard.scale, 1, localT);
    const opacity = baseFade * lerp(shard.startOpacity, 1, localT);

    return {
      opacity: opacity.toFixed(3),
      transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
    };
  });

  const emberStyles = RUST_EMBERS.map((ember) => {
    const emberWindow = seg(p, TIMING.rustEmbers.start, TIMING.rustEmbers.end);
    const local = easeOutCubic(seg(emberWindow, ember.start, ember.end));
    const x = lerp(ember.x0, ember.x1, local);
    const y = lerp(ember.y0, ember.y1, local);
    const opacity =
      local > 0 && local < 1 ? Math.sin(local * Math.PI) * 0.95 : 0;
    const scale = lerp(0.5, 1.15, Math.sin(local * Math.PI));

    return {
      opacity: opacity.toFixed(3),
      transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`,
    };
  });

  return {
    shardStyles,
    crackOpacity: crackOpacity.toFixed(3),
    masterOpacity: seamHeal.toFixed(3),
    shardsGroupOpacity: (1 - seamHeal * 0.99).toFixed(3),
    emberStyles,
    glowStyle: {
      opacity: (glowT * 0.78).toFixed(3),
      transform: `scale(${lerp(0.75, 1, glowT).toFixed(3)})`,
    },
    copyStyle: {
      opacity: copyT.toFixed(3),
      transform: `translate3d(0, ${((1 - copyT) * 12).toFixed(2)}px, 0)`,
    },
  };
});

function measureScrollProgress() {
  rafId = null;
  const el = sectionRef.value;
  if (!el || isReducedMotion.value) return;

  const rect = el.getBoundingClientRect();
  const scrollableDistance = rect.height - window.innerHeight;
  const nextP =
    scrollableDistance > 0
      ? clamp(-rect.top / scrollableDistance, 0, 1)
      : 0;

  if (Math.abs(nextP - scrollP.value) > 0.0001) {
    scrollP.value = nextP;
  }
  el.style.setProperty("--p", nextP.toFixed(4));
}

function handleScroll() {
  if (isReducedMotion.value || rafId !== null) return;
  rafId = window.requestAnimationFrame(measureScrollProgress);
}

function handleMotionPreferenceChange(event) {
  isReducedMotion.value = event.matches;
  if (event.matches) {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    sectionRef.value?.style.setProperty("--p", "1");
  } else {
    measureScrollProgress();
  }
}

onMounted(() => {
  if (typeof window === "undefined") return;

  mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  isReducedMotion.value = mediaQuery.matches;
  mediaQuery.addEventListener("change", handleMotionPreferenceChange);

  if (isReducedMotion.value) {
    sectionRef.value?.style.setProperty("--p", "1");
  } else {
    measureScrollProgress();
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", handleScroll, { passive: true });
});

onUnmounted(() => {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
  }
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("resize", handleScroll);
  mediaQuery?.removeEventListener("change", handleMotionPreferenceChange);
});
</script>

<template>
  <section
    id="architecture"
    ref="sectionRef"
    aria-labelledby="core-architecture-heading"
    :class="isReducedMotion ? 'h-auto' : 'h-[300vh]'"
    class="relative w-full border-t border-zinc-800 bg-[#09090B] text-white"
  >
    <div
      :class="
        isReducedMotion
          ? 'relative min-h-[540px]'
          : 'sticky top-0 h-screen overflow-hidden'
      "
      class="flex w-full items-stretch bg-[#09090B]"
    >
      <div
        class="grid w-full grid-cols-1 divide-y divide-zinc-800 md:grid-cols-[1fr_1.45fr_1fr] md:divide-x md:divide-y-0"
      >
        <!-- LEFT — RUST (0.75 - 1.00) -->
        <div
          class="relative flex flex-col items-center justify-center overflow-hidden px-5 py-4 text-center md:px-8 md:py-12"
        >
          <!-- Orange radial energy glow -->
          <div
            aria-hidden="true"
            :style="rustState.glowStyle"
            class="rust-glow pointer-events-none absolute inset-0 z-0"
          />

          <!-- Rust Logo (12 seamless clipPath shards + master overlay) -->
          <div
            class="relative z-10 flex h-12 w-12 items-center justify-center md:h-20 md:w-20"
          >
            <svg
              class="h-full w-full overflow-visible text-[#F74C00]"
              viewBox="0 0 100 100"
              role="img"
              aria-label="Rust gear logo"
            >
              <defs>
                <!-- Complete official-style Rust cogwheel + slab-serif R -->
                <g id="ikz-rust-master">
                  <circle
                    cx="50"
                    cy="50"
                    r="43"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="6.5"
                    stroke-dasharray="4.35 5.3"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="6.5"
                  />
                  <circle cx="50" cy="17.5" r="2.2" fill="#09090B" />
                  <circle cx="80.9" cy="40" r="2.2" fill="#09090B" />
                  <circle cx="69.1" cy="76.3" r="2.2" fill="#09090B" />
                  <circle cx="30.9" cy="76.3" r="2.2" fill="#09090B" />
                  <circle cx="19.1" cy="40" r="2.2" fill="#09090B" />
                  <path
                    fill="currentColor"
                    d="M31 33h25.5c9.8 0 15.5 4.8 15.5 12.2 0 5.8-3.4 9.8-9.2 11.4l9.8 11.4H76v5H59.5L49 60.5h-7V68h4v5H31v-5h4V38h-4v-5Zm11 8.2v11.6h13.5c4.2 0 6.5-2.1 6.5-5.8 0-3.7-2.3-5.8-6.5-5.8H42Z"
                  />
                </g>

                <clipPath
                  v-for="shard in RUST_SHARDS"
                  :id="shard.id"
                  :key="shard.id"
                >
                  <polygon :points="shard.points" />
                </clipPath>
              </defs>

              <!-- Fractured assembling shards -->
              <g :style="{ opacity: rustState.shardsGroupOpacity }">
                <g
                  v-for="(shard, idx) in RUST_SHARDS"
                  :key="shard.id"
                  class="rust-shard"
                  :style="rustState.shardStyles[idx]"
                >
                  <use
                    href="#ikz-rust-master"
                    :clip-path="`url(#${shard.id})`"
                  />
                  <polygon
                    :points="shard.points"
                    fill="none"
                    stroke="#FDBA74"
                    stroke-width="0.75"
                    stroke-linejoin="round"
                    :style="{ opacity: rustState.crackOpacity }"
                  />
                </g>
              </g>

              <!-- Seamless final solid logo (eliminates subpixel clip seams at completion) -->
              <use
                href="#ikz-rust-master"
                :style="{ opacity: rustState.masterOpacity }"
              />

              <!-- Deterministic scrub-driven ember sparks -->
              <g aria-hidden="true">
                <circle
                  v-for="(ember, idx) in RUST_EMBERS"
                  :key="idx"
                  cx="0"
                  cy="0"
                  :r="ember.size"
                  :fill="ember.color"
                  class="rust-ember"
                  :style="rustState.emberStyles[idx]"
                />
              </g>
            </svg>
          </div>

          <div :style="rustState.copyStyle" class="relative z-10 mt-2.5 md:mt-5">
            <p
              class="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FB923C] md:text-[11px]"
            >
              POWERED BY RUST
            </p>
            <p
              class="mt-1 max-w-[210px] text-[11px] leading-relaxed text-zinc-400 md:mt-1.5 md:text-xs"
            >
              Memory-safe file reading and deterministic local processing.
            </p>
          </div>
        </div>

        <!-- CENTER — IKAZUCHI (0.00 - 0.50) -->
        <div
          class="relative flex flex-col items-center justify-center bg-[#09090B] px-5 py-5 text-center md:px-10 md:py-12"
        >
          <span
            :style="badgeStyle"
            class="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400"
          >
            CORE ARCHITECTURE
          </span>

          <h2
            id="core-architecture-heading"
            class="mt-3 max-w-lg text-lg font-bold tracking-tight text-white sm:text-2xl md:mt-5 lg:text-3xl lg:leading-[1.18]"
          >
            <span
              v-for="(word, idx) in HEADING_WORDS"
              :key="`h-${idx}`"
              :style="headingWordStyles[idx]"
              class="mr-[0.28em] inline-block will-change-[transform,opacity,filter] last:mr-0"
            >
              {{ word }}
            </span>
          </h2>

          <p
            class="mt-2.5 max-w-md text-xs leading-relaxed text-zinc-300 sm:text-sm md:mt-4"
          >
            <span
              v-for="(word, idx) in DESCRIPTION_WORDS"
              :key="`d-${idx}`"
              :style="descriptionWordStyles[idx]"
              class="mr-[0.26em] inline-block will-change-[transform,opacity] last:mr-0"
            >
              {{ word }}
            </span>
          </p>
        </div>

        <!-- RIGHT — VUE.JS (0.50 - 0.75) -->
        <div
          class="relative flex flex-col items-center justify-center overflow-hidden px-5 py-4 text-center md:px-8 md:py-12"
        >
          <!-- Green radial glow behind Vue logo -->
          <div
            aria-hidden="true"
            :style="vueState.glowStyle"
            class="vue-glow pointer-events-none absolute inset-0 z-0"
          />

          <!-- Official Vue Logo: Outline Draw -> Neon Flicker -> Solid Ignite -->
          <div
            class="relative z-10 flex h-11 w-12 items-center justify-center md:h-[72px] md:w-20"
            :style="{ transform: vueState.logoTransform }"
          >
            <svg
              class="h-full w-full overflow-visible"
              viewBox="0 0 261.76 226.69"
              role="img"
              aria-label="Vue.js logo"
            >
              <!-- Filled layers (ignite phase) -->
              <path
                d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z"
                fill="#42B883"
                :style="{ fillOpacity: vueState.fillOpacity }"
              />
              <path
                d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z"
                fill="#35495E"
                :style="{ fillOpacity: vueState.fillOpacity }"
              />

              <!-- Neon stroke-only outline layers (outline + flicker phases) -->
              <path
                d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z"
                fill="none"
                stroke="#42B883"
                stroke-width="4.5"
                stroke-linejoin="round"
                pathLength="1"
                stroke-dasharray="1"
                :style="{
                  strokeDashoffset: vueState.strokeOffset,
                  strokeOpacity: vueState.strokeOpacity,
                }"
              />
              <path
                d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z"
                fill="none"
                stroke="#6EE7B7"
                stroke-width="3.5"
                stroke-linejoin="round"
                pathLength="1"
                stroke-dasharray="1"
                :style="{
                  strokeDashoffset: vueState.strokeOffset,
                  strokeOpacity: vueState.strokeOpacity,
                }"
              />
            </svg>
          </div>

          <div :style="vueState.copyStyle" class="relative z-10 mt-2.5 md:mt-5">
            <p
              class="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#42B883] md:text-[11px]"
            >
              BUILT WITH VUE.JS
            </p>
            <p
              class="mt-1 max-w-[210px] text-[11px] leading-relaxed text-zinc-400 md:mt-1.5 md:text-xs"
            >
              Responsive, reactive desktop UI with minimal overhead.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rust-shard {
  transform-box: fill-box;
  transform-origin: center;
  will-change: transform, opacity;
}

.rust-ember {
  will-change: transform, opacity;
}

.rust-glow {
  transform-origin: left center;
  will-change: transform, opacity;
  background: radial-gradient(
    86% 78% at 0% 50%,
    rgba(247, 76, 0, 0.3) 0%,
    rgba(247, 76, 0, 0.12) 42%,
    rgba(9, 9, 11, 0) 80%
  );
}

.vue-glow {
  transform-origin: right center;
  will-change: transform, opacity;
  background: radial-gradient(
    86% 78% at 100% 50%,
    rgba(167, 243, 208, 0.16) 0%,
    rgba(66, 184, 131, 0.26) 26%,
    rgba(53, 73, 94, 0.12) 54%,
    rgba(9, 9, 11, 0) 82%
  );
}
</style>
