<script setup lang="ts">
import type { INews } from "@/types/api-types";

const news = (await useFetch("/api/news").then((news) => news.data)) as INews[];
</script>

<template>
  <div>
    <h2>News</h2>
    <pre>{{ news }}</pre>
  </div>
</template>
