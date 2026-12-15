<script setup>
import NavbarSection from "./components/Navbar.vue";
import FooterSection from "./components/Footer.vue";
</script>

<template>
  <div class="min-h-screen bg-white antialiased">
    <NavbarSection />
    <main>
      <RouterView />
    </main>
    <FooterSection />
  </div>
</template>
