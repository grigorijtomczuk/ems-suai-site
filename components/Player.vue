<template>
  <div class="video-js-container">
    <VideoPlayer
      class="video-player"
      src="/video.mp4"
      controls
      :loop="false"
      :volume="0.6"
      :fluid="true"
      aspectRatio="16:9"
    />
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss">
.video-js-container {
  width: 100%;
  margin-bottom: 60px;
  border-radius: 53px;
  overflow: hidden;
  border: 4px solid $color-secondary;
  box-shadow: $shadow-intense;
  user-select: none;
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
