<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import FeatureMinify from "./features/FeatureMinify.vue";
import FeatureSimplify from "./features/FeatureSimplify.vue";
import FeatureCompare from "./features/FeatureCompare.vue";
import DonateSection from "./features/DonateSection.vue";
import "./styles/Features-section-style.css";

const sectionRef = ref(null);
const activeFeature = ref(0);

let observer = null;

function scrollToFeature(index) {
  const el = sectionRef.value?.querySelector(`[data-feature-index="${index}"]`);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

onMounted(() => {
  if (typeof IntersectionObserver === "undefined" || !sectionRef.value) return;

  const targets = sectionRef.value.querySelectorAll("[data-feature-index]");
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.getAttribute("data-feature-index"));
          if (!Number.isNaN(idx)) {
            activeFeature.value = idx;
          }
        }
      }
    },
    { threshold: 0.45 }
  );

  targets.forEach((el) => observer.observe(el));
});

onUnmounted(() => {
  observer?.disconnect();
  observer = null;
});
</script>

<template>
  <section
    id="features"
    ref="sectionRef"
    aria-label="Ikazuchi Features"
    class="relative w-full border-t border-zinc-200/80 bg-white text-zinc-900"
  >
    <div class="mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-20">
      <!-- Subtle Sticky Indicator Bar (Desktop) -->
      <div class="mb-12 hidden items-center justify-between border-b border-zinc-200/80 bg-white/95 py-3 backdrop-blur-xs lg:top-16 lg:z-20 lg:flex">
        <span class="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Capabilities
        </span>

        <div class="flex items-center gap-2 font-mono text-xs">
          <button
            v-for="(label, idx) in ['01 MINIFY', '02 SIMPLIFY', '03 COMPARE']"
            :key="label"
            type="button"
            @click="scrollToFeature(idx)"
            :class="
              activeFeature === idx
                ? 'border-violet-300 bg-violet-50 text-violet-700'
                : 'border-zinc-200 bg-[#FAFAFA] text-zinc-500 hover:text-zinc-900'
            "
            class="rounded-md border px-2.5 py-1 transition-colors"
          >
            {{ label }}
          </button>
        </div>
      </div>

      <!-- Continuous Light-Theme Feature Stack -->
      <div class="space-y-24 lg:space-y-32">
        <FeatureMinify />
        <FeatureSimplify />
        <FeatureCompare />
      </div>
    </div>

    <!-- Light-Theme Donate Section -->
    <DonateSection />
  </section>
</template>
