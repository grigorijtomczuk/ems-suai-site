<template>
  <div class="tile_container">
    <div class="tile_buttons">
      <div class="tile_button" v-if="isAdmin" @click="editNews">
        <SvgoEdit class="tile_button_icon" />
      </div>
      <div class="tile_button" v-if="isAdmin" @click="toggleModal">
        <SvgoDelete class="tile_button_icon" />
      </div>
    </div>
    <div class="tile" @click="navigateTo(`/news/${id}`)">
      <div class="title">{{ title }}</div>
      <div class="date">{{ date }}</div>
    </div>

    <UIModal v-model="isModalActive" @close="toggleModal">
      <template v-slot:header>Внимание!</template>
      <template v-slot:body>Это действие безвозвратно удалит новость.</template>
      <template v-slot:footer>
        <UIMyButton @click="deleteNews">УДАЛИТЬ</UIMyButton>
      </template>
    </UIModal>
  </div>
</template>

<script setup lang="ts">
import { useToast } from "vue-toastification";
import type { IDeleteNewsResponse } from "~/types/api-types";

const props = defineProps({
  id: {
    type: Number,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  imageId: {
    type: Number,
    // required: true,
  },
  isAdmin: {
    type: Boolean,
  },
});

const emit = defineEmits(["delete"]);

const toast = useToast();

function editNews() {
  navigateTo(`/admin/news/edit/${props.id}`);
}

async function deleteNews() {
  $fetch<IDeleteNewsResponse>(`/api/news/${props.id}`, {
    method: "DELETE",
  })
    .then((response) => {
      emit("delete");
      toast.info("Новость удалена.");
    })
    .catch((error) => toast.error("Что-то пошло не так..."));
  toggleModal();
}

const isModalActive = ref(false);

function toggleModal() {
  isModalActive.value = !isModalActive.value;
}
</script>

<style scoped lang="scss">
.tile_container {
  position: relative;
  flex-grow: 1;
  min-width: 340px;
  min-height: 340px;
  aspect-ratio: 1;

  @media (max-width: $media-mobile-breakpoint) {
    flex-basis: 100%;
  }
}

.tile {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 8px;
  height: 100%;
  background: linear-gradient($color-background-mid, $color-foreground);
  border-radius: 50px;
  padding: 32px;
  cursor: pointer;
  user-select: none;
  transition: $transition-normal;

  &:hover {
    filter: brightness(90%);
  }

  &:active {
    transform: scale(0.95);
    filter: brightness(85%);
  }

  &_buttons {
    position: absolute;
    z-index: 1;
    top: 32px;
    right: 32px;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-bottom: auto;
  }

  &_button {
    position: relative;
    width: 60px;
    height: 60px;
    background-color: $color-background-mid;
    border-radius: 19px;
    transition: $transition-normal;
    cursor: pointer;
    &_icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 26px;
      color: $color-secondary;
      stroke: $color-secondary;
    }
    &:hover {
      filter: brightness(90%);
      & .tile_button_icon {
        color: $color-accent;
        stroke: $color-accent;
      }
    }
  }
}

.title {
  font-size: 32px;
  font-weight: bold;
  overflow-wrap: break-word;
}

.date {
  font-weight: normal;
  font-size: 16px;
  color: $color-secondary;
}
</style>
