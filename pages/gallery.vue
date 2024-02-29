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
      <PageControl v-model="pageNumber" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IImage } from "@/types/api-types";

let pageNumber= ref(1);

watch(pageNumber, async (newVal, oldVal) => {
  console.log(newVal);
})

useHead({
  title: "Галерея",
});

const images = (await useFetch("/api/images").then(
  (projects) => projects.data
)) as IImage[];
</script>

<style scoped lang="scss">
.container {
  // width: 75%;
  width: 1420px;
  margin: 0 auto;
}

.heading {
  margin-top: 90px;
  font-weight: bold;
  font-size: 64px;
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
}

.page-control {
  width: fit-content;
  margin: 60px auto;
}
</style>
