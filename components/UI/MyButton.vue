<template>
  <button>
    <slot></slot>
  </button>
</template>

<style scoped lang="scss">
button {
  padding: 10px 20px;
  background-color: transparent;
  border-radius: 20px;
  border-width: 3px;
  border-color: white;
  border-style: solid;
  font-family: inherit;
  display: inline-block;
  font-weight: bold;
  color: $dark-primary;
}

button:hover {
  cursor: pointer;
}
</style>
