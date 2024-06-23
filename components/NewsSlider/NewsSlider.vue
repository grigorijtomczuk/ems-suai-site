<template>
  <div class="slideshow-container">
    <NewsSliderNewsCard
      v-for="(newsItem, index) in news.data"
      class="my-slides"
      :class="{ 'fade-out': index != 0 }"
      :id="newsItem.id"
      :key="newsItem.title"
      :label="newsItem.title"
      :img="images[index]"
    />

    <UIMyGradient />

    <div class="dots">
      <span
        v-for="(newsItem, index) in news.data"
        :key="newsItem.title + index"
        @click="changeSlide(index)"
        tabindex="0"
        class="dot"
        :class="{ active: index == 0 }"
      ></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IGetAllNewsResponse } from "~/types/api-types";

const slideIndex = -1;
const sliderChangeInterval = 5000;
let sliderTimeout = 0;
const news = await useFetch<IGetAllNewsResponse>(
  "/api/news?page=1&limit=3"
).then((news) => news.data.value!);

// FIXME: Use News main image
const images = [
  "https://raw.githubusercontent.com/osef-art/osef-art.github.io/master/src/assets/wallpapers/canyon.jpg",
  "https://m.media-amazon.com/images/I/31Y+R3Y3nvL._SL1000_.jpg",
  "https://raw.githubusercontent.com/osef-art/osef-art.github.io/master/src/assets/wallpapers/smoke.jpg",
];

onMounted(() => {
  sliderTimeout = setTimeout(
    () => showSlides(slideIndex),
    sliderChangeInterval,
    "Start Slideshow"
  );
});

onUnmounted(() => {
  clearTimeout(sliderTimeout);
});

function showSlides(slideIndex: number) {
  let slides = document.getElementsByClassName("my-slides");
  let dots = document.getElementsByClassName("dot");

  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.add("fade-out");
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }

  slideIndex++;
  if (slideIndex > slides.length - 1) {
    slideIndex = 0;
  }

  slides[slideIndex]?.classList.remove("fade-out");

  dots[slideIndex]?.classList.add("active");

  sliderTimeout = setTimeout(
    () => showSlides(slideIndex),
    sliderChangeInterval,
    "Slideshow"
  );
}

function changeSlide(slideIndex: number) {
  clearTimeout(sliderTimeout);
  slideIndex = slideIndex - 1;
  showSlides(slideIndex);
}
</script>

<style scoped lang="scss">
.my-slides {
  display: block;
}

/* Slideshow container */
.slideshow-container {
  position: relative;
}

/* The dots/bullets/indicators */

.dots {
  position: absolute;
  top: 50%;
  right: 15px;
  transform: translateY(-50%);
  display: flex;
  gap: 5px;
  flex-direction: column;
}

.dot {
  width: 15px;
  height: 15px;
  background-color: $color-news-dots;
  border-radius: 4px;
  transition: background-color 0.6s ease;
  opacity: 80%;
  cursor: pointer;
  transition: $transition-normal;

  &:hover {
    background-color: $color-accent;
  }
}

.active {
  background-color: $color-news-button !important;
  opacity: 100%;
}

.fade-out {
  display: none;
  width: 100%;
  top: 0;
  animation-name: fade-out;
  position: absolute;
  animation-duration: 1.5s;
}

@keyframes fade-out {
  from {
    opacity: 1;
    display: block;
  }

  to {
    opacity: 0;
  }
}
</style>
