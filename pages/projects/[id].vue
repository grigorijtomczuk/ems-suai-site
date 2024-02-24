<template>
  {{ project.title }}
  {{ project.createdAt }}
  {{ project.text }}
</template>

<script setup lang="ts">
import type { IProject } from "~/types/api-types";

const { id } = useRoute().params;
const project = (await useFetch(`/api/projects/${id}`).then(
  (project) => project.data
)) as IProject;
</script>

<style scoped lang="scss"></style>
