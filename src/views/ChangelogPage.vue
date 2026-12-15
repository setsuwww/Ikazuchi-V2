<script setup>
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import {
  ArrowLeft,
  Calendar,
  History,
  Layers,
  Sparkles,
  Wrench,
  Check,
} from "lucide-vue-next";

const activeFilter = ref("all");

const filterOptions = [
  { id: "all", label: "All updates" },
  { id: "added", label: "Added" },
  { id: "improved", label: "Improved" },
  { id: "fixed", label: "Fixed" },
];

const releases = [
  {
    version: "v1.2.0",
    latest: true,
    date: "May 2025",
    title: "Unified Simplify Workspace & Mascot Integration",
    summary:
      "Penyederhanaan alur kerja Code Simplify menjadi satu antrean terpadu serta kehadiran mascot Ikazuchi pada halaman Overview.",
    changes: [
      {
        type: "added",
        text: "Menyatukan input file batch dan IDE comparison ke dalam satu tabel queue yang saling tersinkronisasi.",
      },
      {
        type: "added",
        text: "Menambahkan tab IDE yang dapat digeser kiri/kanan beserta editor output yang dapat diedit langsung dan tombol Apply All.",
      },
      {
        type: "added",
        text: "Integrasi mascot Ikazuchi pada welcome section dengan interaksi pose dan speech bubble.",
      },
      {
        type: "improved",
        text: "Menyeragamkan tampilan card, tombol, dan modal konfirmasi mengikuti standar UI Optimizer.",
      },
    ],
  },
  {
    version: "v1.1.0",
    latest: false,
    date: "April 2025",
    title: "Batch Processing & Rust Engine Enhancements",
    summary:
      "Peningkatan performa pemrosesan banyak file sekaligus dengan pelaporan progres real-time dan estimasi penghematan ukuran.",
    changes: [
      {
        type: "added",
        text: "Menambahkan dukungan scan folder rekursif dengan mempertahankan struktur direktori pada output.",
      },
      {
        type: "added",
        text: "Menambahkan kartu statistik progres (Succeeded, Cancelled, Failed) dan perbandingan ukuran file.",
      },
      {
        type: "improved",
        text: "Optimasi pipeline minifikasi untuk file Vue, TypeScript, JSX, dan Svelte.",
      },
      {
        type: "fixed",
        text: "Memperbaiki status tombol cancel yang terkadang tertinggal saat batch dibatalkan lebih awal.",
      },
    ],
  },
  {
    version: "v1.0.0",
    latest: false,
    date: "March 2025",
    title: "Initial Desktop Release",
    summary:
      "Rilis perdana Ikazuchi sebagai studio optimasi kode lokal berbasis Tauri, Rust, dan Vue.",
    changes: [
      {
        type: "added",
        text: "Engine Minify & Optimizer lokal berbasis Rust untuk HTML, CSS, JavaScript, TypeScript, dan JSON.",
      },
      {
        type: "added",
        text: "Fitur AST-powered Code Simplify untuk menyederhanakan logika kode tanpa mengubah perilaku program.",
      },
      {
        type: "added",
        text: "Dukungan drag-and-drop file native dan penyimpanan pengaturan lokal aplikasi.",
      },
    ],
  },
];

const filteredReleases = computed(() => {
  if (activeFilter.value === "all") return releases;

  return releases
    .map((release) => ({
      ...release,
      changes: release.changes.filter(
        (change) => change.type === activeFilter.value
      ),
    }))
    .filter((release) => release.changes.length > 0);
});

const badgeStyles = {
  added: "border-violet-200 bg-violet-50 text-violet-700",
  improved: "border-zinc-300 bg-zinc-100 text-zinc-700",
  fixed: "border-zinc-200 bg-white text-zinc-600",
};

const badgeLabels = {
  added: "Added",
  improved: "Improved",
  fixed: "Fixed",
};

const badgeIcons = {
  added: Sparkles,
  improved: Wrench,
  fixed: Check,
};
</script>

<template>
  <section class="mx-auto w-full max-w-350 space-y-7 p-8">
    <!-- Header -->
    <header
      class="flex flex-col gap-5 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end sm:justify-between"
    >
      <div class="space-y-2.5">
        <div class="flex items-center gap-2">
          <span
            class="inline-flex items-center gap-1.5 rounded-sm border border-violet-200 bg-violet-50 px-2 py-0.5 text-[11px] font-medium text-violet-700"
          >
            <History :size="12" />
            Release Notes
          </span>

          <span
            class="inline-flex items-center rounded-sm border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-[11px] font-medium tabular-nums text-zinc-700"
          >
            {{ releases[0]?.version }}
          </span>
        </div>

        <h1 class="text-2xl font-semibold tracking-tight text-zinc-900">
          Changelog
        </h1>

        <p class="max-w-xl text-sm leading-6 text-zinc-500">
          Catatan pembaruan fitur, peningkatan performa, dan perbaikan bug dari
          setiap versi aplikasi Ikazuchi.
        </p>
      </div>

      <RouterLink
        to="/"
        class="inline-flex h-9 shrink-0 items-center gap-2 self-start rounded-xs border border-zinc-200 bg-white px-3.5 text-xs font-medium text-zinc-700 shadow-xs transition hover:border-zinc-300 hover:bg-zinc-50 sm:self-auto"
      >
        <ArrowLeft :size="14" />
        Back to Overview
      </RouterLink>
    </header>

    <!-- Filter Bar -->
    <div
      class="flex flex-wrap items-center justify-between gap-3 rounded-xs border border-zinc-200 bg-white px-4 py-3 shadow-xs"
    >
      <div class="flex items-center gap-2 text-xs text-zinc-500">
        <Layers :size="14" class="text-violet-600" />
        <span>
          Showing
          <span class="font-semibold tabular-nums text-zinc-900">
            {{ filteredReleases.length }}
          </span>
          release(s)
        </span>
      </div>

      <div class="flex flex-wrap items-center gap-1.5">
        <button
          v-for="option in filterOptions"
          :key="option.id"
          type="button"
          class="rounded-xs px-3 py-1.5 text-xs font-medium transition"
          :class="
            activeFilter === option.id
              ? 'bg-violet-700 text-white'
              : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
          "
          @click="activeFilter = option.id"
        >
          {{ option.label }}
        </button>
      </div>
    </div>

    <!-- Timeline Releases -->
    <div class="relative space-y-5 pl-0 md:pl-6">
      <!-- Vertical line (desktop) -->
      <div
        aria-hidden="true"
        class="absolute top-2 bottom-2 left-2 hidden w-px bg-zinc-200 md:block"
      />

      <article
        v-for="release in filteredReleases"
        :key="release.version"
        class="relative rounded-xs border border-zinc-200 bg-white shadow-xs"
      >
        <!-- Timeline Dot (desktop) -->
        <span
          aria-hidden="true"
          class="absolute top-5 -left-[21px] hidden h-2.5 w-2.5 rounded-sm border md:block"
          :class="
            release.latest
              ? 'border-violet-700 bg-violet-600'
              : 'border-zinc-300 bg-white'
          "
        />

        <!-- Card Header -->
        <div
          class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 px-5 py-4"
        >
          <div class="flex flex-wrap items-center gap-2.5">
            <span
              class="inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-semibold tabular-nums"
              :class="
                release.latest
                  ? 'bg-violet-700 text-white'
                  : 'border border-zinc-200 bg-zinc-100 text-zinc-800'
              "
            >
              {{ release.version }}
            </span>

            <span
              v-if="release.latest"
              class="inline-flex items-center rounded-sm border border-violet-200 bg-violet-50 px-2 py-0.5 text-[11px] font-medium text-violet-700"
            >
              Latest
            </span>

            <h2 class="text-sm font-semibold text-zinc-900">
              {{ release.title }}
            </h2>
          </div>

          <div
            class="inline-flex items-center gap-1.5 text-xs tabular-nums text-zinc-500"
          >
            <Calendar :size="13" class="text-zinc-400" />
            <span>{{ release.date }}</span>
          </div>
        </div>

        <!-- Card Body -->
        <div class="space-y-4 p-5">
          <p class="text-xs leading-5 text-zinc-500">
            {{ release.summary }}
          </p>

          <ul class="divide-y divide-zinc-100 rounded-xs border border-zinc-100">
            <li
              v-for="(change, index) in release.changes"
              :key="`${release.version}-${index}`"
              class="flex items-start gap-3 px-4 py-3"
            >
              <span
                class="mt-0.5 inline-flex w-22 shrink-0 items-center justify-center gap-1 rounded-sm border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide"
                :class="badgeStyles[change.type]"
              >
                <component :is="badgeIcons[change.type]" :size="11" />
                {{ badgeLabels[change.type] }}
              </span>

              <p class="text-xs leading-5 text-zinc-700">
                {{ change.text }}
              </p>
            </li>
          </ul>
        </div>
      </article>
    </div>
  </section>
</template>
