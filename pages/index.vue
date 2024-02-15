<template>
  <NewsSlider />
  <div class="content">
    <AboutUs />
    <ProjectShowcase />
    <ContactForm />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "Главная",
});
</script>

<style scoped lang="scss">
.content {
  margin-top: 60px;
  margin-left: 15%;
  margin-right: 15%;
}
</style>
