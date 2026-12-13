<script setup>
import IkazuchiMascot from "../mascot/IkazuchiMascot.vue";

defineProps({
  simplified: {
    type: Boolean,
    default: false,
  },
});

const messyLines = [
  { num: 1, text: "for (int i = 0; i < items.size(); i++) {", highlight: false },
  { num: 2, text: "    if (items[i] != nullptr) {", highlight: true },
  { num: 3, text: "        if (items[i]->isActive()) {", highlight: true },
  { num: 4, text: "            process(items[i]);", highlight: false },
  { num: 5, text: "        }", highlight: false },
  { num: 6, text: "    }", highlight: false },
  { num: 7, text: "}", highlight: false },
];

const cleanLines = [
  { num: 1, text: "for (auto* item : items) {", highlight: true },
  { num: 2, text: "    if (item && item->isActive())", highlight: true },
  { num: 3, text: "        process(item);", highlight: false },
  { num: 4, text: "}", highlight: false },
];
</script>

<template>
  <div class="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
    <!-- Left: Copy -->
    <div class="lg:col-span-5">
      <div class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-400">
        <span>02</span>
        <span class="h-px w-5 bg-violet-500/60"></span>
        <span>SIMPLIFY</span>
      </div>

      <h3 class="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Cleaner code. Better readability.
      </h3>

      <p class="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
        Messy and unnecessarily complicated code makes simple tasks harder.
        Ikazuchi helps make code cleaner, simpler, and easier to understand.
      </p>

      <div class="mt-6 flex items-center gap-2 font-mono text-xs text-zinc-400">
        <span class="h-2 w-2 rounded-full bg-violet-500"></span>
        <span>{{ simplified ? "Flattened nesting: 3 levels → 1" : "Analyzing nested conditions..." }}</span>
      </div>
    </div>

    <!-- Right: Code Transformation + Scratching Mascot -->
    <div class="relative lg:col-span-7">
      <div class="space-y-3">
        <!-- Complex Snippet -->
        <div
          :class="simplified ? 'border-zinc-800/80 opacity-65' : 'border-zinc-700 opacity-100'"
          class="overflow-hidden rounded-xl border bg-[#0e0f13] transition-all duration-300"
        >
          <div class="flex items-center justify-between border-b border-zinc-800 bg-[#13141a] px-4 py-2 font-mono text-[11px]">
            <span class="text-zinc-400">original.cpp</span>
            <span class="text-zinc-500">COMPLEX</span>
          </div>
          <div class="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed">
            <div
              v-for="line in messyLines"
              :key="line.num"
              :class="line.highlight ? 'bg-amber-500/10 text-amber-200' : 'text-zinc-300'"
              class="flex gap-3 rounded px-1.5 whitespace-pre"
            >
              <span class="w-4 shrink-0 select-none text-right text-zinc-600">{{ line.num }}</span>
              <span>{{ line.text }}</span>
            </div>
          </div>
        </div>

        <!-- Simplified Snippet -->
        <div
          :class="simplified ? 'border-violet-500/50 opacity-100' : 'border-zinc-800/60 opacity-45'"
          class="overflow-hidden rounded-xl border bg-[#0e0f13] transition-all duration-300"
        >
          <div class="flex items-center justify-between border-b border-zinc-800 bg-[#13141a] px-4 py-2 font-mono text-[11px]">
            <span class="text-violet-300">simplified.cpp</span>
            <span class="text-emerald-400">SIMPLIFIED</span>
          </div>
          <div class="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed">
            <div
              v-for="line in cleanLines"
              :key="line.num"
              :class="line.highlight && simplified ? 'bg-violet-500/15 text-violet-200' : 'text-zinc-200'"
              class="flex gap-3 rounded px-1.5 whitespace-pre transition-colors duration-300"
            >
              <span class="w-4 shrink-0 select-none text-right text-zinc-600">{{ line.num }}</span>
              <span>{{ line.text }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Mascot: Scratching Behind Ear Pose -->
      <div class="mt-3 flex items-center justify-end gap-2 pr-1">
        <span class="font-mono text-[10px] text-zinc-500">thinking...</span>
        <IkazuchiMascot pose="scratch" size="sm" />
      </div>
    </div>
  </div>
</template>
