<script setup lang="ts">
import type { NuxtError } from "#app";

useHead({
  title: "Ошибка • ЛВВС 4 института",
});

const props = defineProps({
  error: Object as () => NuxtError,
});
</script>

<template>
  <div>
    <h1>{{ error!.statusCode }}</h1>
    <NuxtLink to="/">На главную</NuxtLink>
  </div>
</template>
