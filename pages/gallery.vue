<template>
  <div>
    <h2>Gallery</h2>
    <pre>{{ images }}</pre>
  </div>
</template>

<script setup lang="ts">
import type { IImage } from "@/types/api-types";

useHead({
  title: "Галерея",
});

const images = (await useFetch("/api/images").then(
  (images) => images.data
)) as IImage[];
</script>
