<template>
  <button class="button" @click="decrementPage" style="transform: scaleX(-1)">
    <SvgoArrow />
  </button>
  <button class="button" @click="resetPage">{{ model }}</button>
  <button class="button" @click="incrementPage">
    <SvgoArrow />
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{
  minValue?: number;
  maxValue: number;
}>();

const model = defineModel<number>({ required: true });

function incrementPage() {
  const maxValue = props.maxValue;
  if (model.value + 1 > maxValue) return;
  model.value = model.value + 1;
}

function decrementPage() {
  const minValue = props.minValue || 1;
  if (model.value - 1 < minValue) return;
  model.value = model.value - 1;
}

function resetPage() {
  model.value = props.minValue || 1;
}
</script>

<style scoped lang="scss">
.button {
  width: 46px;
  height: 46px;
  padding: 0;
  border-radius: 13px;
  border: 1px solid $color-secondary;
  background-color: $color-foreground;
  color: $color-secondary;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: $transition-normal;

  &_icon {
    vertical-align: middle;
    user-select: none;
  }

  &:hover {
    border-color: $color-primary;
    color: $color-primary;
  }
}

.button + .button {
  margin-left: 6px;
}
</style>
