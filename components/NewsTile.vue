<template>
  <div class="tile" @click="$router.push(`/news/${id}`)">
    <div class="title">{{ title }}</div>
    <div class="date">{{ date }}</div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  id: {
    type: Number,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  imageId: {
    type: Number,
    // required: true,
  },
});
</script>

<style scoped lang="scss">
.tile {
  flex: 0 0 calc(25% - 20px);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 8px;
  width: 340px;
  height: 340px;
  background: linear-gradient($color-background-mid, $color-foreground);
  border-radius: 50px;
  padding: 32px;
  cursor: pointer;
  user-select: none;
  transition: $transition-normal;
  &:hover {
    filter: brightness(90%);
  }

  @media (max-width: $media-mobile-breakpoint) {
    flex: 0 0 100%;
  }
}

.title {
  font-size: 32px;
  font-weight: bold;
  overflow-wrap: break-word;
}

.date {
  font-weight: normal;
  font-size: 16px;
  color: $color-secondary;
}
</style>
