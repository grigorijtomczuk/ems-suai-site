<template>
  <button>
    <slot></slot>
  </button>
</template>

<style scoped lang="scss">
button {
  padding: 10px 28px;
  background-color: transparent;
  border-radius: 63px;
  border: 5px solid $dark-primary;
  font-family: inherit;
  display: inline-block;
  font-weight: bold;
  font-size: 24px;
  color: $dark-primary;
  box-shadow: $shadow-normal;
  text-shadow: $shadow-normal;
  cursor: pointer;
  transition: $transition-normal;
  &:hover {
    border-color: $dark-accent;
    color: $dark-accent;
  }
}
</style>
