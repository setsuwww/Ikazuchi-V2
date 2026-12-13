<script setup>
import { computed, ref, onMounted, onUnmounted, watch } from "vue";

const props = defineProps({
  /**
   * URL unduhan per platform.
   * Contoh:
   * {
   *   windows: "/releases/Ikazuchi-Setup.exe",
   *   linux: "/releases/Ikazuchi.AppImage",
   *   macos: "/releases/Ikazuchi.dmg"
   * }
   */
  downloadUrls: {
    type: Object,
    default: () => ({
      windows: "",
      linux: "",
      macos: "",
    }),
  },

  /**
   * Opsional: override konfigurasi platform.
   */
  platforms: {
    type: Array,
    default: null,
  },
});

const DEFAULT_PLATFORMS = [
  {
    id: "windows",
    name: "Windows",
    description: "Windows 10 / 11",
    architecture: "x64",
    package: "x64 Installer (.exe)",
  },
  {
    id: "linux",
    name: "Linux",
    description: "Linux Desktop",
    architecture: "x86_64",
    package: "AppImage / DEB",
  },
  {
    id: "macos",
    name: "macOS",
    description: "macOS Desktop",
    architecture: "Universal",
    package: "Apple Silicon / Intel",
  },
];

const resolvedPlatforms = computed(() => {
  const source =
    Array.isArray(props.platforms) && props.platforms.length > 0
      ? props.platforms
      : DEFAULT_PLATFORMS;

  return source.map((item) => {
    const url =
      typeof item.downloadUrl === "string" &&
      item.downloadUrl.trim().length > 0
        ? item.downloadUrl.trim()
        : typeof props.downloadUrls?.[item.id] === "string"
          ? props.downloadUrls[item.id].trim()
          : "";

    return {
      ...item,
      downloadUrl: url,
      available: item.available !== false && url.length > 0,
    };
  });
});

// ==========================================
// ASCII ANIMATION
// ==========================================

const ASCII_CHARS = "!@#$%&*+=-:;?/\\|<>[]{}01";

const ASCII_ROWS = 12;
const ASCII_COLUMNS = 76;

const asciiArt = ref({});

let asciiInterval = null;
let motionQuery = null;

function randomAsciiCharacter() {
  return ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)];
}

function generateAsciiLine() {
  return Array.from({ length: ASCII_COLUMNS }, () =>
    randomAsciiCharacter()
  ).join("");
}

function generateAscii() {
  return Array.from({ length: ASCII_ROWS }, () => generateAsciiLine()).join(
    "\n"
  );
}

function initializeAscii() {
  const result = {};

  for (const platform of resolvedPlatforms.value) {
    result[platform.id] = generateAscii();
  }

  asciiArt.value = result;
}

function animateAscii() {
  const next = { ...asciiArt.value };

  for (const platform of resolvedPlatforms.value) {
    const lines = (next[platform.id] || generateAscii()).split("\n");

    for (let i = 0; i < 6; i++) {
      const row = Math.floor(Math.random() * ASCII_ROWS);
      const column = Math.floor(Math.random() * ASCII_COLUMNS);

      const characters = lines[row].split("");

      characters[column] = randomAsciiCharacter();

      lines[row] = characters.join("");
    }

    next[platform.id] = lines.join("\n");
  }

  asciiArt.value = next;
}

function startAsciiAnimation() {
  if (asciiInterval !== null || motionQuery?.matches) return;

  asciiInterval = window.setInterval(animateAscii, 45);
}

function stopAsciiAnimation() {
  if (asciiInterval !== null) {
    window.clearInterval(asciiInterval);
    asciiInterval = null;
  }
}

function handleMotionChange(event) {
  if (event.matches) {
    stopAsciiAnimation();
  } else {
    startAsciiAnimation();
  }
}

onMounted(() => {
  initializeAscii();

  motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  motionQuery.addEventListener("change", handleMotionChange);

  if (!motionQuery.matches) {
    startAsciiAnimation();
  }
});

onUnmounted(() => {
  stopAsciiAnimation();

  motionQuery?.removeEventListener("change", handleMotionChange);

  motionQuery = null;
});

watch(
  resolvedPlatforms,
  () => {
    initializeAscii();
  },
  { deep: true }
);
</script>

<template>
  <section
    id="download"
    aria-labelledby="download-cta-heading"
    class="w-full border-t border-zinc-200/80 bg-white px-4 py-16 text-zinc-950 sm:px-6 lg:px-8 lg:py-20"
  >
    <div class="mx-auto max-w-5xl">
      <!-- Section Header -->
      <div
        class="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
      >
        <div>
          <p
            class="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500"
          >
            Native Installers
          </p>

          <h2
            id="download-cta-heading"
            class="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
          >
            Download Ikazuchi
          </h2>
        </div>

        <p class="font-mono text-xs text-zinc-500">
          Local-first desktop runtime · No cloud dependency
        </p>
      </div>

      <!-- Download Cards -->
      <div class="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
        <article
          v-for="item in resolvedPlatforms"
          :key="item.id"
          class="group flex h-full flex-col justify-between overflow-hidden rounded-sm border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-300 motion-reduce:transition-none"
        >
          <!-- ASCII Artwork -->
          <div
            aria-hidden="true"
            class="ascii-container relative h-20 overflow-hidden bg-white px-4 pt-4 md:h-32"
            :class="{
              'ascii-windows': item.id === 'windows',
              'ascii-linux': item.id === 'linux',
              'ascii-macos': item.id === 'macos',
            }"
          >
            <pre
              class="ascii-art select-none font-mono text-[10px] leading-[1.4] tracking-[0.22em] transition-colors duration-300 motion-reduce:transition-none"
              :class="{
                'text-[#8fa3bf] group-hover:text-[#2563EB]': item.id === 'windows',
                'text-[#bfa18f] group-hover:text-[#EA580C]': item.id === 'linux',
                'text-zinc-400 group-hover:text-[#18181B]': item.id === 'macos',
              }"
            >{{ asciiArt[item.id] }}</pre>

            <!-- Traveling Light -->
            <div class="ascii-light"></div>

            <!-- Vertical Fade -->
            <div class="ascii-fade"></div>
          </div>

          <!-- Platform Information -->
          <div
            class="flex flex-1 flex-col justify-between bg-white px-5 pb-5 pt-2 sm:px-6 sm:pb-6"
          >
            <div>
              <!-- OS Identity -->
              <div class="flex items-center gap-2.5">
                <span
                  class="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-zinc-200 transition-colors duration-200 motion-reduce:transition-none"
                  :class="{
                    'bg-[#EFF6FF] group-hover:border-[#2563EB] group-hover:bg-[#2563EB]':
                      item.id === 'windows',
                    'bg-[#FFF7ED] group-hover:border-[#EA580C] group-hover:bg-[#EA580C]':
                      item.id === 'linux',
                    'bg-[#F4F4F5] group-hover:border-[#18181B] group-hover:bg-[#18181B]':
                      item.id === 'macos',
                  }"
                >
                  <!-- Windows -->
                  <svg
                    v-if="item.id === 'windows'"
                    class="h-4 w-4 text-[#2563EB] transition-colors duration-200 group-hover:text-white motion-reduce:transition-none"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    role="img"
                    aria-label="Windows logo"
                  >
                    <path
                      d="M3 5.45 10.94 4.3v7.15H3V5.45Zm8.88-1.29L21 2.85v8.6h-9.12V4.16ZM3 12.45h7.94v7.25L3 18.55v-6.1Zm8.88 0H21v8.7l-9.12-1.31v-7.39Z"
                    />
                  </svg>

                  <!-- Linux -->
                  <svg
                    v-else-if="item.id === 'linux'"
                    class="h-4 w-4 text-[#EA580C] transition-colors duration-200 group-hover:text-white motion-reduce:transition-none"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    role="img"
                    aria-label="Linux terminal icon"
                  >
                    <polyline points="4 17 10 11 4 5" />
                    <line x1="12" y1="19" x2="20" y2="19" />
                  </svg>

                  <!-- macOS -->
                  <svg
                    v-else
                    class="h-4 w-4 text-[#18181B] transition-colors duration-200 group-hover:text-white motion-reduce:transition-none"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    role="img"
                    aria-label="macOS logo"
                  >
                    <path
                      d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.13-.98.04-2.17.65-2.87 1.48-.62.72-1.17 1.89-1.02 3.01 1.09.08 2.21-.53 2.88-1.36"
                    />
                  </svg>
                </span>

                <div>
                  <h3
                    class="text-base font-semibold leading-tight text-zinc-950"
                  >
                    {{ item.name }}
                  </h3>

                  <p class="text-xs text-zinc-500">
                    {{ item.description }}
                  </p>
                </div>
              </div>

              <!-- Architecture & Package -->
              <div
                class="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[11px] text-zinc-500"
              >
                <span>{{ item.package }}</span>

                <span class="text-zinc-400">
                  {{ item.architecture }}
                </span>
              </div>
            </div>

            <!-- Download Action -->
            <div class="mt-5">
              <a
                v-if="item.available"
                :href="item.downloadUrl"
                download
                class="inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm border border-zinc-300 bg-white px-4 text-xs font-semibold text-zinc-900 transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
                :class="{
                  'hover:border-[#2563EB] hover:bg-[#2563EB] active:border-[#1D4ED8] active:bg-[#1D4ED8] focus-visible:outline-[#2563EB]':
                    item.id === 'windows',
                  'hover:border-[#EA580C] hover:bg-[#EA580C] active:border-[#C2410C] active:bg-[#C2410C] focus-visible:outline-[#EA580C]':
                    item.id === 'linux',
                  'hover:border-[#18181B] hover:bg-[#18181B] active:border-[#09090B] active:bg-[#09090B] focus-visible:outline-[#18181B]':
                    item.id === 'macos',
                }"
              >
                <svg
                  class="h-3.5 w-3.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>

                <span>Download for {{ item.name }}</span>
              </a>

              <button
                v-else
                type="button"
                disabled
                aria-disabled="true"
                class="inline-flex h-10 w-full cursor-not-allowed items-center justify-center gap-2 rounded-sm border border-zinc-200 bg-zinc-50 px-4 font-mono text-xs font-medium text-zinc-400"
              >
                <span>Download Unavailable</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ascii-container {
  isolation: isolate;
  --ascii-glow: 37, 99, 235;
}

/* Platform Colors */
.ascii-windows {
  --ascii-glow: 37, 99, 235;
}

.ascii-linux {
  --ascii-glow: 234, 88, 12;
}

.ascii-macos {
  --ascii-glow: 24, 24, 27;
}

/* ASCII Texture */
.ascii-art {
  position: relative;
  z-index: 0;

  width: 100%;
  max-width: 100%;
  height: 100%;

  box-sizing: border-box;
  padding-right: 16px;

  overflow: hidden;
  white-space: pre;

  font-variant-ligatures: none;

  transition:
    color 300ms ease,
    opacity 300ms ease;
}

/* Traveling Light Effect */
.ascii-light {
  position: absolute;
  z-index: 1;

  top: 0;
  bottom: 0;
  left: -45%;

  width: 40%;

  pointer-events: none;
  opacity: 0;

  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(var(--ascii-glow), 0.02) 15%,
    rgba(var(--ascii-glow), 0.12) 40%,
    rgba(var(--ascii-glow), 0.28) 50%,
    rgba(var(--ascii-glow), 0.12) 60%,
    rgba(var(--ascii-glow), 0.02) 85%,
    transparent 100%
  );

  filter: blur(12px);
  transform: skewX(-15deg);
}

/* Light Beam */
.ascii-light::after {
  content: "";

  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;

  width: 2px;

  background: rgba(var(--ascii-glow), 0.7);

  box-shadow:
    0 0 8px rgba(var(--ascii-glow), 0.5),
    0 0 18px rgba(var(--ascii-glow), 0.35),
    0 0 30px rgba(var(--ascii-glow), 0.2);
}

/* Hover Animation */
.group:hover .ascii-light {
  opacity: 1;
  animation: ascii-scan 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

@keyframes ascii-scan {
  0% {
    left: -45%;
  }

  100% {
    left: 115%;
  }
}

/* Vertical Fade */
.ascii-fade {
  position: absolute;
  z-index: 2;

  inset: 0;

  pointer-events: none;

  background: linear-gradient(
    to bottom,
    transparent 0%,
    transparent 25%,
    rgba(255, 255, 255, 0.15) 45%,
    rgba(255, 255, 255, 0.75) 75%,
    #ffffff 100%
  );
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .ascii-art {
    transition: none;
  }

  .group:hover .ascii-light {
    animation: none;
    opacity: 0;
  }
}
</style>
