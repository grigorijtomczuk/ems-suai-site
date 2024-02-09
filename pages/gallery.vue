<script setup lang="ts">
import type { IImage } from "@/types/api-types";

const images = (await useFetch("/api/images").then(
  (images) => images.data
)) as IImage[];
</script>

<template>
  <div>
    <h2>Gallery</h2>
    <pre>{{ images }}</pre>
  </div>
</template>
