<template>
  <div class="container">
    <h1 class="heading">Проекты</h1>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: "auth",
});

useHead({
  title: "Проекты",
});
</script>

<style scoped lang="scss">
.container {
  width: 1420px;
  margin: 0 auto;
}

.heading {
  margin-top: 90px;
  font-weight: bold;
  font-size: 64px;
}
</style>
