<template>
  <div class="video-js-container">
    <VideoPlayer
      class="video-player"
      :src="PlayerVideo"
      controls
      :loop="false"
      :volume="0.6"
      :fluid="true"
      aspectRatio="16:9"
    />
  </div>
</template>

<script setup lang="ts">
import PlayerVideo from "~/assets/video/video.mp4";
</script>

<style lang="scss">
.video-js-container {
  margin-bottom: 60px;
  border-radius: 24px;
  overflow: hidden;
  border: 4px solid $color-secondary;
  box-shadow: $shadow-intense;
  user-select: none;
  & .v-video-player {
    width: 100%;
    height: 620px;
  }
}

.vjs-control-bar {
  margin-bottom: 30px;
  margin-left: auto;
  margin-right: auto;
  width: 75% !important;
  border-radius: 8px;
}

.vjs-big-play-button {
  top: 50% !important;
  left: 50% !important;
  transform: translate(-50%, -50%);
}
</style>
