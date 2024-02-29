<template>
  <div class="tag">{{ name }}</div>
</template>

<script setup lang="ts">
defineProps({
  name: {
    type: String,
    required: true,
  },
});
</script>

<style scoped lang="scss">
.tag {
  font-weight: bold;
  font-size: 14px;
  height: 32px;
  border-radius: 30px;
  border: 2px solid $color-primary;
  padding: 8px 14px;
  cursor: pointer;
  user-select: none;
  transition: $transition-normal;
  &:hover {
    color: $color-secondary;
    border-color: $color-secondary;
  }
}
</style>
