<template>
    <div class="area" @drop.prevent="onDrop" @click="onSelect">
        <slot v-if="imageFile.file === undefined"></slot>
        <img v-else :src="imageFile.src"></img>
    </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, reactive, computed } from 'vue'
const imageFile = reactive<{ file: undefined | File, src: string }>({ file: undefined, src: '' });
const emit = defineEmits(['files-uploaded'])

function getImageSrc() {
    if (!imageFile.file)
        return undefined

    imageFile.src = URL.createObjectURL(imageFile.file)
}


function onDrop(e: DragEvent) {
    if (!e.dataTransfer)
        return

    let img: File | undefined = undefined;
    for (let i = 0; i < e.dataTransfer.files.length; i++) {
        const f = e.dataTransfer.files[i];

        if (f.type.startsWith('image')) {
            img = f
            break;
        }
    }

    imageFile.file = img
    getImageSrc()
    emit('files-uploaded', e.dataTransfer.files)
}

function onSelect(e: MouseEvent) {
    var input = document.createElement('input') as HTMLInputElement;
    input.type = 'file';
    input.accept = 'image/*'

    input.onchange = e => {
        const element = e.target as HTMLInputElement
        if (!element) return
        imageFile.file = element.files![0]

        getImageSrc()
        emit('files-uploaded', element.files!)
    }

    input.click();
}

function preventDefaults(e: any) {
    e.preventDefault()
}

const events = ['dragenter', 'dragover', 'dragleave', 'drop']

onMounted(() => {
    events.forEach((eventName) => {
        document.body.addEventListener(eventName, preventDefaults)
    })
})

onUnmounted(() => {
    events.forEach((eventName) => {
        document.body.removeEventListener(eventName, preventDefaults)
    })
})
</script>

<style scoped lang="scss">
.area {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: $color-background-mid;
    border-radius: 8px;
    height: 480px;
    width: 950px;

    img {
        height: 100%;
        width: 100%;
        border-radius: 8px;
        object-fit: cover;
    }

    &:hover {
        cursor: pointer;
    }
}
</style>