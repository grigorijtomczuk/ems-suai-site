<template>
  <NavBar />
  <NuxtPage />
  <Footer />
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (title?: string) => `${title} • ЛВВС 4 института`,
});
</script>
