<template>
  <div class="layout">
    <NavBar />
    <NuxtPage />
    <Footer />
  </div>
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (title?: string) => `${title} • ЛВВС 4 института`,
});
</script>

<style scoped lang="scss">
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow: clip;
}
</style>
