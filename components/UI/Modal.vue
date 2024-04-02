<template>
  <div class="backdrop" @click="$emit('close')">
    <div class="modal">
      <header class="modal_header">
        <slot name="header"></slot>
        <UIMyButton class="modal_close_button" @click="$emit('close')"
          >x</UIMyButton
        >
      </header>

      <section class="modal_body">
        <slot name="body"></slot>
      </section>

      <footer class="modal_footer">
        <slot name="footer"></slot>
        <UIMyButton class="modal_button" @click="$emit('close')">
          Закрыть
        </UIMyButton>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
defineEmits(["close"]);
</script>

<style scoped lang="scss">
.backdrop {
  position: fixed;
  z-index: 15;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #00000055;
}

.modal {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 600px;
  height: 400px;
  border-radius: 24px;
  padding: 32px;
  overflow-x: auto;
  background-color: $color-background;
  box-shadow: $shadow-intense;

  &_footer {
    display: flex;
    justify-content: center;
  }

  &_close_button {
    position: absolute;
    top: 32px;
    right: 32px;
  }
}
</style>
