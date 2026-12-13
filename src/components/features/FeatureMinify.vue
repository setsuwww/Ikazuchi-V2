<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import IkazuchiMascot from "../mascot/IkazuchiMascot.vue";
import CodeTypeEditor from "./CodeTypeEditor.vue";
import {
    useCodeTyper,
    observeElementVisibility,
} from "../scripts/Features-section-script.js";

const ORIGINAL_SIZE_KB = 24.8;
const MINIFIED_SIZE_KB = 12.3;

const containerRef = ref(null);

// State machine:
// 'idle' -> 'running_before' -> 'waiting_transition' -> 'running_after' -> 'completed'
const phase = ref("idle");
const viewMode = ref("before"); // 'before' | 'after'
const displayedSizeKB = ref(ORIGINAL_SIZE_KB);

const reductionPercent = computed(() => {
    const ratio =
        ((ORIGINAL_SIZE_KB - MINIFIED_SIZE_KB) / ORIGINAL_SIZE_KB) * 100;
    return ratio.toFixed(1);
});

const isCompleted = computed(() => phase.value === "completed");

const beforeLines = [
    {
        num: 1,
        state: "normal",
        tokens: [
            { text: ".card-header", cls: "tok-fn" },
            { text: " {", cls: "tok-plain" },
        ],
    },
    {
        num: 2,
        state: "normal",
        tokens: [
            { text: "  ", cls: "tok-plain" },
            { text: "font-size", cls: "tok-type" },
            { text: ": ", cls: "tok-plain" },
            { text: "18px", cls: "tok-num" },
            { text: ";", cls: "tok-plain" },
        ],
    },
    {
        num: 3,
        state: "normal",
        tokens: [
            { text: "  ", cls: "tok-plain" },
            { text: "font-weight", cls: "tok-type" },
            { text: ": ", cls: "tok-plain" },
            { text: "600", cls: "tok-num" },
            { text: ";", cls: "tok-plain" },
        ],
    },
    {
        num: 4,
        state: "normal",
        tokens: [
            { text: "  ", cls: "tok-plain" },
            { text: "color", cls: "tok-type" },
            { text: ": ", cls: "tok-plain" },
            { text: "#18181b", cls: "tok-str" },
            { text: ";", cls: "tok-plain" },
        ],
    },
    { num: 5, state: "normal", tokens: [{ text: "}", cls: "tok-plain" }] },
    { num: 6, state: "normal", tokens: [{ text: " ", cls: "tok-plain" }] },
    {
        num: 7,
        state: "normal",
        tokens: [
            { text: ".card-description", cls: "tok-fn" },
            { text: " {", cls: "tok-plain" },
        ],
    },
    {
        num: 8,
        state: "normal",
        tokens: [
            { text: "  ", cls: "tok-plain" },
            { text: "margin", cls: "tok-type" },
            { text: ": ", cls: "tok-plain" },
            { text: "8px 0 16px", cls: "tok-num" },
            { text: ";", cls: "tok-plain" },
        ],
    },
    {
        num: 9,
        state: "normal",
        tokens: [
            { text: "  ", cls: "tok-plain" },
            { text: "font-size", cls: "tok-type" },
            { text: ": ", cls: "tok-plain" },
            { text: "14px", cls: "tok-num" },
            { text: ";", cls: "tok-plain" },
        ],
    },
    {
        num: 10,
        state: "normal",
        tokens: [
            { text: "  ", cls: "tok-plain" },
            { text: "color", cls: "tok-type" },
            { text: ": ", cls: "tok-plain" },
            { text: "#71717a", cls: "tok-str" },
            { text: ";", cls: "tok-plain" },
        ],
    },
    { num: 11, state: "normal", tokens: [{ text: "}", cls: "tok-plain" }] },
];

const afterLines = [
    {
        num: 1,
        state: "minified",
        tokens: [
            { text: ".card-header", cls: "tok-fn" },
            { text: "{", cls: "tok-plain" },
            { text: "font-size", cls: "tok-type" },
            { text: ":", cls: "tok-plain" },
            { text: "18px", cls: "tok-num" },
            { text: ";", cls: "tok-plain" },
            { text: "font-weight", cls: "tok-type" },
            { text: ":", cls: "tok-plain" },
            { text: "600", cls: "tok-num" },
            { text: ";", cls: "tok-plain" },
            { text: "color", cls: "tok-type" },
            { text: ":", cls: "tok-plain" },
            { text: "#18181b", cls: "tok-str" },
            { text: "}", cls: "tok-plain" },
            { text: ".card-descript...", cls: "tok-fn" },
        ],
    },
    {
        num: 2,
        state: "normal",
        tokens: [
            { text: "// Minimized long code ...", cls: "tok-cmt" },
        ],
    },
];

const activeLines = computed(() =>
    viewMode.value === "before" ? beforeLines : afterLines,
);

let sizeRafId = null;
let transitionTimerId = null;
let stopObserve = null;

function prefersReducedMotion() {
    return (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
}

function clearTimersAndCounters() {
    if (transitionTimerId !== null) {
        window.clearTimeout(transitionTimerId);
        transitionTimerId = null;
    }
    if (sizeRafId !== null) {
        window.cancelAnimationFrame(sizeRafId);
        sizeRafId = null;
    }
}

function animateSizeCounter(fromVal, toVal, durationMs = 520) {
    if (sizeRafId !== null) {
        window.cancelAnimationFrame(sizeRafId);
        sizeRafId = null;
    }
    const startTime = performance.now();

    const tick = (now) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        displayedSizeKB.value = Number(
            (fromVal + (toVal - fromVal) * eased).toFixed(1),
        );

        if (progress < 1) {
            sizeRafId = window.requestAnimationFrame(tick);
        } else {
            displayedSizeKB.value = toVal;
            sizeRafId = null;
        }
    };

    sizeRafId = window.requestAnimationFrame(tick);
}

function startAfterPhase() {
    phase.value = "running_after";
    viewMode.value = "after";
    animateSizeCounter(ORIGINAL_SIZE_KB, MINIFIED_SIZE_KB, 540);
    typer.restart();
}

const typer = useCodeTyper(activeLines, {
    charsPerSecond: 140,
    onComplete: () => {
        if (phase.value === "running_before") {
            phase.value = "waiting_transition";
            transitionTimerId = window.setTimeout(() => {
                transitionTimerId = null;
                startAfterPhase();
            }, 360);
        } else if (phase.value === "running_after") {
            displayedSizeKB.value = MINIFIED_SIZE_KB;
            phase.value = "completed";
        }
    },
});

function selectManualMode(targetMode) {
    if (!isCompleted.value) return;
    clearTimersAndCounters();
    typer.stop();
    viewMode.value = targetMode;
    displayedSizeKB.value =
        targetMode === "before" ? ORIGINAL_SIZE_KB : MINIFIED_SIZE_KB;
    typer.finishImmediately();
}

function handleReplay() {
    clearTimersAndCounters();
    typer.stop();

    if (prefersReducedMotion()) {
        viewMode.value = "after";
        displayedSizeKB.value = MINIFIED_SIZE_KB;
        phase.value = "completed";
        typer.finishImmediately();
        return;
    }

    viewMode.value = "before";
    displayedSizeKB.value = ORIGINAL_SIZE_KB;
    phase.value = "running_before";
    typer.restart();
}

onMounted(() => {
    stopObserve = observeElementVisibility(containerRef, {
        onEnter: () => {
            if (phase.value === "completed") return;

            if (phase.value === "idle") {
                if (prefersReducedMotion()) {
                    viewMode.value = "after";
                    displayedSizeKB.value = MINIFIED_SIZE_KB;
                    phase.value = "completed";
                    typer.finishImmediately();
                    return;
                }
                viewMode.value = "before";
                displayedSizeKB.value = ORIGINAL_SIZE_KB;
                phase.value = "running_before";
                typer.start();
                return;
            }

            if (phase.value === "waiting_transition") {
                transitionTimerId = window.setTimeout(() => {
                    transitionTimerId = null;
                    startAfterPhase();
                }, 280);
                return;
            }

            // Lanjutkan mengetik dari progres terakhir jika masih running_before / running_after
            typer.start();
        },
        onLeave: () => {
            if (phase.value === "completed" || phase.value === "idle") return;

            if (
                phase.value === "waiting_transition" &&
                transitionTimerId !== null
            ) {
                window.clearTimeout(transitionTimerId);
                transitionTimerId = null;
                return;
            }

            typer.stop();
        },
    });
});

onUnmounted(() => {
    stopObserve?.();
    clearTimersAndCounters();
    typer.stop();
});
</script>

<template>
    <article
        ref="containerRef"
        data-feature-index="0"
        class="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
        <!-- Left Column -->
        <div
            class="flex flex-col justify-center lg:col-span-5"
        >
            <div
                class="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-violet-600"
            >
                <span>01</span>
                <span class="h-px w-5 bg-violet-300"></span>
                <span>MINIFY</span>
            </div>

            <h3
                class="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
            >
                Less code. Same functionality.
            </h3>

            <p
                class="mt-4 max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base"
            >
                Large code files can make your projects unnecessarily heavy.
                Minify helps remove unnecessary characters and whitespace while
                preserving the code's intended behavior.
            </p>

            <!-- File Size Indicator -->
            <div
                class="mt-6 flex flex-wrap items-center gap-2.5 font-mono text-xs"
            >
                <div
                    class="rounded-xs border border-zinc-200 bg-[#FAFAFA] px-2 py-1 text-zinc-600"
                >
                    Original:
                    <strong class="font-semibold text-zinc-900"
                        >{{ ORIGINAL_SIZE_KB.toFixed(1) }} KB</strong
                    >
                </div>
                <span class="text-zinc-400">→</span>
                <div
                    :class="
                        viewMode === 'after'
                            ? 'border-violet-300 bg-violet-50 text-violet-700'
                            : 'border-zinc-200 bg-[#FAFAFA] text-zinc-600'
                    "
                    class="rounded-xs border px-2 py-1 transition-colors duration-200"
                >
                    {{ viewMode === "after" ? "Minified" : "Current" }}:
                    <strong class="font-semibold"
                        >{{ displayedSizeKB.toFixed(1) }} KB</strong
                    >
                </div>
                <span
                    v-if="viewMode === 'after'"
                    class="rounded-xs border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-700"
                >
                    -{{ reductionPercent }}%
                </span>
            </div>

            <!-- Segmented Control: BEFORE | AFTER (Aktif setelah animasi awal selesai) -->
            <div
                role="group"
                aria-label="Toggle CSS view mode"
                class="mt-4 inline-flex w-fit self-start items-center rounded-xs border border-zinc-200 bg-[#F4F4F5] p-0.5 font-mono text-[11px]"
            >
                <button
                    type="button"
                    :disabled="!isCompleted"
                    @click="selectManualMode('before')"
                    :class="[
                        viewMode === 'before'
                            ? 'bg-white text-zinc-900 shadow-xs'
                            : 'text-zinc-500 hover:text-zinc-800',
                        !isCompleted ? 'cursor-not-allowed opacity-60' : '',
                    ]"
                    class="rounded-xs px-3 py-1 font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                >
                    BEFORE
                </button>
                <button
                    type="button"
                    :disabled="!isCompleted"
                    @click="selectManualMode('after')"
                    :class="[
                        viewMode === 'after'
                            ? 'bg-white text-violet-700 shadow-xs'
                            : 'text-zinc-500 hover:text-zinc-800',
                        !isCompleted ? 'cursor-not-allowed opacity-60' : '',
                    ]"
                    class="rounded-xs px-3 py-1 font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                >
                    AFTER
                </button>
            </div>
        </div>

        <!-- Right Column -->
        <div class="relative min-w-0 lg:col-span-7">
            <CodeTypeEditor
                filename="card.css"
                :badge="viewMode === 'before' ? 'ORIGINAL' : 'MINIFIED'"
                :badge-tone="viewMode === 'after' ? 'violet' : 'neutral'"
                :lines="activeLines"
                :visible-chars="typer.visibleChars.value"
                :is-typing="typer.isTyping.value"
                :show-highlights="viewMode === 'after' && typer.isDone.value"
                :show-replay="true"
                :min-rows="14"
                @replay="handleReplay"
            />

            <!-- Mascot: tidak memengaruhi tinggi grid -->
            <div
                class="absolute right-1 top-full mt-3 flex items-center justify-end"
            >
                <IkazuchiMascot pose="idle" size="md" />
            </div>
        </div>
    </article>
</template>
