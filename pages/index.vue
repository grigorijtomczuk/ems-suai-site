<template>
  <KinesisContainer>
    <NewsSlider />
    <div class="content">
      <AboutUs />
      <Player />
      <ProjectShowcase />
      <ContactForm />
    </div>
  </KinesisContainer>
</template>

<script setup lang="ts">
useHead({
  title: "Главная",
});
</script>

<style scoped lang="scss">
.content {
  margin: 0 auto;
  width: 1420px;
  margin-top: 60px;
}
</style>
