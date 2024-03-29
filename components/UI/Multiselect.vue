<template>
  <VueMultiselect
    v-model="selected"
    :options="options"
    :multiple="true"
    :taggable="true"
    @tag="addTag"
    :placeholder="placeholder"
    selectLabel="Нажмите Enter, чтобы выбрать"
    selectedLabel="Выбрано"
    deselectLabel="Нажмите Enter, чтобы убрать"
    tagPlaceholder="Нажмите Enter, чтобы создать тег"
  ></VueMultiselect>
</template>

<script setup lang="ts">
import VueMultiselect from "vue-multiselect";
import "vue-multiselect/dist/vue-multiselect.css";

const selected = defineModel<string[]>({ required: true });

const props = defineProps<{
  options: string[];
  placeholder: string;
}>();

const options = props.options;

function addTag(newTag: string) {
  selected.value.push(newTag);
  options.push(newTag);
}
</script>

<style lang="scss">
// .multiselect--active {
//   & .multiselect__select {
//     transform: initial;
//   }
// }

.multiselect__tags {
  height: 60px;
  border: none;
  padding-top: 8px;
  padding-left: 20px;
  border-radius: 15px;
  background-color: $color-background-mid;
  cursor: text;
}

.multiselect__tag {
  background-color: $color-background;
  color: $color-primary;
  &-icon::after {
    color: $color-accent;
  }
}

.multiselect__placeholder {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  margin: 0;
  padding: 0;
  color: $color-secondary;
  font-family: inherit;
  font-size: 18px;
}

.multiselect__input {
  margin: 0;
  padding: 0;
  background-color: $color-background-mid;
  color: $color-primary;
  font-family: inherit;
  font-size: 18px;
  &::placeholder {
    color: $color-secondary;
  }
}

.multiselect__select {
  padding: 0;
  top: 50%;
  transform: translateY(-50%);
  &::before {
    margin: 0;
    border-color: $color-secondary transparent transparent transparent;
  }
  .multiselect--active & {
    transform: translateY(-50%) rotateZ(180deg);
  }
}

.multiselect__content-wrapper {
  border: none;
  background-color: $color-background-mid;
}

.multiselect__option {
  color: $color-secondary;
  &--selected {
    background-color: $color-background-mid;
  }
  &--highlight {
    color: #fff;
  }
}
</style>
