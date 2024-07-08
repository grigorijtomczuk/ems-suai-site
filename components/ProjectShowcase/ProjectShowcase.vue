<template>
  <h1>Наши проекты</h1>
  <ProjectShowcaseProjectCard
    class="proj_card"
    v-for="(project, index) in showcasedProjects"
    :id="project.id"
    :key="index"
    :title="project.title"
    :description="project.text"
    :img="images[index]"
    :class="{ left: (index + 1) % 2 == 0 }"
  />
  <UIMyButton class="btn" opaque @click="navigateTo('/projects')"
    >ПОКАЗАТЬ БОЛЬШЕ</UIMyButton
  >
</template>

<script setup lang="ts">
import type { IGetAllProjectsResponse, IProject } from "~/types/api-types";
import CameraImage from "~/assets/images/project-showcase/camera.png";
import CircuitImage from "~/assets/images/project-showcase/circuit.png";
import ServerImage from "~/assets/images/project-showcase/server.png";

const allProjects = useState<IGetAllProjectsResponse>();

await callOnce(async () => {
  allProjects.value = await $fetch<IGetAllProjectsResponse>(`/api/projects`);
});

// FIXME: getProjectsShowcase API call
const showcasedProjects = ref<IProject[]>(
  allProjects.value.data.filter((project) => project.isOnShowcase)
);

// FIXME: Use Project main image
const images = [CameraImage, CircuitImage, ServerImage];
</script>

<style scoped lang="scss">
h1 {
  font-size: 48px;
  line-height: 64px;
  margin-bottom: 30px;
}

.btn {
  display: block;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 30px;
}

.proj_card {
  margin-bottom: 100px;
  margin-right: 5%;

  @media (max-width: $media-mobile-breakpoint) {
    margin-bottom: 36px;
  }
}

.proj_card:nth-child(odd) {
  display: flex;
  margin-left: 5%;
  margin-right: 0%;
}
</style>
