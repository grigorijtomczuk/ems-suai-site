<template>
  {{ news.title }}
  {{ tags }}
  {{ news.createdAt }}
  {{ news.text }}
</template>

<script setup lang="ts">
import type { INews, ITag } from "~/types/api-types";

const { id } = useRoute().params;
const news = (await useFetch(`/api/news/${id}`).then(
  (news) => news.data
)) as INews;

const tags = [] as ITag[];
if (news.tagIds) {
  for (const tagId of news.tagIds) {
    const tag = (await useFetch(`/api/tags/${tagId}`).then(
      (tag) => tag.data
    )) as ITag;
    tags.push(tag);
  }
}
</script>

<style scoped lang="scss"></style>
