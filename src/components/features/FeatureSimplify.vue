<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import IkazuchiMascot from "../mascot/IkazuchiMascot.vue";
import CodeTypeEditor from "./CodeTypeEditor.vue";
import {
    useCodeTyper,
    observeElementVisibility,
} from "../scripts/Features-section-script.js";

const containerRef = ref(null);
const showSimplified = ref(false);
const hasPlayed = ref(false);

const originalLines = [
    {
        num: 1,
        state: "normal",
        tokens: [
            { text: "for ", cls: "tok-kw" },
            { text: "(", cls: "tok-plain" },
            { text: "int ", cls: "tok-type" },
            { text: "i = ", cls: "tok-plain" },
            { text: "0", cls: "tok-num" },
            { text: "; i < items.", cls: "tok-plain" },
            { text: "size", cls: "tok-fn" },
            { text: "(); i++) {", cls: "tok-plain" },
        ],
    },
    {
        num: 2,
        state: "complex",
        tokens: [
            { text: "    if ", cls: "tok-kw" },
            { text: "(items[i] != ", cls: "tok-plain" },
            { text: "nullptr", cls: "tok-kw" },
            { text: ") {", cls: "tok-plain" },
        ],
    },
    {
        num: 3,
        state: "complex",
        tokens: [
            { text: "        if ", cls: "tok-kw" },
            { text: "(items[i]->", cls: "tok-plain" },
            { text: "isActive", cls: "tok-fn" },
            { text: "()) {", cls: "tok-plain" },
        ],
    },
    {
        num: 4,
        state: "normal",
        tokens: [
            { text: "            ", cls: "tok-plain" },
            { text: "process", cls: "tok-fn" },
            { text: "(items[i]);", cls: "tok-plain" },
        ],
    },
    {
        num: 5,
        state: "normal",
        tokens: [{ text: "        }", cls: "tok-plain" }],
    },
    { num: 6, state: "normal", tokens: [{ text: "    }", cls: "tok-plain" }] },
    { num: 7, state: "normal", tokens: [{ text: "}", cls: "tok-plain" }] },
];

const simplifiedLines = [
    {
        num: 1,
        state: "simplified",
        tokens: [
            { text: "for ", cls: "tok-kw" },
            { text: "(", cls: "tok-plain" },
            { text: "auto", cls: "tok-type" },
            { text: "* item : items) {", cls: "tok-plain" },
        ],
    },
    {
        num: 2,
        state: "simplified",
        tokens: [
            { text: "    if ", cls: "tok-kw" },
            { text: "(item && item->", cls: "tok-plain" },
            { text: "isActive", cls: "tok-fn" },
            { text: "())", cls: "tok-plain" },
        ],
    },
    {
        num: 3,
        state: "normal",
        tokens: [
            { text: "        ", cls: "tok-plain" },
            { text: "process", cls: "tok-fn" },
            { text: "(item);", cls: "tok-plain" },
        ],
    },
    { num: 4, state: "normal", tokens: [{ text: "}", cls: "tok-plain" }] },
];

let transitionTimer = null;

const simplifiedTyper = useCodeTyper(ref(simplifiedLines), {
    charsPerSecond: 75,
});

const originalTyper = useCodeTyper(ref(originalLines), {
    charsPerSecond: 85,
    onComplete: () => {
        transitionTimer = window.setTimeout(() => {
            showSimplified.value = true;
            simplifiedTyper.restart();
        }, 260);
    },
});

function handleReplay() {
    if (transitionTimer) window.clearTimeout(transitionTimer);
    showSimplified.value = false;
    simplifiedTyper.stop();
    originalTyper.restart();
}

let stopObserve = null;

onMounted(() => {
    stopObserve = observeElementVisibility(containerRef, {
        onEnter: () => {
            if (!hasPlayed.value) {
                hasPlayed.value = true;
                originalTyper.start();
            } else if (!originalTyper.isDone.value) {
                originalTyper.start();
            } else if (showSimplified.value && !simplifiedTyper.isDone.value) {
                simplifiedTyper.start();
            }
        },
        onLeave: () => {
            originalTyper.stop();
            simplifiedTyper.stop();
        },
    });
});

onUnmounted(() => {
    stopObserve?.();
    if (transitionTimer) window.clearTimeout(transitionTimer);
});
</script>


<template>
    <article
        ref="containerRef"
        data-feature-index="1"
        class="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
        <!-- Left Column: Code Editors + Mascot -->
        <div class="min-w-0 lg:col-span-7">
            <div class="space-y-3">
                <CodeTypeEditor
                    filename="original.cpp"
                    badge="COMPLEX"
                    badge-tone="neutral"
                    :lines="originalLines"
                    :visible-chars="originalTyper.visibleChars.value"
                    :is-typing="originalTyper.isTyping.value"
                    :show-highlights="originalTyper.isDone.value"
                    :show-replay="true"
                    :min-rows="7"
                    @replay="handleReplay"
                />

                <div
                    :class="
                        showSimplified
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-45 translate-y-1'
                    "
                    class="transition-all duration-300 motion-reduce:transition-none"
                >
                    <CodeTypeEditor
                        filename="simplified.cpp"
                        badge="SIMPLIFIED"
                        badge-tone="violet"
                        :lines="simplifiedLines"
                        :visible-chars="simplifiedTyper.visibleChars.value"
                        :is-typing="simplifiedTyper.isTyping.value"
                        :show-highlights="simplifiedTyper.isDone.value"
                        :min-rows="4"
                    />
                </div>
            </div>

            <div class="mt-3 flex items-center justify-start gap-2.5 pr-1">
                <IkazuchiMascot pose="scratch" size="md" />
            </div>
        </div>

        <!-- Right Column: Feature Description -->
        <div class="flex flex-col justify-center lg:col-span-5 lg:-translate-y-4">
            <div
                class="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-violet-600"
            >
                <span>02</span>
                <span class="h-px w-5 bg-violet-300"></span>
                <span>SIMPLIFY</span>
            </div>

            <h3 class="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                Cleaner code. Better readability.
            </h3>

            <p class="mt-4 max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base">
                Complex code does not always mean better code. Simplify helps make code
                easier to understand and maintain.
            </p>

            <div class="mt-6 flex flex-wrap items-center gap-2.5 font-mono text-xs">
                <span class="rounded-xs border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-zinc-600">
                    Nesting: <strong class="text-zinc-900">3 → 1</strong>
                </span>

                <span class="rounded-xs border border-zinc-200 bg-[#FAFAFA] px-3 py-2 text-zinc-600">
                    Lines: <strong class="text-violet-700">7 → 4</strong>
                </span>
            </div>
        </div>
    </article>
</template>
