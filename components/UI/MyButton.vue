<template>
  <button>
    <slot></slot>
  </button>
</template>

<style scoped lang="scss">
button {
  padding: 10px 30px;
  background-color: transparent;
  border-radius: 25px;
  border-width: 4px;
  font-size: 1.1em;
  border-color: $dark-primary;
  border-style: solid;
  font-family: inherit;
  display: inline-block;
  font-weight: bold;
  font-size: 24px;
  color: $dark-primary;
  box-shadow: $shadow-normal;
  text-shadow: $shadow-normal;
  cursor: pointer;
  user-select: none;
  transition: $transition-normal;
  &:hover {
    border-color: $dark-accent;
    color: $dark-accent;
  }

  @media (max-width: $media-mobile-breakpoint) {
    padding: 8px 12px;
    font-size: 16px;
    border-width: 3px;
  }
}
</style>
