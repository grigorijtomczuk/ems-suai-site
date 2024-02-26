<template>
  <button class="button" style="transform: scaleX(-1)">
    <img class="button_icon" src="@/assets/arrow.svg" />
  </button>
  <button class="button">
    <img class="button_icon" src="@/assets/arrow.svg" />
  </button>
</template>

<style scoped lang="scss">
.button {
  width: 46px;
  height: 46px;
  border-radius: 13px;
  border: 1px solid $dark-secondary;
  background-color: $dark-foreground;
  color: $dark-secondary;
  cursor: pointer;
  transition: $transition-normal;
  &_icon {
    // width: 21px;
    // height: 21px;
    vertical-align: middle;
    user-select: none;
  }
  &:hover {
    border-color: $dark-primary;
    color: $dark-primary;
  }
}

.button + .button {
  margin-left: 10px;
}
</style>

<!-- TODO: Raw SVG injection (nuxt-svgo?) -->
