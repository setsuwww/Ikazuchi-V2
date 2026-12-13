<script setup>
import IkazuchiMascot from "../mascot/IkazuchiMascot.vue";

defineProps({
  showDiff: {
    type: Boolean,
    default: false,
  },
});

const originalLines = [
  { num: 1, type: "neutral", text: "void renderFrame(Scene* s) {" },
  { num: 2, type: "removed", text: "-  s->clearLegacyCache();" },
  { num: 3, type: "modified", text: "~  auto mode = SyncMode::Blocking;" },
  { num: 4, type: "neutral", text: "   s->draw();" },
  { num: 5, type: "neutral", text: "}" },
];

const updatedLines = [
  { num: 1, type: "neutral", text: "void renderFrame(Scene* s) {" },
  { num: 2, type: "added", text: "+  s->reuseFrameBuffer();" },
  { num: 3, type: "modified", text: "~  auto mode = SyncMode::LocalAsync;" },
  { num: 4, type: "neutral", text: "   s->draw();" },
  { num: 5, type: "neutral", text: "}" },
];
</script>

<template>
  <div class="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
    <!-- Left: Copy -->
    <div class="lg:col-span-5">
      <div class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-400">
        <span>03</span>
        <span class="h-px w-5 bg-violet-500/60"></span>
        <span>COMPARE</span>
      </div>

      <h3 class="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        See what changed. Understand every difference.
      </h3>

      <p class="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
        Compare two versions of your code and quickly identify what was added,
        removed, or modified without switching between files.
      </p>

      <div class="mt-6 flex flex-wrap gap-3 font-mono text-[11px]">
        <span class="inline-flex items-center gap-1.5 text-emerald-400">
          <span class="h-2 w-2 rounded-sm bg-emerald-500/70"></span> Added
        </span>
        <span class="inline-flex items-center gap-1.5 text-rose-400">
          <span class="h-2 w-2 rounded-sm bg-rose-500/70"></span> Removed
        </span>
        <span class="inline-flex items-center gap-1.5 text-zinc-300">
          <span class="h-2 w-2 rounded-sm bg-zinc-500/70"></span> Modified
        </span>
      </div>
    </div>

    <!-- Right: Side-by-Side Diff Panels + Sleeping Mascot -->
    <div class="relative lg:col-span-7">
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <!-- Original Code -->
        <div class="overflow-hidden rounded-xl border border-zinc-800 bg-[#0e0f13]">
          <div class="flex items-center justify-between border-b border-zinc-800 bg-[#13141a] px-3.5 py-2 font-mono text-[11px]">
            <span class="text-zinc-300">original.cpp</span>
            <span class="text-zinc-500">BASE</span>
          </div>
          <div class="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed">
            <div
              v-for="line in originalLines"
              :key="line.num"
              :class="
                showDiff && line.type === 'removed'
                  ? 'bg-rose-500/15 text-rose-300'
                  : showDiff && line.type === 'modified'
                    ? 'bg-zinc-700/35 text-zinc-200'
                    : 'text-zinc-400'
              "
              class="flex gap-2.5 rounded px-1.5 whitespace-pre transition-colors duration-300"
            >
              <span class="w-3 shrink-0 select-none text-right text-zinc-600">{{ line.num }}</span>
              <span>{{ line.text }}</span>
            </div>
          </div>
        </div>

        <!-- Updated Code -->
        <div class="overflow-hidden rounded-xl border border-zinc-800 bg-[#0e0f13]">
          <div class="flex items-center justify-between border-b border-zinc-800 bg-[#13141a] px-3.5 py-2 font-mono text-[11px]">
            <span class="text-zinc-300">updated.cpp</span>
            <span class="text-emerald-400">UPDATED</span>
          </div>
          <div class="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed">
            <div
              v-for="line in updatedLines"
              :key="line.num"
              :class="
                showDiff && line.type === 'added'
                  ? 'bg-emerald-500/15 text-emerald-300'
                  : showDiff && line.type === 'modified'
                    ? 'bg-zinc-700/35 text-zinc-200'
                    : 'text-zinc-400'
              "
              class="flex gap-2.5 rounded px-1.5 whitespace-pre transition-colors duration-300"
            >
              <span class="w-3 shrink-0 select-none text-right text-zinc-600">{{ line.num }}</span>
              <span>{{ line.text }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Mascot: Sleeping Pose -->
      <div class="mt-3 flex items-center justify-end gap-2 pr-1">
        <span class="font-mono text-[10px] text-zinc-500">quiet diff · resting</span>
        <IkazuchiMascot pose="sleeping" size="sm" />
      </div>
    </div>
  </div>
</template>
