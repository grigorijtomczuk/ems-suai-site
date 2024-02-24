<template>
  <div class="container">
    <h1 class="heading">Проекты</h1>

    <div class="projects">
      <ProjectTile
        v-for="project_item in projects"
        :id="project_item.id"
        :title="project_item.title"
        :image-id="project_item.imageIds ? project_item.imageIds[0] : undefined"
      />
    </div>

    <div class="page-control">
      <PageControl />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IProject } from "@/types/api-types";

useHead({
  title: "Проекты",
});

const projects = (await useFetch("/api/projects?page=1&limit=12").then(
  (projects) => projects.data
)) as IProject[];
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
