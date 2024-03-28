<template>
  <div class="container">
    <h1 class="heading">Проекты</h1>

    <div class="projects">
      <ProjectTile
        v-for="project_item in projects.data"
        :id="project_item.id"
        :title="project_item.title"
        :image-id="project_item.imageIds ? project_item.imageIds[0] : undefined"
      />
    </div>

    <div class="page-control">
      <PageControl v-model="pageNumber" :max-value="projects.max_page!" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IGetAllProjectsResponse } from "@/types/api-types";

definePageMeta({
  middleware: "auth",
});

useHead({
  title: "Проекты",
});

const limit = 12;
const projects = useState<IGetAllProjectsResponse>("projects");
const pageNumber = useState("projectsPageNumber", () => 1);

await callOnce(async () => {
  projects.value = await $fetch<IGetAllProjectsResponse>(
    `/api/projects?page=1&limit=${limit}`
  );
});

watch(pageNumber, async (newValue, oldValue) => {
  projects.value = await $fetch<IGetAllProjectsResponse>(
    `/api/projects?page=${newValue}&limit=${limit}`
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

.projects {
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
