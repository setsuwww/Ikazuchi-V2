<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import IkazuchiMascot from "../mascot/IkazuchiMascot.vue";
import CodeTypeEditor from "./CodeTypeEditor.vue";
import {
  useCodeTyper,
  observeElementVisibility,
} from "../scripts/Features-section-script.js";

const containerRef = ref(null);
const showDiffHighlights = ref(false);
const hasPlayed = ref(false);

const originalLines = [
  { num: 1, state: "normal", tokens: [{ text: "void ", cls: "tok-kw" }, { text: "renderFrame", cls: "tok-fn" }, { text: "(Scene* s) {", cls: "tok-plain" }] },
  { num: 2, state: "removed", tokens: [{ text: "- s->clearLegacyCache();", cls: "tok-plain" }] },
  { num: 3, state: "modified", tokens: [{ text: "~ auto m = Sync::Blocking;", cls: "tok-plain" }] },
  { num: 4, state: "normal", tokens: [{ text: "  s->draw();", cls: "tok-plain" }] },
  { num: 5, state: "normal", tokens: [{ text: "}", cls: "tok-plain" }] },
];

const updatedLines = [
  { num: 1, state: "normal", tokens: [{ text: "void ", cls: "tok-kw" }, { text: "renderFrame", cls: "tok-fn" }, { text: "(Scene* s) {", cls: "tok-plain" }] },
  { num: 2, state: "added", tokens: [{ text: "+ s->reuseFrameBuffer();", cls: "tok-plain" }] },
  { num: 3, state: "modified", tokens: [{ text: "~ auto m = Sync::LocalAsync;", cls: "tok-plain" }] },
  { num: 4, state: "normal", tokens: [{ text: "  s->draw();", cls: "tok-plain" }] },
  { num: 5, state: "normal", tokens: [{ text: "}", cls: "tok-plain" }] },
];

const leftTyper = useCodeTyper(ref(originalLines), {
  charsPerSecond: 85,
});

const rightTyper = useCodeTyper(ref(updatedLines), {
  charsPerSecond: 85,
  onComplete: () => {
    showDiffHighlights.value = true;
  },
});

function handleReplay() {
  showDiffHighlights.value = false;
  leftTyper.restart();
  rightTyper.restart();
}

let stopObserve = null;

onMounted(() => {
  stopObserve = observeElementVisibility(containerRef, {
    onEnter: () => {
      if (!hasPlayed.value) {
        hasPlayed.value = true;
        leftTyper.start();
        rightTyper.start();
      } else {
        if (!leftTyper.isDone.value) leftTyper.start();
        if (!rightTyper.isDone.value) rightTyper.start();
      }
    },
    onLeave: () => {
      leftTyper.stop();
      rightTyper.stop();
    },
  });
});

onUnmounted(() => {
  stopObserve?.();
});
</script>

<template>
  <article
    ref="containerRef"
    data-feature-index="2"
    class="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
  >
    <!-- Left Column -->
    <div class="lg:col-span-5">
      <div class="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-violet-600">
        <span>03</span>
        <span class="h-px w-5 bg-violet-300"></span>
        <span>COMPARE</span>
      </div>

      <h3 class="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        See what changed. Understand every difference.
      </h3>

      <p class="mt-4 max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base">
        Compare two versions of your code and quickly identify what was added,
        removed, or modified.
      </p>

      <!-- Concise Diff Summary -->
      <div class="mt-6 flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
        <span class="inline-flex items-center gap-1.5 rounded-xs border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700">
          +1 Added
        </span>
        <span class="inline-flex items-center gap-1.5 rounded-xs border border-rose-200 bg-rose-50 px-2.5 py-1 text-rose-700">
          -1 Removed
        </span>
        <span class="inline-flex items-center gap-1.5 rounded-xs border border-amber-200 bg-amber-50 px-2.5 py-1 text-amber-800">
          ~1 Modified
        </span>
      </div>
    </div>

    <!-- Right Column: Side-by-Side Diff + Sleeping Mascot -->
    <div class="lg:col-span-7">
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <CodeTypeEditor
          filename="original.cpp"
          badge="ORIGINAL"
          badge-tone="rose"
          :lines="originalLines"
          :visible-chars="leftTyper.visibleChars.value"
          :is-typing="leftTyper.isTyping.value"
          :show-highlights="showDiffHighlights"
          :min-rows="5"
        />

        <CodeTypeEditor
          filename="updated.cpp"
          badge="UPDATED"
          badge-tone="emerald"
          :lines="updatedLines"
          :visible-chars="rightTyper.visibleChars.value"
          :is-typing="rightTyper.isTyping.value"
          :show-highlights="showDiffHighlights"
          :show-replay="true"
          :min-rows="5"
          @replay="handleReplay"
        />
      </div>

      <div class="mt-3 flex items-center justify-end gap-2.5 pr-1">
        <IkazuchiMascot pose="sleep" size="md" />
      </div>
    </div>
  </article>
</template>
