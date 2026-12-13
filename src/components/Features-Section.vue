<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import FeatureMinify from "./features/FeatureMinify.vue";
import FeatureSimplify from "./features/FeatureSimplify.vue";
import FeatureCompare from "./features/FeatureCompare.vue";
import DonateSection from "./features/DonateSection.vue";

import { setupFeaturesShowcase } from "./scripts/Features-section-script.js";
import "./styles/Features-section-style.css";

const sectionRef = ref(null);
const transitionRef = ref(null);
const trackRef = ref(null);

const activeIndex = ref(0);
const minifyProgress = ref(0);
const simplifyActive = ref(false);
const compareActive = ref(false);
const isReducedMotion = ref(false);

const isMinified = computed(() => minifyProgress.value >= 0.45);
const animatedMinifySize = computed(() => {
  const val = 24.8 - (24.8 - 12.3) * minifyProgress.value;
  return `${val.toFixed(1)} KB`;
});

let controller = null;

function handleSelectStep(idx) {
  controller?.jumpToFeature(idx);
}

onMounted(() => {
  controller = setupFeaturesShowcase({
    sectionEl: sectionRef.value,
    transitionEl: transitionRef.value,
    trackEl: trackRef.value,
    onFeatureIndexChange: (idx) => {
      activeIndex.value = idx;
    },
    onMinifyProgress: (p) => {
      minifyProgress.value = p;
    },
    onSimplifyActive: (val) => {
      simplifyActive.value = val;
    },
    onCompareActive: (val) => {
      compareActive.value = val;
    },
    onReducedMotionChange: (val) => {
      isReducedMotion.value = val;
    },
  });
});

onUnmounted(() => {
  controller?.cleanup();
  controller = null;
});
</script>

<template>
  <section
    id="features"
    ref="sectionRef"
    aria-label="Ikazuchi Features"
    class="relative w-full text-zinc-100"
  >
    <!-- Bridge Transisi Halus: White -> Dark Gray -> #080808 -->
    <div ref="transitionRef" class="h-32 w-full sm:h-44" aria-hidden="true"></div>

    <!-- Desktop Sticky Scroll Track (Nonaktif di Mobile & Reduced Motion) -->
    <div
      ref="trackRef"
      :class="isReducedMotion ? 'py-10' : 'lg:h-[290vh]'"
      class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <!-- Desktop Sticky Viewport -->
      <div
        v-if="!isReducedMotion"
        class="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center"
      >
        <!-- Indikator Langkah Fitur -->
        <div class="mb-8 flex items-center gap-3 font-mono text-xs">
          <button
            v-for="(label, idx) in ['01 MINIFY', '02 SIMPLIFY', '03 COMPARE']"
            :key="label"
            type="button"
            @click="handleSelectStep(idx)"
            :class="
              activeIndex === idx
                ? 'border-violet-500/50 bg-violet-500/15 text-violet-300'
                : 'border-zinc-800 bg-zinc-900/50 text-zinc-500 hover:text-zinc-300'
            "
            class="rounded-md border px-2.5 py-1 transition-colors"
          >
            {{ label }}
          </button>
        </div>

        <!-- Stage Transisi Fitur -->
        <div class="relative min-h-[430px] w-full">
          <div
            :class="
              activeIndex === 0
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none -translate-y-3 opacity-0'
            "
            class="absolute inset-0 flex items-center transition-all duration-300 ease-out"
          >
            <FeatureMinify :minified="isMinified" :size-label="animatedMinifySize" />
          </div>

          <div
            :class="
              activeIndex === 1
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-3 opacity-0'
            "
            class="absolute inset-0 flex items-center transition-all duration-300 ease-out"
          >
            <FeatureSimplify :simplified="simplifyActive" />
          </div>

          <div
            :class="
              activeIndex === 2
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-3 opacity-0'
            "
            class="absolute inset-0 flex items-center transition-all duration-300 ease-out"
          >
            <FeatureCompare :show-diff="compareActive" />
          </div>
        </div>
      </div>

      <!-- Mobile / Tablet / Reduced-Motion Stacked Layout -->
      <div
        :class="isReducedMotion ? 'flex' : 'flex lg:hidden'"
        class="flex-col gap-20 pb-16"
      >
        <div data-mobile-feature="0">
          <FeatureMinify :minified="isMinified" :size-label="animatedMinifySize" />
        </div>
        <div data-mobile-feature="1">
          <FeatureSimplify :simplified="simplifyActive" />
        </div>
        <div data-mobile-feature="2">
          <FeatureCompare :show-diff="compareActive" />
        </div>
      </div>
    </div>

    <!-- Donate Section di Akhir Area Gelap -->
    <DonateSection />
  </section>
</template>
