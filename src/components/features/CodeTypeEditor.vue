<script setup>
import { computed } from "vue";
import { sliceSnippetLines } from "../scripts/Features-section-script.js";

const props = defineProps({
  filename: {
    type: String,
    required: true,
  },
  badge: {
    type: String,
    default: "",
  },
  badgeTone: {
    type: String,
    default: "neutral", // 'neutral' | 'violet' | 'emerald' | 'rose'
  },
  lines: {
    type: Array,
    required: true,
  },
  visibleChars: {
    type: Number,
    required: true,
  },
  isTyping: {
    type: Boolean,
    default: false,
  },
  showHighlights: {
    type: Boolean,
    default: false,
  },
  showReplay: {
    type: Boolean,
    default: false,
  },
  minRows: {
    type: Number,
    default: 7,
  },
});

const emit = defineEmits(["replay"]);

const sliced = computed(() => sliceSnippetLines(props.lines, props.visibleChars));

const badgeClass = computed(() => {
  if (props.badgeTone === "violet") {
    return "border-violet-200 bg-violet-50 text-violet-700";
  }
  if (props.badgeTone === "emerald") {
    return "border-emerald-200 bg-emerald-50 text-emerald-700";
  }
  if (props.badgeTone === "rose") {
    return "border-rose-200 bg-rose-50 text-rose-700";
  }
  return "border-zinc-200 bg-white text-zinc-600";
});

function rowHighlightClass(state) {
  if (!props.showHighlights) return "";
  if (state === "added") return "bg-emerald-50/90 border-l-2 border-emerald-500";
  if (state === "removed") return "bg-rose-50/90 border-l-2 border-rose-500";
  if (state === "modified" || state === "complex") {
    return "bg-amber-50/90 border-l-2 border-amber-400";
  }
  if (state === "simplified" || state === "minified") {
    return "bg-violet-50/80 border-l-2 border-violet-500";
  }
  return "";
}
</script>

<template>
  <div class="overflow-hidden rounded-xs border border-zinc-200 bg-white">
    <!-- Editor Header -->
    <div class="flex items-center justify-between gap-2 border-b border-zinc-200 bg-[#FAFAFA] px-3.5 py-2 font-mono text-[11px]">
      <div class="flex min-w-0 items-center gap-2">
        <span class="h-2 w-2 shrink-0 rounded-full bg-violet-500"></span>
        <span class="truncate font-medium text-zinc-800">{{ filename }}</span>
      </div>

      <div class="flex shrink-0 items-center gap-2">
        <span
          v-if="badge"
          :class="badgeClass"
          class="rounded border px-1.5 py-0.5 text-[10px] font-medium transition-colors duration-200"
        >
          {{ badge }}
        </span>

        <button
          v-if="showReplay"
          type="button"
          @click="emit('replay')"
          class="rounded border border-zinc-200 bg-white px-2 py-0.5 text-[10px] text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
          title="Replay typing animation"
        >
          Replay
        </button>
      </div>
    </div>

    <!-- Code Body (tinggi minimum terjaga agar bebas layout shift) -->
    <div
      :style="{ minHeight: `${minRows * 1.65 + 1.5}em` }"
      class="tok-thin-scroll overflow-x-auto bg-white p-3.5 font-mono text-xs leading-[1.85]"
    >
      <div
        v-for="(line, idx) in sliced.lines"
        :key="line.num"
        :class="rowHighlightClass(line.state)"
        class="flex min-h-[1.65em] gap-3 rounded-r px-1.5 whitespace-pre transition-colors duration-200"
      >
        <span class="w-4 shrink-0 select-none text-right text-zinc-400">
          {{ line.num }}
        </span>
        <span class="min-w-0">
          <span
            v-for="(tok, tIdx) in line.tokens"
            :key="tIdx"
            :class="tok.cls"
          >{{ tok.text }}</span><span
            v-if="isTyping && sliced.activeLineIndex === idx"
            aria-hidden="true"
            class="editor-caret"
          ></span>
        </span>
      </div>
    </div>
  </div>
</template>
