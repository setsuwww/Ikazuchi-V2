<script setup>
import HeroSection from "./components/Hero-Section.vue";
import FeaturesSection from "./components/Features-Section.vue";
import MadeBy from "./components/Made-by-Section.vue";
import DownloadCTA from "./components/Download-CTA.vue";
</script>

<template>
    <HeroSection />
    <MadeBy />
    <FeaturesSection />
    <DownloadCTA
        :download-urls="{
            windows: '/releases/Ikazuchi-Setup-1.4.0.exe',
            linux: '/releases/Ikazuchi-1.4.0-x86_64.AppImage',
            macos: '/releases/Ikazuchi-1.4.0-universal.dmg',
        }"
    />
</template>
