<script setup>
defineProps({
    githubUrl: {
        type: String,
        default: "https://github.com/example/ikazuchi",
    },
});

const currentYear = new Date().getFullYear();
</script>

<template>
    <footer
        class="w-full border-t border-zinc-200 bg-zinc-50/70 px-4 py-10 text-zinc-600 sm:px-6 lg:px-8"
    >
        <div
            class="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center"
        >
            <!-- Left: Logo + Description -->
            <div class="max-w-sm">
                <a href="#" class="inline-flex items-center gap-2.5">
                    <img
                        src="/icon/icon.png"
                        alt="Ikazuchi"
                        class="h-8 w-8 object-contain"
                    />
                    <span
                        class="text-sm font-semibold tracking-tight text-zinc-950"
                    >
                        Ikazuchi
                    </span>
                </a>
                <p class="mt-2.5 text-xs leading-relaxed text-zinc-500">
                    A lightweight code optimization tool built for efficient
                    development workflows.
                </p>
            </div>

            <!-- Right: Navigation Links + Copyright -->
            <div class="flex flex-col gap-4 md:items-end">
                <nav
                    aria-label="Footer navigation"
                    class="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600"
                >
                    <RouterLink
                        to="/"
                        class="transition-colors hover:text-zinc-950"
                        >Home</RouterLink
                    >
                    <a
                        href="#features"
                        class="transition-colors hover:text-zinc-950"
                    >
                        Features
                    </a>
                    <a
                        href="#donate"
                        class="transition-colors hover:text-zinc-950"
                    >
                        Support
                    </a>
                    <a
                        href="#download"
                        class="transition-colors hover:text-zinc-950"
                    >
                        Download
                    </a>
                    <RouterLink
                        to="/changelog"
                        class="transition-colors hover:text-zinc-950"
                        >Changelog</RouterLink
                    >
                </nav>

                <p class="font-mono text-[11px] text-zinc-400">
                    © {{ currentYear }} Ikazuchi. All rights reserved.
                </p>
            </div>
        </div>
    </footer>
</template>
