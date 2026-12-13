<script setup>
import NavbarSection from "./components/Navbar.vue";
import HeroSection from "./components/Hero-Section.vue";
import FeaturesSection from "./components/Features-Section.vue";
import DownloadCTA from "./components/Download-CTA.vue";
</script>

<template>
  <main class="min-h-screen bg-white antialiased">
    <NavbarSection />
    <HeroSection />
    <FeaturesSection />
    <DownloadCTA
      :download-urls="{
        windows: '/releases/Ikazuchi-Setup-1.4.0.exe',
        linux: '/releases/Ikazuchi-1.4.0-x86_64.AppImage',
        macos: '/releases/Ikazuchi-1.4.0-universal.dmg',
      }"
    />
  </main>
</template>
