<template>
  <div class="gradient" />
</template>

<style scoped lang="scss">
.gradient {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    #ffffff00,
    #ffffff00,
    $color-background-tr,
    $color-background
  );
}
</style>
