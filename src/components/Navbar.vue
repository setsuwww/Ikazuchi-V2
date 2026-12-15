<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { RouterLink } from "vue-router";

defineProps({
  versionLabel: {
    type: String,
    default: "v1.0.0 Release",
  },
});

const SCROLL_THRESHOLD = 24;
const isScrolled = ref(false);

function updateScrollState() {
  isScrolled.value = window.scrollY > SCROLL_THRESHOLD;
}

onMounted(() => {
  updateScrollState();
  window.addEventListener("scroll", updateScrollState, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", updateScrollState);
});
</script>

<template>
  <header
    :class="isScrolled ? 'px-3 pt-3 sm:px-6 lg:px-8' : 'px-0 pt-0'"
    class="pointer-events-none sticky top-0 z-30 w-full transition-[padding] duration-300 ease-out motion-reduce:transition-none"
  >
    <div
      :class="
        isScrolled
          ? 'max-w-5xl rounded-full border border-zinc-200/90 bg-white/[0.88] shadow-[0_8px_24px_-10px_rgba(24,24,27,0.08)] backdrop-blur-md'
          : 'max-w-full rounded-none border-b border-zinc-200/80 bg-white/95 shadow-none backdrop-blur-sm'
      "
      class="pointer-events-auto mx-auto transition-all duration-300 ease-out motion-reduce:transition-none"
    >
      <div
        :class="isScrolled ? 'h-14 px-4 sm:px-6' : 'h-16 max-w-7xl px-4 sm:px-6 lg:px-8'"
        class="mx-auto flex items-center justify-between transition-[height,padding] duration-300 ease-out motion-reduce:transition-none"
      >
        <a href="#" class="flex items-center gap-2.5">
          <img
            src="/icon/icon.png"
            alt="Ikazuchi"
            class="h-14 w-14 object-contain"
          />
          <span class="font-semibold text-transparent bg-clip-text bg-linear-to-r from-violet-600 via-purple-500 to-violet-600">
              Ikazuchi.
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          class="hidden items-center gap-7 text-sm text-zinc-600 md:flex"
        >
          <RouterLink to="/" class="transition-colors hover:text-zinc-950">Home</RouterLink>
          <a href="#features" class="transition-colors hover:text-zinc-950">Features</a>
          <a href="#donate" class="transition-colors hover:text-zinc-950">Support</a>
          <a href="#download" class="transition-colors hover:text-zinc-950">Download</a>
          <RouterLink to="/changelog" class="transition-colors hover:text-zinc-950">Changelog</RouterLink>
        </nav>

        <div class="flex items-center gap-3">
          <a
            href="#download"
            class="rounded-sm border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
          >
            {{ versionLabel }}
          </a>
        </div>
      </div>
    </div>
  </header>
</template>
