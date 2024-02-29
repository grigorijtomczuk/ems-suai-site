<template>
  <div class="image-container">
    <img
      src="https://raw.githubusercontent.com/osef-art/osef-art.github.io/master/src/assets/wallpapers/canyon.jpg"
      alt=""
    />
    <UIMyGradient />
  </div>

  <div class="content">
    <h1 class="title">{{ project.title }}</h1>
    <p class="text">{{ project.text }}</p>
  </div>
</template>

<script setup lang="ts">
import type { IGetProjectResponse } from "~/types/api-types";

const { id } = useRoute().params;
const project = await useFetch<IGetProjectResponse>(`/api/projects/${id}`).then(
  (project) => project.data.value?.data!
);

useHead({
  title: project.title,
});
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
  }
}

.content {
  width: 1420px;
  margin: 0 auto;
  margin-bottom: 160px;
}

.title {
  font-size: 64px;
}

.text {
  margin-top: 20px;
  font-size: 24px;
  line-height: 36px;
}
</style>
