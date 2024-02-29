<template>
  <button class="button" style="transform: scaleX(-1)">
    <SvgoArrow />
  </button>
  <button class="button">
    <SvgoArrow />
  </button>
</template>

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

.button + .button {
  margin-left: 10px;
}
</style>
