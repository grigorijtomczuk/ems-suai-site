<template>
  <transition name="modal_fade">
    <div class="backdrop" v-if="isModalActive">
      <div class="modal">
        <header class="modal_header">
          <slot name="header"></slot>
        </header>
        <section class="modal_body">
          <slot name="body"></slot>
        </section>
        <footer class="modal_footer">
          <slot name="footer"></slot>
          <UIMyButton class="modal_button" opaque @click="closeModal">
            ЗАКРЫТЬ
          </UIMyButton>
        </footer>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
const emit = defineEmits(["close"]);
const isModalActive = defineModel<boolean>({ required: true });

function closeModal() {
  emit("close");
}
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
  min-height: 400px;
  max-height: 90%;
  border-radius: 24px;
  padding: 32px;
  overflow-x: auto;
  background-color: $color-background;
  box-shadow: $shadow-intense;

  &_header {
    font-size: 24px;
    font-weight: bold;
    text-align: center;
  }

  &_body {
    margin-top: 32px;
    overflow-y: scroll;
    font-size: 18px;
  }

  &_footer {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: 32px;
  }

  &_fade-enter-from,
  &_fade-leave-to {
    opacity: 0;
  }

  &_fade-enter-active,
  &_fade-leave-active {
    transition: $transition-normal;
  }
}
</style>
