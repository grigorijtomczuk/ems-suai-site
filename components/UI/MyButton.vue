<template>
  <button
    :class="{ disabled: disabled, transparent: transparent }"
    @click="!disabled ? $emit('click') : null"
  >
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
defineProps<{
  disabled?: boolean;
  transparent?: boolean;
}>();
defineEmits(["click"]);
</script>

<style scoped lang="scss">
button {
  padding: 10px 30px;
  background-color: $color-background-mid;
  border-radius: 25px;
  border-width: 3px;
  font-size: 1.1em;
  border-color: $color-primary;
  border-style: solid;
  font-family: inherit;
  display: inline-block;
  font-weight: bold;
  font-size: 24px;
  color: $color-primary;
  text-transform: uppercase;
  box-shadow: $shadow-normal;
  text-shadow: $shadow-normal;
  cursor: pointer;
  user-select: none;
  transition: $transition-normal;

  &.disabled {
    border-color: $color-secondary;
    color: $color-secondary;
    cursor: not-allowed;
  }

  &:not(.disabled):hover {
    border-color: $color-accent;
    color: $color-accent;
  }

  &:not(.disabled):active {
    transform: translateY(6px);
  }

  &.transparent {
    background-color: transparent;
  }

  @media (max-width: $media-mobile-breakpoint) {
    padding: 8px 12px;
    font-size: 16px;
    border-width: 3px;
  }
}
</style>
