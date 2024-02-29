<template>
  <div class="image-container">
    <img src="https://raw.githubusercontent.com/osef-art/osef-art.github.io/master/src/assets/wallpapers/canyon.jpg"
      alt="" />
    <UIMyGradient />
  </div>

  <div class="content">
    <h1 class="title">{{ news.title }}</h1>

    <div class="tags">
      <Tag v-for="(tagItem, index) in news.tags" :key="tagItem.id" :name="tagItem.name" class="tag">
      </Tag>
    </div>

    <p class="time">{{ formatedDate }}</p>

    <p class="text"> {{ news.text }} </p>
  </div>
</template>

<script setup lang="ts">
import type { INews, ITag } from "~/types/api-types";

function formatDateString(dateString: string) {
  const date = new Date(dateString);
  return `
  ${date.toLocaleDateString("ru-RU")} ${date.toLocaleTimeString("ru-RU")}
  `;
}

const { id } = useRoute().params;
const news = (await useFetch<INews>(`/api/news/${id}`).then(
  (news) => news.data.value
)) as INews;

const formatedDate = formatDateString(news.createdAt)
</script>

<style scoped lang="scss">
.image-container {
  position: relative;
  user-select: none;

  img {
    object-fit: cover;
    width: 100%;
    height: 600px;
    z-index: -2;
  }
}

.tags {
  margin-top: 10px;
  display: flex;
  gap: 5px;
}

.title {
  font-size: 64px;
}

.time {
  margin-top: 10px;
  color: $color-secondary;
}

.text {
  margin-top: 20px;
  font-size: 24px;
}

.content {
  margin-left: 15%;
  margin-right: 15%;
}
</style>

