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
  margin-top: 60px;
  margin-left: 15%;
  margin-right: 15%;
}
</style>
