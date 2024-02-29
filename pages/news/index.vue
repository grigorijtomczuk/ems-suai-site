<template>
  <div class="container">
    <h1 class="heading">Новости</h1>

    <div class="tags">
      <div class="tag" v-for="tag_item in tags">
        <Tag :name="tag_item.name" />
      </div>
    </div>

    <div class="news">
      <NewsTile
        v-for="news_item in news.data"
        :id="news_item.id"
        :title="news_item.title"
        :date="formatDateString(news_item.createdAt)"
        :image-id="news_item.imageIds ? news_item.imageIds[0] : undefined"
      />
    </div>

    <div class="page-control">
      <PageControl v-model="pageNumber" :max-value="news.max_page!" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IGetAllNewsResponse, ITag } from "@/types/api-types";

function formatDateString(dateString: string) {
  const date = new Date(dateString);
  return `
  ${date.toLocaleDateString("ru-RU")} ${date.toLocaleTimeString("ru-RU")}
  `;
}

useHead({
  title: "Новости",
});

const tags = (await useFetch<ITag[]>("/api/tags").then(
  (tags) => tags.data.value
)) as ITag[];

const limit = 12;
const news = useState<IGetAllNewsResponse>("news");
const pageNumber = useState("newsPageNumber", () => 1);

await callOnce(async () => {
  news.value = await $fetch<IGetAllNewsResponse>(
    `/api/news?page=1&limit=${limit}`
  );
});

watch(pageNumber, async (newValue, oldValue) => {
  news.value = await $fetch<IGetAllNewsResponse>(
    `/api/news?page=${newValue}&limit=${limit}`
  );
});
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

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 25px;
}

.news {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 35px;
}

.page-control {
  width: fit-content;
  margin: 60px auto;
}
</style>
