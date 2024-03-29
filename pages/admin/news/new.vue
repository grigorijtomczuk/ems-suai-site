<template>
  <div class="container">
    <h1 class="heading">Новая новость</h1>

    <div class="setting">
      <h2 class="setting_name">Заглавное изображение</h2>
      <UIFileDnD class="file_dnd_main" @files-dropped=""
        >Нажмите или перетащите изображение
      </UIFileDnD>
    </div>

    <div class="setting">
      <h2 class="setting_name">Заголовок</h2>
      <input class="input-field" type="text" placeholder="Заголовок" />
    </div>

    <div class="setting">
      <h2 class="setting_name">Теги</h2>
      <UIMultiselect v-model="selected" placeholder="Теги" :options="options" />
    </div>

    <div class="setting">
      <h2 class="setting_name">Изображения</h2>
      <UIFileDnD class="file_dnd_add" @files-dropped="">+</UIFileDnD>
    </div>

    <div class="setting">
      <h2 class="setting_name">Текст</h2>
      <ClientOnly>
        <MdEditor
          class="md-editor"
          language="ru"
          editor-id="md-editor"
          :theme="<Themes>colorMode.preference"
          :toolbars-exclude="['github', 'htmlPreview', 'save']"
          v-model="text"
        ></MdEditor>
      </ClientOnly>
    </div>

    <UIMyButton class="btn" @click="console.log(text)">СОХРАНИТЬ</UIMyButton>
  </div>
</template>

<script setup lang="ts">
import { MdEditor, config as editorConfig, type Themes } from "md-editor-v3";
import "md-editor-v3/lib/style.css";
import RU from "@vavt/cm-extension/dist/locale/ru";

definePageMeta({
  middleware: "auth",
});

useHead({
  title: "Создание новости",
});

editorConfig({
  editorConfig: {
    languageUserDefined: {
      ru: RU,
    },
  },
});

const colorMode = useColorMode();
const text = ref("");

const options = ["Tag 1", "Tag 2"];
const selected = ref<string[]>([]);
</script>

<style lang="scss">
.md-editor {
  --md-bk-color: var(--color-background-mid);
  --md-border-color: var(--mmd-border-color);
  // --md-hover-color: var(--color-foreground);
  // --md-bk-color-outstand: var(--color-foreground);
  // --md-bk-hover-color: var(--color-foreground);
  // --md-color: var(--color-primary);
  // --md-border-color: var(--color-background);
  color: var(--color-primary);
}

.cm-editor {
  --md-color: var(--mmd-editor-color);
}

.md-editor-preview {
  --md-color: var(--color-primary);
}

// .cm-editor {
//     color: var(--color-secondary);
// }

.md-editor-modal {
  --md-bk-color: var(--color-background-mid);
  --md-border-color: var(--mmd-border-color);
  // --md-hover-color: var(--color-foreground);
  // --md-bk-color-outstand: var(--color-foreground);
  // --md-bk-hover-color: var(--color-foreground);
  // --md-color: var(--color-primary);
  // --md-border-color: var(--color-background);
}

.md-editor-dark .md-editor-table-shape-col-default {
  background-color: var(--mmd-background-cell);
}

.md-editor-dark .md-editor-table-shape-col-include {
  background-color: var(--mmd-background-cell-include);
}
</style>

<style scoped lang="scss">
.container {
  margin: 0 auto;
  width: 90%;
  max-width: 1420px;
}

.setting + .setting {
  margin-top: 54px;
}

.heading {
  margin: 90px 0 29px 0;
  font-weight: bold;
  font-size: 64px;
}

.setting_name {
  font-size: 48px;
  line-height: 64px;
  margin-bottom: 8px;
}

.file_dnd_main {
  width: 100%;
  height: 500px;
}

.file_dnd_add {
  width: 312px;
  height: 237px;
  font-size: 64px;
}

.input-field {
  width: 100%;
}

.btn {
  display: block;
  margin: 54px auto;
}
</style>
