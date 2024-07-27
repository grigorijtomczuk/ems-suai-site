<template>
  <div class="container">
    <h1 class="heading">
      <span>Проекты</span>
      <SvgoEdit class="heading_icon" />
    </h1>

    <div class="projects">
      <ProjectTile
        v-for="(project_item, index) in projects.data"
        :id="project_item.id"
        :title="project_item.title"
        :image-id="project_item.imageIds ? project_item.imageIds[0] : undefined"
        is-admin
        @delete="removeListItem(index)"
      />
    </div>

    <div class="page-control">
      <PageControl v-model="pageNumber" :max-value="projects.max_page!" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IGetAllProjectsResponse } from "@/types/api-types";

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

function removeListItem(index: number) {
  // FIXME: Удаленные позиции оставлют пустое место, даже если есть записи на следующей странице
  projects.value.data.splice(index, 1);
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

.projects {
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
