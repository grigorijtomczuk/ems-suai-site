<template>
    <div class="container">
        <h1 class="heading margin_bottom">Проект</h1>
        <UIFileDnD class="file_dnd_main center margin_bottom" @files-dropped="">Нажмите или перетащите изображение
        </UIFileDnD>
        <h2 class="margin_bottom">Название</h2>
        <input class="input-field margin_bottom" type="text" placeholder="Название">
        <h2 class="margin_bottom">Фотографии</h2>
        <UIFileDnD class="file_dnd_add margin_bottom" @files-dropped="">+</UIFileDnD>
        <h2 class="margin_bottom">Текст</h2>

        <ClientOnly>
            <MdEditor class="md-editor margin_bottom" language="ru" editor-id="md-editor"
                :theme="<Themes>colorMode.preference" :toolbars-exclude="['github', 'htmlPreview', 'save']"
                v-model="text"></MdEditor>
        </ClientOnly>

        <UIMyButton class="btn center margin_bottom">Сохранить</UIMyButton>
    </div>
</template>

<script setup lang="ts">
import 'md-editor-v3/lib/style.css';
import RU from '@vavt/cm-extension/dist/locale/ru';
import { MdEditor, config, type Themes } from 'md-editor-v3';

const colorMode = useColorMode();

const text = ref('');

useHead({
    title: "Создание проекта",
});

config({
    editorConfig: {
        languageUserDefined: {
            'ru': RU
        }
    }
})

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

.cm-editor{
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
.btn {
    display: block;
}

.container {
    margin: 0 auto;
    width: 90%;
}

h2 {
    font-size: 48px;
}

.file_dnd_main {
    height: 500px;
    width: 100%;
}

.margin_bottom {
    margin-bottom: 20px;
}

.file_dnd_add {
    height: 160px;
    width: 220px;
}

.input-field {
    width: 100%;
}

.center {
    margin-left: auto;
    margin-right: auto;
}

.heading {
    margin-top: 90px;
    font-weight: bold;
    font-size: 64px;
}
</style>
