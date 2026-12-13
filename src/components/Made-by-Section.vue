<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const sparksContainerRef = ref(null);
const vueGlowRef = ref(null);
const isReducedMotion = ref(false);
const isMounted = ref(false);

const timers = new Set();
const activeAnimations = new Set();

const SPARK_COLORS = ["#F74C00", "#F59E0B", "#FACC15"];

function scheduleTimeout(fn, delayMs) {
    const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
    }, delayMs);
    timers.add(id);
    return id;
}

function spawnSpark(isBurst = false) {
    const container = sparksContainerRef.value;
    if (!container || isReducedMotion.value) return;

    // Batasi jumlah partikel aktif agar tetap ringan dan tidak menutupi konten
    if (container.childElementCount >= 20) return;

    const spark = document.createElement("span");
    const size = 1.4 + Math.random() * 1.2;
    const color = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
    const startTop = 24 + Math.random() * 52;
    const startLeft = 1 + Math.random() * 9;

    const dx = 55 + Math.random() * 100;
    const dy = (Math.random() - 0.5) * 65;
    const duration = 350 + Math.random() * 200;

    spark.style.position = "absolute";
    spark.style.left = `${startLeft}%`;
    spark.style.top = `${startTop}%`;
    spark.style.width = `${size}px`;
    spark.style.height = `${size}px`;
    spark.style.borderRadius = "9999px";
    spark.style.backgroundColor = color;
    spark.style.pointerEvents = "none";
    spark.style.willChange = "transform, opacity";

    container.appendChild(spark);

    const anim = spark.animate(
        [
            {
                opacity: 0,
                transform: "translate3d(0px, 0px, 0) scale(0.4)",
            },
            {
                opacity: 1,
                transform: `translate3d(${(dx * 0.16).toFixed(1)}px, ${(dy * 0.16).toFixed(1)}px, 0) scale(1.2)`,
                offset: 0.12,
            },
            {
                opacity: 0.65,
                transform: `translate3d(${(dx * 0.55).toFixed(1)}px, ${(dy * 0.55).toFixed(1)}px, 0) scale(0.85)`,
                offset: 0.42,
            },
            {
                opacity: 0,
                transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(0.2)`,
            },
        ],
        {
            duration,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "forwards",
        },
    );

    activeAnimations.add(anim);
    anim.onfinish = () => {
        activeAnimations.delete(anim);
        spark.remove();
    };
    anim.oncancel = () => {
        activeAnimations.delete(anim);
        spark.remove();
    };
}

function startRustSparksSequence() {
    const burstDelays = [
        280, 330, 380, 430, 490, 550, 610, 680, 750, 820, 900, 980, 1060, 1140,
        1220,
    ];

    burstDelays.forEach((delay) => {
        scheduleTimeout(() => spawnSpark(true), delay);
    });

    // Ambient sparks: lebih sering, tetapi tetap sedikit per kemunculan.
    const scheduleAmbientSpark = () => {
        const nextDelay = 650 + Math.random() * 850;

        scheduleTimeout(() => {
            spawnSpark(false);

            if (Math.random() > 0.72) {
                scheduleTimeout(() => spawnSpark(false), 90);
            }

            scheduleAmbientSpark();
        }, nextDelay);
    };

    scheduleTimeout(scheduleAmbientSpark, 1800);
}

function pulseVueGlow(targetOpacity, targetScale, durationMs) {
    const el = vueGlowRef.value;
    if (!el || isReducedMotion.value) return;

    const anim = el.animate(
        [
            {
                opacity: getComputedStyle(el).opacity || "0.55",
                transform: "scale(1)",
            },
            {
                opacity: String(targetOpacity),
                transform: `scale(${targetScale})`,
                offset: 0.45,
            },
            {
                opacity: "0.62",
                transform: "scale(1)",
            },
        ],
        {
            duration: durationMs,
            easing: "ease-in-out",
            fill: "forwards",
        },
    );

    activeAnimations.add(anim);
    anim.onfinish = () => activeAnimations.delete(anim);
    anim.oncancel = () => activeAnimations.delete(anim);
}

function startVuePulseSequence() {
    // Kedipan tidak seragam saat Vue diperkenalkan (mulai ~1.25s)
    const introPulses = [
        { delay: 1250, opacity: 0.92, scale: 1.05, duration: 420 },
        { delay: 1780, opacity: 0.42, scale: 0.96, duration: 360 },
        { delay: 2260, opacity: 0.96, scale: 1.06, duration: 480 },
        { delay: 2920, opacity: 0.72, scale: 1.02, duration: 540 },
    ];

    introPulses.forEach((step) => {
        scheduleTimeout(() => {
            pulseVueGlow(step.opacity, step.scale, step.duration);
        }, step.delay);
    });

    // Sinyal digital lembut dengan interval panjang acak setelah intro selesai
    const scheduleAmbientPulse = () => {
        const nextDelay = 3600 + Math.random() * 3400;
        scheduleTimeout(() => {
            const peakOpacity = 0.78 + Math.random() * 0.2;
            const peakScale = 1.02 + Math.random() * 0.04;
            pulseVueGlow(peakOpacity, peakScale, 750);
            scheduleAmbientPulse();
        }, nextDelay);
    };

    scheduleTimeout(scheduleAmbientPulse, 4200);
}

onMounted(() => {
    isReducedMotion.value =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    isMounted.value = true;

    if (!isReducedMotion.value) {
        startRustSparksSequence();
        startVuePulseSequence();
    }
});

onUnmounted(() => {
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();

    activeAnimations.forEach((anim) => anim.cancel());
    activeAnimations.clear();
});
</script>

<template>
    <section
        id="architecture"
        aria-labelledby="madeby-heading"
        class="w-full border-t border-zinc-200/80 bg-white"
    >
        <!-- Background Card Stabil & Langsung Terlihat Sejak Awal -->
        <div
            :class="[
                isMounted && !isReducedMotion ? 'is-animating' : '',
                isReducedMotion ? 'is-reduced' : '',
            ]"
            class="madeby-card relative mx-auto overflow-hidden border border-zinc-800/80 bg-[#09090B]"
        >
            <!-- 3-Area Horizontal Composition -->
            <div
                class="relative z-10 grid grid-cols-1 divide-y divide-zinc-800/80 md:grid-cols-[1fr_1.45fr_1fr] md:divide-x md:divide-y-0"
            >
                <!-- LEFT — RUST -->
                <div
                    class="relative flex flex-col items-center justify-center overflow-hidden px-6 py-10 text-center md:py-16"
                >
                    <!-- Rust Orange Radial Energy Glow dari Kiri -->
                    <div
                        aria-hidden="true"
                        class="rust-glow pointer-events-none absolute inset-0 z-0"
                    ></div>

                    <!-- Container Partikel Sparks (ter-clip di dalam area Rust) -->
                    <div
                        ref="sparksContainerRef"
                        aria-hidden="true"
                        class="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
                    ></div>

                    <!-- Official Rust Logo (Gear + R) -->
                    <div
                        class="relative z-10 flex h-14 w-14 items-center justify-center"
                    >
                        <svg
                            class="rust-logo h-12 w-12 text-[#F74C00]"
                            viewBox="0 0 100 100"
                            role="img"
                            aria-label="Rust logo"
                        >
                            <!-- 28-tooth precision mechanical cogwheel -->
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
                            <!-- Rivet accents -->
                            <circle cx="50" cy="17.5" r="2.2" fill="#09090B" />
                            <circle cx="80.9" cy="40" r="2.2" fill="#09090B" />
                            <circle
                                cx="69.1"
                                cy="76.3"
                                r="2.2"
                                fill="#09090B"
                            />
                            <circle
                                cx="30.9"
                                cy="76.3"
                                r="2.2"
                                fill="#09090B"
                            />
                            <circle cx="19.1" cy="40" r="2.2" fill="#09090B" />
                            <!-- Official slab-serif R -->
                            <path
                                fill="currentColor"
                                d="M31 33h25.5c9.8 0 15.5 4.8 15.5 12.2 0 5.8-3.4 9.8-9.2 11.4l9.8 11.4H76v5H59.5L49 60.5h-7V68h4v5H31v-5h4V38h-4v-5Zm11 8.2v11.6h13.5c4.2 0 6.5-2.1 6.5-5.8 0-3.7-2.3-5.8-6.5-5.8H42Z"
                            />
                        </svg>
                    </div>

                    <p
                        class="rust-copy relative z-10 mt-4 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#FB923C]"
                    >
                        POWERED BY RUST
                    </p>
                    <p
                        class="rust-copy relative z-10 mt-1.5 max-w-[205px] text-xs leading-relaxed text-zinc-400"
                    >
                        Memory-safe file reading and deterministic local
                        processing.
                    </p>
                </div>

                <!-- CENTER — IKAZUCHI -->
                <div
                    class="center-stage relative flex flex-col items-center justify-center bg-[#09090B] px-6 py-12 text-center md:px-10 md:py-16"
                >
                    <span
                        class="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400"
                    >
                        CORE ARCHITECTURE
                    </span>

                    <h2
                        id="madeby-heading"
                        class="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                    >
                        Built for efficiency, speed, and reliability.
                    </h2>

                    <p
                        class="mt-3.5 max-w-md text-sm leading-relaxed text-zinc-300"
                    >
                        Ikazuchi combines native Rust file I/O with a
                        lightweight Vue interface so code analysis and
                        transformation stay fast, consistent, and entirely
                        local.
                    </p>
                </div>

                <!-- RIGHT — VUE.JS -->
                <div
                    class="relative flex flex-col items-center justify-center overflow-hidden px-6 py-10 text-center md:py-16"
                >
                    <!-- Vue Green/Teal Elliptical Glow dari Kanan -->
                    <div
                        ref="vueGlowRef"
                        aria-hidden="true"
                        class="vue-glow pointer-events-none absolute inset-0 z-0"
                    ></div>

                    <!-- Official Vue.js Logo -->
                    <div
                        class="relative z-10 flex h-14 w-14 items-center justify-center"
                    >
                        <svg
                            class="vue-logo h-11 w-11"
                            viewBox="0 0 261.76 226.69"
                            role="img"
                            aria-label="Vue.js logo"
                        >
                            <path
                                d="M161.096.001l-30.225 52.351L100.647.001H-.005l130.877 226.688L261.749.001z"
                                fill="#42B883"
                            />
                            <path
                                d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.526 136.01L209.398.001z"
                                fill="#35495E"
                            />
                        </svg>
                    </div>

                    <p
                        class="vue-copy relative z-10 mt-4 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#42B883]"
                    >
                        BUILT WITH VUE.JS
                    </p>
                    <p
                        class="vue-copy relative z-10 mt-1.5 max-w-[205px] text-xs leading-relaxed text-zinc-400"
                    >
                        Responsive, reactive desktop UI with minimal overhead.
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
/* =================================================
   1. RUST — GEAR ROTATION & ORANGE ENERGY GLOW
   ================================================= */
.rust-glow {
    opacity: 0.72;
    transform-origin: left center;
    background: radial-gradient(
        86% 78% at 0% 50%,
        rgba(247, 76, 0, 0.28) 0%,
        rgba(247, 76, 0, 0.11) 42%,
        rgba(9, 9, 11, 0) 80%
    );
}

.is-animating .rust-logo {
    animation: rust-gear-startup 1.05s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.is-animating .rust-glow {
    animation: rust-glow-ignite 1.35s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.is-animating .rust-copy {
    animation: fade-rise 0.55s ease-out 0.3s both;
}

@keyframes rust-gear-startup {
    0% {
        opacity: 0;
        transform: scale(2.35) rotate(-150deg);
    }
    55% {
        opacity: 1;
        transform: scale(1.16) rotate(-24deg);
    }
    100% {
        opacity: 1;
        transform: scale(1) rotate(0deg);
    }
}

@keyframes rust-glow-ignite {
    0% {
        opacity: 0;
        transform: scale(0.75);
    }
    52% {
        opacity: 1;
        transform: scale(1.1);
    }
    100% {
        opacity: 0.72;
        transform: scale(1);
    }
}

/* =================================================
   2. CENTER — IKAZUCHI SUBTLE ENTRANCE
   ================================================= */
.is-animating .center-stage {
    animation: fade-rise 0.65s ease-out 0.8s both;
}

@keyframes fade-rise {
    0% {
        opacity: 0;
        transform: translateY(12px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}

/* =================================================
   3. VUE.JS — RIGHT ENTRANCE & GREEN PULSE GLOW
   ================================================= */
.vue-glow {
    opacity: 0.62;
    transform-origin: right center;
    background: radial-gradient(
        86% 78% at 100% 50%,
        rgba(167, 243, 208, 0.16) 0%,
        rgba(66, 184, 131, 0.24) 24%,
        rgba(53, 73, 94, 0.12) 52%,
        rgba(9, 9, 11, 0) 82%
    );
}

.is-animating .vue-logo {
    animation: vue-slide-in 0.65s cubic-bezier(0.22, 1, 0.36, 1) 1.05s both;
}

.is-animating .vue-copy {
    animation: vue-copy-in 0.55s ease-out 1.2s both;
}

.is-animating .vue-glow {
    animation: vue-glow-ignite 0.7s ease-out 1.1s both;
}

@keyframes vue-slide-in {
    0% {
        opacity: 0;
        transform: translateX(22px);
    }
    100% {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes vue-copy-in {
    0% {
        opacity: 0;
        transform: translateX(10px);
    }
    100% {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes vue-glow-ignite {
    0% {
        opacity: 0;
        transform: scale(0.85);
    }
    100% {
        opacity: 0.62;
        transform: scale(1);
    }
}

/* =================================================
   4. REDUCED MOTION — FINAL STATIC STATE
   ================================================= */
@media (prefers-reduced-motion: reduce) {
    .is-animating .rust-logo,
    .is-animating .rust-glow,
    .is-animating .rust-copy,
    .is-animating .center-stage,
    .is-animating .vue-logo,
    .is-animating .vue-copy,
    .is-animating .vue-glow {
        animation: none !important;
        opacity: 1 !important;
        transform: none !important;
    }

    .rust-glow {
        opacity: 0.72 !important;
    }

    .vue-glow {
        opacity: 0.62 !important;
    }
}
</style>
