<template>
  <div class="slide">
    <div class="img-text">
      <p class="text">{{ label }}</p>
      <UIMyButton
        class="more-btn"
        transparent
        @click="navigateTo(`/news/${id}`)"
        >ПОДРОБНЕЕ</UIMyButton
      >
    </div>
    <img :src="img" alt="" />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  id: number;
  label: string;
  img?: string;
}>();
</script>

<style scoped lang="scss">
.slide {
  user-select: none;
}

img {
  object-fit: cover;
  width: 100%;
  height: 600px;
  z-index: -2;

  @media (max-width: $media-mobile-breakpoint) {
    height: 300px;
  }
}

.more-btn {
  margin-top: 40px;
  color: $color-news-button;
  border-color: $color-news-button;

  @media (max-width: $media-mobile-breakpoint) {
    margin-top: 0;
  }
}

.img-text {
  z-index: 1;
  position: absolute;
  top: 50%;
  left: max(calc((100% - 1420px) / 2), 5%);
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

/* Caption text */
.text {
  color: $color-news-text;
  height: 150px;
  font-size: 64px;
  line-height: 74px;
  text-transform: none;
  font-weight: bold;
  max-width: 900px;
  text-shadow: $shadow-normal;

  @media (max-width: $media-mobile-breakpoint) {
    height: 75px;
    font-size: 32px;
    line-height: 28px;
  }
}
</style>
