<script setup>
import IkazuchiMascot from "../mascot/IkazuchiMascot.vue";

defineProps({
  buyMeACoffeeUrl: {
    type: String,
    default: "https://buymeacoffee.com/your-ikazuchi-handle",
  },
  supportUrl: {
    type: String,
    default: "#support-development",
  },
  githubUrl: {
    type: String,
    default: "https://github.com/your-org/ikazuchi",
  },
});
</script>

<template>
  <div
    id="donate"
    class="mx-auto max-w-4xl border-t border-zinc-800/80 px-4 py-24 text-center sm:px-6 lg:px-8 lg:py-32"
  >
    <div class="flex justify-center">
      <IkazuchiMascot pose="idle" size="lg" />
    </div>

    <h2 class="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
      Support Ikazuchi.
    </h2>

    <p class="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
      Ikazuchi is built with passion to make your development workflow easier.
      If you find it useful, consider supporting its continued development.
    </p>

    <div class="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <a
        :href="buyMeACoffeeUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
      >
        <span>Buy Me a Coffee</span>
      </a>

      <a
        :href="supportUrl"
        class="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 px-5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
      >
        Support Development
      </a>

      <a
        :href="githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-zinc-800 px-5 text-sm font-medium text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.31 3.44 9.81 8.21 11.4.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58C20.57 22.31 24 17.81 24 12.5 24 5.87 18.63.5 12 .5Z" />
        </svg>
        <span>GitHub</span>
      </a>
    </div>
  </div>
</template>
