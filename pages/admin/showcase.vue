<template>
  <div class="container">
    <h1 class="heading">Витрина</h1>

    <draggable
      class="list"
      v-model="projectList"
      item-key="name"
      tag="ul"
      handle=".project_item_handle"
      :animation="300"
      @start="isDragging = true"
      @end="isDragging = false"
    >
      <template #item="{ element, index }">
        <li class="project_item">
          <div class="project_item_handle">
            <SvgoDrag class="project_item_handle_icon" />
          </div>
          <span class="project_item_name">{{ element.name }}</span>
          <div class="project_item_image"></div>
          <div class="buttons">
            <UIMyButton class="button" @click="">ИЗМЕНИТЬ ФОТО</UIMyButton>
            <UIMyButton class="button" @click="removeListItem(index)"
              >УДАЛИТЬ</UIMyButton
            >
          </div>
        </li>
      </template>
    </draggable>

    <UIModal v-model="isModalActive" @close="toggleModal">
      <template v-slot:header>Выберите проекты на витрину</template>
      <template v-slot:body
        >Adipisicing do laborum consectetur aute officia. Pariatur do est magna
        nisi. Laborum aute Lorem ullamco nulla nostrud aute aute dolor nulla.
        Exercitation aliqua in proident excepteur laboris. Deserunt ullamco ad
        non esse nisi cupidatat deserunt anim do sint do.</template
      >
      <template v-slot:footer></template>
    </UIModal>

    <UIMyButton
      class="button"
      :disabled="projectList.length >= 3"
      @click="toggleModal"
      >ДОБАВИТЬ</UIMyButton
    >
  </div>
</template>

<script setup lang="ts">
import { useToast } from "vue-toastification";
import draggable from "vuedraggable";

useHead({
  title: "Витрина",
});

const toast = useToast();

let isDragging = false;
const projectList = ref([{ name: "test" }, { name: "test1" }]);

function removeListItem(id: number) {
  projectList.value.splice(id, 1);
  toast.info("Проект убран с витрины.");
}

const isModalActive = ref(false);

function toggleModal() {
  isModalActive.value = !isModalActive.value;
}
</script>

<style scoped lang="scss">
.container {
  margin: 0 auto;
  width: 90%;
  max-width: 1420px;
}

.heading {
  margin: 90px 0 29px 0;
  font-weight: bold;
  font-size: 64px;
}

.list {
  margin-bottom: 32px;
}

.project_item {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  height: 64px;

  & + & {
    margin-top: 16px;
  }

  &_handle {
    position: relative;
    width: 64px;
    height: 64px;
    cursor: grab;

    &_icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: auto;
      height: 50%;
      color: $color-secondary;
      transition: $transition-normal;
    }

    &:hover {
      .project_item_handle_icon {
        color: $color-accent;
      }
    }
  }

  &_name {
    margin-right: auto;
    font-size: 48px;
    font-weight: bold;
    line-height: 64px;
  }

  &_image {
    width: 64px;
    background-color: $color-background-mid;
    border-radius: 8px;
  }
}

.button + .button {
  margin-left: 22px;
}
</style>
