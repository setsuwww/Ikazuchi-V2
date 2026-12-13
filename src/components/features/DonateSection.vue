<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import IkazuchiMascot from "../mascot/IkazuchiMascot.vue";

defineProps({
    buyMeACoffeeUrl: {
        type: String,
        default: "https://buymeacoffee.com/ikazuchi-placeholder",
    },
    githubUrl: {
        type: String,
        default: "https://github.com/example/ikazuchi",
    },
});

const sectionRef = ref(null);
const cardRef = ref(null);

let rafId = null;
let cachedWidth = 0;
let cachedHeight = 0;

function clamp01(val) {
    return val < 0 ? 0 : val > 1 ? 1 : val;
}

function lerp(a, b, t) {
    return a + (b - a) * t;
}

function lerpRgb(c1, c2, t, alpha = 1) {
    const r = Math.round(lerp(c1[0], c2[0], t));
    const g = Math.round(lerp(c1[1], c2[1], t));
    const b = Math.round(lerp(c1[2], c2[2], t));
    return alpha < 1
        ? `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
        : `rgb(${r}, ${g}, ${b})`;
}

function smoothstep(edge0, edge1, x) {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
}

function applyProgress(progress) {
    const card = cardRef.value;
    if (!card) return;

    const w = cachedWidth || card.offsetWidth || 960;
    const h = cachedHeight || card.offsetHeight || 420;
    const halfW = w / 2;
    const halfH = h / 2;
    const minHalf = Math.min(halfW, halfH);

    // Transformasi kontinu: titik lingkaran kecil (0%) -> lingkaran membesar (25%)
    // -> bentuk oval/pill organik (50%) -> hampir persegi panjang (75%) -> persegi panjang penuh (100%)
    let curHalfW;
    let curHalfH;
    let radius;

    if (progress <= 0.35) {
        // Fase lingkaran murni dari 2px ke ~55% tinggi
        const t = progress / 0.35;
        const circleR = lerp(2, minHalf * 0.56, t);
        curHalfW = circleR;
        curHalfH = circleR;
        radius = Math.max(circleR, 999);
    } else {
        // Fase lingkaran melebar menjadi rounded rectangle (radius turun halus ke 16px)
        const t = (progress - 0.35) / 0.65;
        const easedW = Math.pow(t, 0.85);
        const easedH = Math.pow(t, 0.95);
        curHalfW = lerp(minHalf * 0.56, halfW, easedW);
        curHalfH = lerp(minHalf * 0.56, halfH, easedH);
        radius = lerp(minHalf * 0.72, 16, Math.pow(t, 0.78));
    }

    const insetX = Math.max(0, halfW - curHalfW);
    const insetY = Math.max(0, halfH - curHalfH);
    const bgOpacity = lerp(0.18, 1, smoothstep(0, 0.25, progress));

    // Transisi warna konten tersinkron dengan progres ekspansi latar gelap
    const colorT = smoothstep(0.3, 0.72, progress);

    card.style.setProperty(
        "--donate-clip",
        `inset(${insetY.toFixed(1)}px ${insetX.toFixed(1)}px ${insetY.toFixed(1)}px ${insetX.toFixed(1)}px round ${radius.toFixed(1)}px)`,
    );
    card.style.setProperty("--donate-bg-opacity", bgOpacity.toFixed(3));
    card.style.setProperty(
        "--donate-heading",
        lerpRgb([24, 24, 27], [255, 255, 255], colorT),
    );
    card.style.setProperty(
        "--donate-desc",
        lerpRgb([113, 113, 122], [161, 161, 170], colorT),
    );
    card.style.setProperty(
        "--donate-sec-bg",
        lerpRgb([255, 255, 255], [24, 24, 27], colorT, lerp(1, 0.65, colorT)),
    );
    card.style.setProperty(
        "--donate-sec-border",
        lerpRgb([212, 212, 216], [63, 63, 70], colorT),
    );
    card.style.setProperty(
        "--donate-sec-text",
        lerpRgb([24, 24, 27], [244, 244, 245], colorT),
    );
    card.style.setProperty(
        "--donate-gh-bg",
        lerpRgb([250, 250, 250], [24, 24, 27], colorT),
    );
    card.style.setProperty(
        "--donate-gh-border",
        lerpRgb([228, 228, 231], [39, 39, 42], colorT),
    );
    card.style.setProperty(
        "--donate-gh-text",
        lerpRgb([63, 63, 70], [228, 228, 231], colorT),
    );
}

function measureCard() {
    if (!cardRef.value) return;
    cachedWidth = cardRef.value.offsetWidth;
    cachedHeight = cardRef.value.offsetHeight;
}

function updateFromScroll() {
    rafId = null;
    const section = sectionRef.value;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 800;

    // 0% saat section mulai masuk dari bawah viewport; 100% saat terpusat nyaman di viewport
    const startTop = vh * 0.94;
    const endTop = Math.max(24, (vh - rect.height) * 0.45);
    const progress = clamp01(
        (startTop - rect.top) / Math.max(1, startTop - endTop),
    );

    applyProgress(progress);
}

function scheduleUpdate() {
    if (rafId === null) {
        rafId = window.requestAnimationFrame(updateFromScroll);
    }
}

function handleResize() {
    measureCard();
    scheduleUpdate();
}

onMounted(() => {
    measureCard();

    const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
        applyProgress(1);
        return;
    }

    updateFromScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
});

onUnmounted(() => {
    window.removeEventListener("scroll", scheduleUpdate);
    window.removeEventListener("resize", handleResize);
    if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
    }
});
</script>

<template>
    <section
        id="donate"
        ref="sectionRef"
        aria-labelledby="donate-heading"
        class="w-full border-t border-zinc-200/80 bg-white px-2 lg:p-4"
    >
        <!-- Inset Container: menjaga margin putih di semua sisi -->
        <div
            ref="cardRef"
            class="donate-card relative mx-auto max-w-8xl overflow-hidden rounded-2xl px-6 py-16 text-center sm:px-10 sm:py-20 lg:py-24"
        >
            <!-- Backdrop Gelap yang dikontrol langsung oleh scroll progress -->
            <div
                aria-hidden="true"
                class="donate-backdrop pointer-events-none absolute inset-0 z-0 bg-[#09090B]"
            >
                <!-- Soft violet glow di bagian bawah tengah -->
                <div class="donate-bottom-glow absolute inset-0"></div>
            </div>

            <!-- Konten Donate -->
            <div class="relative z-10">
                <div class="flex justify-center">
                    <IkazuchiMascot pose="idle" size="lg" />
                </div>

                <h2
                    id="donate-heading"
                    class="donate-heading mt-5 text-3xl font-bold tracking-tight sm:text-4xl"
                >
                    Support <span class="donate-brand">Ikazuchi.</span>
                </h2>

                <p
                    class="donate-desc mx-auto mt-3.5 max-w-xl text-sm leading-relaxed sm:text-base"
                >
                    Built with passion to make your development workflow easier.
                    If Ikazuchi helps you, consider supporting its continued
                    development.
                </p>

                <div
                    class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
                >
                    <a
                        :href="buyMeACoffeeUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="donate-coffee-btn relative isolate inline-flex h-11 items-center justify-center overflow-hidden rounded-sm bg-violet-600 px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
                    >
                        <span class="relative z-10">Buy Me a Coffee</span>
                    </a>

                    <a
                        :href="githubUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="donate-btn-github backdrop-blur-sm inline-flex h-11 items-center justify-center gap-2 rounded-sm border px-5 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
                    >
                        <svg
                            class="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path
                                d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.31 3.44 9.81 8.21 11.4.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58C20.57 22.31 24 17.81 24 12.5 24 5.87 18.63.5 12 .5Z"
                            />
                        </svg>
                        <span>GitHub</span>
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.donate-card {
    --donate-clip: inset(50% 50% 50% 50% round 999px);
    --donate-bg-opacity: 0;
    --donate-heading: rgb(24, 24, 27);
    --donate-desc: rgb(113, 113, 122);
    --donate-sec-bg: rgb(255, 255, 255);
    --donate-sec-border: rgb(212, 212, 216);
    --donate-sec-text: rgb(24, 24, 27);
    --donate-gh-bg: rgb(250, 250, 250);
    --donate-gh-border: rgb(228, 228, 231);
    --donate-gh-text: rgb(63, 63, 70);
}

.donate-backdrop {
    clip-path: var(--donate-clip);
    opacity: var(--donate-bg-opacity);
    will-change: clip-path, opacity;
}

.donate-bottom-glow {
    background: radial-gradient(
        64% 52% at 50% 100%,
        rgba(139, 92, 246, 0.22) 0%,
        rgba(124, 58, 237, 0.08) 42%,
        rgba(9, 9, 11, 0) 76%
    );
}

.donate-heading {
    color: var(--donate-heading);
}

.donate-desc {
    color: var(--donate-desc);
}

.donate-btn-secondary {
    background-color: var(--donate-sec-bg);
    border-color: var(--donate-sec-border);
    color: var(--donate-sec-text);
}

.donate-btn-github {
    background-color: var(--donate-gh-bg);
    border-color: var(--donate-gh-border);
    color: var(--donate-gh-text);
}

/* Gradient brand */
.donate-brand {
  background: linear-gradient(
    110deg,
    #8b5cf6 0%,
    #a855f7 50%,
    #7c3aed 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Coffee button glow */
.donate-coffee-btn::before {
  content: "";
  position: absolute;
  z-index: 0;
  left: 50%;
  bottom: -75%;
  width: 90%;
  aspect-ratio: 2 / 1;
  border-radius: 50% 50% 0 0;
  background: radial-gradient(
    ellipse at center,
    rgba(196, 181, 253, 0.95) 0%,
    rgba(167, 139, 250, 0.55) 35%,
    rgba(139, 92, 246, 0.15) 65%,
    transparent 100%
  );
  filter: blur(13px);
  opacity: 0;
  transform: translateX(-50%) translateY(12px);
  transition:
    opacity 350ms ease,
    transform 350ms ease;
  pointer-events: none;
}

.donate-coffee-btn:hover::before {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .donate-coffee-btn::before {
    transition: none;
  }
}
</style>
