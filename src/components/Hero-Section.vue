<script setup>
import { ref, onMounted, onUnmounted } from "vue";

import {
    detectedOS,
    osDetail,
    isMenuOpen,
    downloadOptions,
    detectUserDevice,
    setupDottedMap,
} from "./scripts/Hero-section-script.js";

import "./styles/Hero-section-style.css";

const canvasRef = ref(null);
const mapContainerRef = ref(null);
const heroRef = ref(null);

let cleanupCanvas = null;

onMounted(() => {
    const info = detectUserDevice();

    detectedOS.value = info.name;
    osDetail.value = info.detail;

    cleanupCanvas = setupDottedMap(canvasRef, mapContainerRef, heroRef);
});

onUnmounted(() => {
    cleanupCanvas?.();
});
</script>

<template>
    <section
        ref="heroRef"
        class="relative isolate w-full overflow-x-clip bg-white text-zinc-950"
    >
        <!-- Two-Area Asymmetric Hero -->
        <div
            class="relative isolate overflow-hidden lg:flex lg:min-h-[calc(100vh-4rem)] lg:items-center lg:after:pointer-events-none lg:after:absolute lg:after:inset-0 lg:after:z-[1] lg:after:bg-[linear-gradient(to_right,white_0%,white_10%,rgba(255,255,255,0.96)_30%,rgba(255,255,255,0.75)_50%,rgba(255,255,255,0.35)_70%,transparent_90%)]"
        >
            <!-- Background peta di kanan -->
            <div
                aria-hidden="true"
                class="left-violet-orb pointer-events-none absolute top-1/2 left-0 z-[2] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[460px] sm:w-[460px] lg:h-[560px] lg:w-[560px]"
            />

            <div
                ref="mapContainerRef"
                class="relative h-56 w-full sm:h-72 lg:pointer-events-none lg:absolute lg:inset-0 lg:z-0 lg:h-full"
            >
                <canvas
                    ref="canvasRef"
                    aria-hidden="true"
                    class="indonesia-map-mask block h-full w-full"
                ></canvas>
            </div>

            <!-- Hero content -->
            <div
                class="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:py-24"
            >
                <!-- Konten di KIRI -->
                <div class="text-left lg:col-span-6">
                    <div
                        class="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/95 px-3.5 py-1.5 text-xs font-medium text-zinc-600"
                    >
                        <span
                            class="h-1.5 w-1.5 rounded-full bg-violet-600"
                        ></span>
                        <span
                            >Local-First Code Optimization · Developer
                            Workspace</span
                        >
                    </div>

                    <h1
                        class="text-3xl font-bold tracking-tight text-zinc-700 sm:text-5xl lg:text-[3.125rem] lg:leading-[1.08]"
                    >
                        Don't Repeat Yourself with <span class="text-transparent bg-clip-text bg-linear-to-r from-violet-600 via-purple-500 to-violet-600">Ikazuchi Studio.</span>
                    </h1>

                    <p
                        class="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg"
                    >
                        <strong class="font-semibold">Ikazuchi</strong> adalah
                        aplikasi desktop untuk menganalisis, menyederhanakan,
                        dan mengoptimalkan kode program secara lokal. Dari
                        membersihkan komentar hingga menyederhanakan struktur
                        perulangan, Ikazuchi membantu developer menghasilkan
                        codebase yang lebih ringkas, konsisten, dan mudah
                        dipelihara — tanpa harus mengunggah source code ke
                        layanan cloud.
                    </p>

                    <!-- CTA Buttons -->
                    <div
                        class="mt-8 flex flex-col items-stretch lg:items-center space-x-2 gap-3 sm:flex-row sm:items-center"
                    >
                        <a
                            :href="`#download-${detectedOS.toLowerCase()}`"
                            class="inline-flex h-12 items-center justify-center gap-2.5 rounded-xs bg-violet-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 ring ring-offset-2 ring-violet-400"
                        >
                            <svg
                                class="h-4 w-4 shrink-0"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path
                                    d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                                />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            <span>Download for {{ detectedOS }}</span>
                        </a>

                        <button
                            type="button"
                            :aria-expanded="isMenuOpen"
                            @click="isMenuOpen = !isMenuOpen"
                            class="inline-flex h-12 items-center justify-center gap-2 rounded-xs border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ring ring-offset-2 ring-zinc-200"
                        >
                            <span>All Platforms</span>
                            <span class="font-mono text-xs text-zinc-400"
                                >▾</span
                            >
                        </button>
                    </div>

                    <!-- Detected OS Metadata -->
                    <p class="mt-6 font-mono text-xs text-zinc-500">
                        Detected: {{ detectedOS }} — {{ osDetail }}
                    </p>

                    <!-- Platform Switcher Card -->
                    <div
                        v-if="isMenuOpen"
                        class="mt-5 w-full max-w-xl rounded-sm border border-zinc-200 bg-white p-3 text-left"
                    >
                        <div class="divide-y divide-zinc-100">
                            <div
                                v-for="item in downloadOptions"
                                :key="item.os"
                                class="flex items-center justify-between gap-4 py-2.5 first:pt-1 last:pb-1"
                            >
                                <div>
                                    <p
                                        class="text-sm font-semibold text-zinc-900"
                                    >
                                        Ikazuchi for {{ item.os }}
                                    </p>
                                    <p class="font-mono text-xs text-zinc-500">
                                        {{ item.file }} · {{ item.meta }}
                                    </p>
                                </div>
                                <a
                                    :href="`#installer-${item.os.toLowerCase()}`"
                                    class="rounded-sm border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-900 transition-colors hover:border-violet-600 hover:text-violet-600"
                                >
                                    Download
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Ruang kosong di KANAN untuk peta -->
            <div class="hidden lg:col-span-6 lg:block" aria-hidden="true"></div>
        </div>
    </section>
</template>

<style scoped>
.indonesia-map-mask {
    -webkit-mask-image: linear-gradient(
        to bottom,
        rgba(0, 0, 0, 1) 0%,
        rgba(0, 0, 0, 1) 74%,
        rgba(0, 0, 0, 0) 100%
    );
    mask-image: linear-gradient(
        to bottom,
        rgba(0, 0, 0, 1) 0%,
        rgba(0, 0, 0, 1) 74%,
        rgba(0, 0, 0, 0) 100%
    );
}

@media (min-width: 1024px) {
    .indonesia-map-mask {
        -webkit-mask-image: linear-gradient(
            to right,
            rgba(0, 0, 0, 0.08) 0%,
            rgba(0, 0, 0, 0.35) 15%,
            rgba(0, 0, 0, 0.7) 35%,
            rgba(0, 0, 0, 1) 60%
        );
        mask-image: linear-gradient(
            to right,
            rgba(0, 0, 0, 0.08) 0%,
            rgba(0, 0, 0, 0.35) 15%,
            rgba(0, 0, 0, 0.7) 35%,
            rgba(0, 0, 0, 1) 60%
        );
    }
}
</style>
