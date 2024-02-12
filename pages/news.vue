<template>
  <div>
    <h2>News</h2>
    <pre>{{ news }}</pre>
  </div>
</template>

<script setup lang="ts">
import type { INews } from "@/types/api-types";

useHead({
  title: "Новости",
});

const news = (await useFetch("/api/news").then((news) => news.data)) as INews[];
</script>
