<template>
  <div class="layout">
    <NavBar />
    <div class="container">
      <p class="heading">{{ error?.statusCode }}</p>
      <p class="text">Возникла ошибка</p>
      <div class="link">
        <NuxtLink class="link-oneline" to="/">На главную</NuxtLink>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

useHead({
  title: "Ошибка • ЛВВС 4 института",
});

const props = defineProps({
  error: Object as () => NuxtError,
});
</script>

<style scoped lang="scss">
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.container {
  width: fit-content;
  position: absolute;
  top: 35%;
  left: 50%;
  transform: translate(-50%, -35%);
  text-align: center;
}

.heading {
  font-weight: 700;
  font-size: 72px;
}

.text {
  font-size: 24px;
  margin-top: 12px;
}

.link {
  margin-top: 24px;
  font-size: 18px;
}
</style>
