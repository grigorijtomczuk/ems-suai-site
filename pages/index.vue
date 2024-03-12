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
  width: 90%;
  max-width: 1420px;
  margin-top: 60px;

  @media (max-width: $media-mobile-breakpoint) {
    margin-top: 16px;
  }
}
</style>

<style lang="scss">
h1 {
  @media (max-width: $media-mobile-breakpoint) {
    font-size: 32px !important;
    line-height: 28px !important;
  }
}
</style>
