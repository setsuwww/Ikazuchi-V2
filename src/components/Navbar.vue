<script setup>
defineProps({
  versionLabel: {
    type: String,
    default: "v1.4.0 Release",
  },
});
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/90 backdrop-blur-sm">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <a href="#" class="flex items-center gap-2.5">
        <img src="../assets/Icon.png" class="w-20 h-20" />
      </a>

      <nav aria-label="Primary navigation" class="hidden items-center gap-7 text-sm text-zinc-600 md:flex">
        <a href="#features" class="transition-colors hover:text-zinc-950">Features</a>
        <a href="#donate" class="transition-colors hover:text-zinc-950">Support</a>
        <a href="#download" class="transition-colors hover:text-zinc-950">Download</a>
      </nav>

      <div class="flex items-center gap-3">
        <a
          href="#download"
          class="rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
        >
          {{ versionLabel }}
        </a>
      </div>
    </div>
  </header>
</template>
