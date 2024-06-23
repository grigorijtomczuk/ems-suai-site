<template>
  <div class="container">
    <h1 class="heading">Галерея</h1>

    <div class="images">
      <div class="image"></div>
      <div class="image"></div>
      <div class="image"></div>
      <div class="image"></div>
      <div class="image"></div>
      <div class="image"></div>
      <div class="image"></div>
      <div class="image"></div>
      <div class="image"></div>
    </div>

    <div class="page-control">
      <PageControl v-model="pageNumber" :max-value="images.max_page!" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IGetAllImagesResponse } from "@/types/api-types";

useHead({
  title: "Галерея",
});

const limit = 12;
const images = useState<IGetAllImagesResponse>("images");
const pageNumber = useState("galleryPageNumber", () => 1);

await callOnce(async () => {
  images.value = await $fetch<IGetAllImagesResponse>(
    `/api/images?page=1&limit=${limit}`
  );
});

watch(pageNumber, async (newValue, oldValue) => {
  images.value = await $fetch<IGetAllImagesResponse>(
    `/api/images?page=${newValue}&limit=${limit}`
  );
});
</script>

<style scoped lang="scss">
.container {
  margin: 0 auto;
  width: 90%;
  max-width: 1420px;
}

.heading {
  margin-top: 90px;
  font-weight: bold;
  font-size: 64px;

  @media (max-width: $media-mobile-breakpoint) {
    margin-top: 32px;
  }
}

.images {
  display: flex;
  flex-wrap: wrap;
  gap: 22px;
  margin-top: 35px;
}

.image {
  flex: 0 0 calc(33.3% - 20px);
  width: 460px;
  height: 350px;
  border-radius: 25px;
  background-color: $color-background-mid;
  cursor: pointer;
  user-select: none;
  transition: $transition-normal;

  &:hover {
    filter: brightness(90%);
  }

  @media (max-width: $media-mobile-breakpoint) {
    flex: 0 0 100%;
  }
}

.page-control {
  position: sticky;
  bottom: 48px;
  margin: 60px auto;
  width: fit-content;
}
</style>
