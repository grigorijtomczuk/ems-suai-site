<template>
  <div class="container">
    <h1 class="heading">Витрина</h1>

    <draggable
      class="list"
      v-model="showcasedProjects"
      item-key="name"
      tag="ul"
      handle=".project_item_handle"
      :animation="300"
      @start="toggleDragging"
      @end="toggleDragging"
    >
      <template #item="{ element, index }">
        <li class="project_item">
          <div class="project_item_handle">
            <SvgoDrag class="project_item_handle_icon" />
          </div>
          <span class="project_item_name">{{ element.title }}</span>
          <div class="project_item_image"></div>
          <div class="buttons">
            <UIMyButton class="button" opaque @click=""
              >ИЗМЕНИТЬ ФОТО</UIMyButton
            >
            <UIMyButton
              class="button"
              opaque
              @click="handleShowcaseProjectRemoval(element.id, index)"
              >УДАЛИТЬ</UIMyButton
            >
          </div>
        </li>
      </template>
    </draggable>

    <UIModal v-model="isModalActive" @close="toggleModal">
      <template v-slot:header>Выберите проекты на витрину</template>
      <template v-slot:body>
        <ul>
          <li
            class="modal_project_item"
            v-for="project_item in notShowcasedProjects"
          >
            <input
              class="modal_project_item_checkbox"
              type="checkbox"
              :value="project_item.id"
              v-model="checkedProjects"
              :id="project_item.id.toString()"
              :disabled="
                checkedProjects.includes(project_item.id)
                  ? false
                  : hasReachedSelectionMaximum()
              "
            />
            <label
              class="modal_project_item_label"
              :for="project_item.id.toString()"
            >
              {{ project_item.title }}
            </label>
          </li>
        </ul>
      </template>
      <template v-slot:footer>
        <UIMyButton opaque @click="handleShowcaseProjectAdd">
          ДОБАВИТЬ
        </UIMyButton>
      </template>
    </UIModal>

    <UIMyButton
      class="button"
      opaque
      :disabled="showcasedProjects.length >= 3"
      @click="toggleModal"
      >ДОБАВИТЬ</UIMyButton
    >
  </div>
</template>

<script setup lang="ts">
import { useToast } from "vue-toastification";
import draggable from "vuedraggable";
import type {
  IGetAllProjectsResponse,
  IUpdateProjectByIdResponse,
  IUpdateProjectByIdRequest,
  IProject,
} from "~/types/api-types";

useHead({
  title: "Витрина",
});

const toast = useToast();

let isDragging: boolean = false;

function toggleDragging() {
  isDragging = !isDragging;
}

async function handleShowcaseProjectRemoval(projectId: number, index: number) {
  $fetch<IUpdateProjectByIdResponse>(`/api/projects/${projectId}`, {
    method: "PATCH",
    body: {
      data: { isOnShowcase: false },
    } as IUpdateProjectByIdRequest,
  }).then(() => {
    showcasedProjects.value.splice(index, 1);
    toast.info("Проект убран с витрины.");
  });
}

const isModalActive = ref(false);

function toggleModal() {
  isModalActive.value = !isModalActive.value;
}

const allProjects = useState<IGetAllProjectsResponse>();

await callOnce(async () => {
  allProjects.value = await $fetch<IGetAllProjectsResponse>(`/api/projects`);
});

const showcasedProjects = ref<IProject[]>(
  allProjects.value.data.filter((project) => project.isOnShowcase)
);

const notShowcasedProjects = ref<IProject[]>(
  allProjects.value.data.filter((project) => !project.isOnShowcase)
);

const checkedProjects = ref<Array<number>>([]);

function hasReachedSelectionMaximum(): boolean {
  if (showcasedProjects.value.length + checkedProjects.value.length >= 3) {
    return true;
  }
  return false;
}

async function handleShowcaseProjectAdd() {
  const promises: Promise<IUpdateProjectByIdResponse>[] = [];
  checkedProjects.value.forEach(async (id) => {
    promises.push(
      $fetch<IUpdateProjectByIdResponse>(`/api/projects/${id}`, {
        method: "PATCH",
        body: {
          data: { isOnShowcase: true },
        } as IUpdateProjectByIdRequest,
      })
    );
    const projectToAdd = allProjects.value.data.find(
      (project) => project.id === id
    )!;
    showcasedProjects.value.push(projectToAdd);
  });
  // FIXME: showcase.vue:146 PATCH http://localhost:3000/api/projects/3 500 (Internal Server Error)
  Promise.all(promises)
    .then(() => toast.info("Проекты добавлены на витрину."))
    .catch((error) => toast.error("Что-то пошло не так..."));
  toggleModal();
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

.modal_project_item {
  padding: 4px 0;
  &_label {
    margin-left: 8px;
    user-select: none;
  }
}
</style>
