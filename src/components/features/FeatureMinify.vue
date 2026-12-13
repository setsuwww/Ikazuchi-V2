<script setup>
import IkazuchiMascot from "../mascot/IkazuchiMascot.vue";

const props = defineProps({
  minified: {
    type: Boolean,
    default: false,
  },
  sizeLabel: {
    type: String,
    default: "24.8 KB",
  },
});

const verboseLines = [
  { num: 1, text: "// Calculate active item checksum", cls: "text-zinc-500 italic" },
  { num: 2, text: "export function computeChecksum( list ) {", cls: "text-zinc-200" },
  { num: 3, text: " ", cls: "text-zinc-600" },
  { num: 4, text: "  let totalValue = 0;", cls: "text-zinc-200" },
  { num: 5, text: " ", cls: "text-zinc-600" },
  { num: 6, text: "  for ( const entry of list ) {", cls: "text-zinc-200" },
  { num: 7, text: "    // Skip inactive entries", cls: "text-zinc-500 italic" },
  { num: 8, text: "    if ( entry.active === true ) {", cls: "text-zinc-200" },
  { num: 9, text: "      totalValue = totalValue + entry.weight;", cls: "text-zinc-200" },
  { num: 10, text: "    }", cls: "text-zinc-200" },
  { num: 11, text: "  }", cls: "text-zinc-200" },
  { num: 12, text: "  return totalValue;", cls: "text-zinc-200" },
  { num: 13, text: "}", cls: "text-zinc-200" },
];

const compactLines = [
  { num: 1, text: "export function computeChecksum(l){let t=0;for(const e of l)if(e.active===!0)t+=e.weight;return t}", cls: "text-violet-300" },
];
</script>

<template>
  <div class="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
    <!-- Left: Copy -->
    <div class="lg:col-span-5">
      <div class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-400">
        <span>01</span>
        <span class="h-px w-5 bg-violet-500/60"></span>
        <span>MINIFY</span>
      </div>

      <h3 class="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Less code. Same functionality.
      </h3>

      <p class="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
        Large code files can make your projects unnecessarily heavy. Ikazuchi
        helps reduce unnecessary characters, whitespace, and comments to make
        your code more compact.
      </p>

      <!-- Animated File Size Readout -->
      <div class="mt-6 flex items-center gap-3 font-mono text-xs">
        <div class="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2">
          <span class="text-zinc-500">Original:</span>
          <span class="ml-1.5 text-zinc-200">24.8 KB</span>
        </div>
        <span class="text-zinc-600">→</span>
        <div
          :class="
            props.minified
              ? 'border-violet-500/40 bg-violet-500/10 text-violet-300'
              : 'border-zinc-800 bg-zinc-900/80 text-zinc-400'
          "
          class="rounded-lg border px-3 py-2 transition-colors duration-300"
        >
          <span class="opacity-75">Minified:</span>
          <span class="ml-1.5 font-semibold">{{ props.sizeLabel }}</span>
        </div>
      </div>
    </div>

    <!-- Right: Code Editor + Idle Mascot -->
    <div class="relative lg:col-span-7">
      <div class="overflow-hidden rounded-xl border border-zinc-800 bg-[#0e0f13]">
        <!-- Editor Top Bar -->
        <div class="flex items-center justify-between border-b border-zinc-800 bg-[#13141a] px-4 py-2.5 font-mono text-[11px]">
          <div class="flex items-center gap-2 text-zinc-400">
            <span class="h-2 w-2 rounded-full bg-violet-500"></span>
            <span>{{ props.minified ? "checksum.min.js" : "checksum.js" }}</span>
          </div>
          <span
            :class="props.minified ? 'text-emerald-400' : 'text-zinc-500'"
            class="transition-colors duration-300"
          >
            {{ props.minified ? "COMPACTED · -50.4%" : "UNMINIFIED" }}
          </span>
        </div>

        <!-- Code Area -->
        <div class="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-5">
          <div v-if="!props.minified" class="space-y-0.5">
            <div v-for="line in verboseLines" :key="line.num" class="flex gap-3 whitespace-pre">
              <span class="w-5 shrink-0 select-none text-right text-zinc-600">{{ line.num }}</span>
              <span :class="line.cls">{{ line.text }}</span>
            </div>
          </div>

          <div v-else class="space-y-2 py-4">
            <div v-for="line in compactLines" :key="line.num" class="flex gap-3 whitespace-pre-wrap break-all">
              <span class="w-5 shrink-0 select-none text-right text-zinc-600">{{ line.num }}</span>
              <span :class="line.cls">{{ line.text }}</span>
            </div>
            <p class="pl-8 text-[11px] text-zinc-500">
              // Whitespace, blank lines, and comments removed locally
            </p>
          </div>
        </div>
      </div>

      <!-- Mascot: Idle Pose -->
      <div class="mt-3 flex items-center justify-end gap-2 pr-1">
        <span class="font-mono text-[10px] text-zinc-500">idle · ready</span>
        <IkazuchiMascot pose="idle" size="sm" />
      </div>
    </div>
  </div>
</template>
