<template>
  <div class="image-container">
    <img
      src="https://raw.githubusercontent.com/osef-art/osef-art.github.io/master/src/assets/wallpapers/canyon.jpg"
      alt=""
    />
    <UIMyGradient />
  </div>

  <div class="content">
    <h1 class="title">{{ news.title }}</h1>

    <div v-if="news.tags.length !== 0" class="tags">
      <Tag
        v-for="(tagItem, index) in news.tags"
        :key="tagItem.id"
        :name="tagItem.name"
        class="tag"
      >
      </Tag>
    </div>

    <p class="time">{{ formatedDate }}</p>

    <p class="text">{{ news.text }}</p>
  </div>
</template>

<script setup lang="ts">
import type { IGetNewsResponse } from "~/types/api-types";

const { id } = useRoute().params;
const news = await useFetch<IGetNewsResponse>(`/api/news/${id}`).then(
  (news) => news.data.value?.data!
);

useHead({
  title: news.title,
});

const formatedDate = formatDateString(news.createdAt);
</script>

<style scoped lang="scss">
.image-container {
  position: relative;
  user-select: none;
  & img {
    object-fit: cover;
    width: 100%;
    height: 600px;
    z-index: -2;
    @media (max-width: $media-mobile-breakpoint) {
      height: 300px;
    }
  }
}

.content {
  margin: 0 auto;
  width: 90%;
  max-width: 1420px;
}

.title {
  font-size: 64px;
}

.tags {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.time {
  margin-top: 16px;
  color: $color-secondary;
}

.text {
  margin: 20px 0;
  font-size: 24px;
  line-height: 36px;
}
</style>
