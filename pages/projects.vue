<script setup lang="ts">
import type { IProject } from "@/types/api-types";

const projects = (await useFetch("/api/projects").then(
  (projects) => projects.data
)) as IProject[];
</script>

<template>
  <div>
    <h2>Projects</h2>
    <pre>{{ projects }}</pre>
  </div>
</template>
