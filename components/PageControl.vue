<template>
  <button class="button" @click="decrementPage" style="transform: scaleX(-1)">
    <SvgoArrow />
  </button>
  <button class="button" @click="incrementPage">
    <SvgoArrow />
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{ minValue?: number }>()

const modelValue = defineModel<number>({ required: true })

function incrementPage() {
  modelValue.value = modelValue.value + 1;
}

function decrementPage() {
  const minValue = props.minValue || 1;
  if (modelValue.value - 1 < minValue)
    return;

  modelValue.value = modelValue.value - 1;
}

</script>

<style scoped lang="scss">
.button {
  width: 46px;
  height: 46px;
  border-radius: 13px;
  border: 1px solid $color-secondary;
  background-color: $color-foreground;
  color: $color-secondary;
  cursor: pointer;
  transition: $transition-normal;

  &_icon {
    // width: 21px;
    // height: 21px;
    vertical-align: middle;
    user-select: none;
  }

  &:hover {
    border-color: $color-primary;
    color: $color-primary;
  }
}

.button+.button {
  margin-left: 10px;
}
</style>
