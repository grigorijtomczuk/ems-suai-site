<template>
  <div class="container">
    <h1 class="heading">
      <span>Новости</span>
      <SvgoEdit class="heading_icon" />
    </h1>

    <!-- <div class="tags">
      <div class="tag" v-for="tag_item in tags">
        <Tag :name="tag_item.name" />
      </div>
    </div> -->

    <div class="news">
      <NewsTile
        v-for="(news_item, index) in news.data"
        :id="news_item.id"
        :title="news_item.title"
        :date="formatDateString(news_item.createdAt)"
        :image-id="news_item.imageIds ? news_item.imageIds[0] : undefined"
        is-admin
        @delete="removeListItem(index)"
      />
    </div>

    <div class="page-control">
      <PageControl v-model="pageNumber" :max-value="news.max_page!" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IGetAllNewsResponse, ITag } from "@/types/api-types";

useHead({
  title: "Новости",
});

// const tags = (await useFetch<ITag[]>("/api/tags").then(
//   (tags) => tags.data.value
// )) as ITag[];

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

function removeListItem(index: number) {
  // FIXME: Удаленные позиции оставлют пустое место, даже если есть записи на следующей странице
  news.value.data.splice(index, 1);
}
</script>

<style scoped lang="scss">
.container {
  margin: 0 auto;
  width: 90%;
  max-width: 1420px;
}

.heading {
  margin-top: 90px;
  font-size: 64px;
  font-weight: bold;
  &_icon {
    margin-bottom: 18px;
    margin-left: 24px;
    font-size: 72px;
    stroke: $color-primary;
  }

  @media (max-width: $media-mobile-breakpoint) {
    margin-top: 32px;
  }
}

// .tags {
//   display: flex;
//   flex-wrap: wrap;
//   gap: 8px;
//   margin-top: 25px;
// }

.news {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 35px;
}

.page-control {
  position: sticky;
  bottom: 48px;
  margin: 60px auto;
  width: fit-content;
}
</style>
