<template>
  <div class="project_card">
    <div class="project_content">
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>

      <div class="project_img">
        <NuxtImg :src="img" draggable="false" alt="" />
      </div>
    </div>
    <UIMyButton class="btn" @click="$router.push(`/projects/${id}`)"
      >ПОДРОБНЕЕ</UIMyButton
    >
  </div>
</template>

<script setup lang="ts">
defineProps<{
  id: number;
  title: string;
  description: string;
  img?: string;
}>();
</script>

<style scoped lang="scss">
.project_card {
  display: flex;
  flex-direction: column;
  align-items: baseline;
  justify-content: space-between;

  background-color: $color-background-mid;
  box-shadow: $shadow-intense;

  border: 4px solid $color-secondary;
  border-radius: 40px;
  min-height: 370px;
  position: relative;
  padding: 30px 36px;
}

.btn {
  margin-top: 20px;

  @media (max-width: $media-mobile-breakpoint) {
    margin: 0 auto;
  }
}

.project_card.left {
  .btn {
    margin-left: auto;
  }
}

.project_content {
  h1 {
    font-size: 48px;
    line-height: 64px;
    margin-bottom: 10px;
  }

  p {
    font-size: 24px;
    line-height: 30px;
    padding-right: 350px;

    @media (max-width: $media-mobile-breakpoint) {
      font-size: 16px;
      line-height: 20px;
    }
  }

  .project_img {
    position: absolute;
    bottom: 0;
    right: -100px;
    margin-left: auto;
    overflow: hidden;

    & img {
      max-width: 100%;
      max-height: 100%;
      height: 430px;
      bottom: -50px;
      vertical-align: middle;
      user-select: none;
    }

    @media (max-width: $media-mobile-breakpoint) {
      display: none;
    }
  }
}

.project_card.left .project_content {
  margin-left: 0;
  margin-right: 20px;

  .project_img {
    right: auto;
    left: -100px;
    margin-right: auto;
    margin-left: 0;
  }

  h1 {
    padding-left: 350px;
    margin-right: 20px;
  }

  p {
    padding-right: 0;
    padding-left: 350px;
  }
}

@media (max-width: $media-mobile-breakpoint) {
  h1 {
    margin: 0 !important;
    padding: 0 !important;
  }
  p {
    margin: 16px 0 !important;
    padding: 0 !important;
  }
}
</style>
