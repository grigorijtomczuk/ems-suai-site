<template>
    <div>
        <div class="img-text">
            <p class="text">{{ label }}</p>
            <MyButtonVue class="more-btn">ПОДРОБНЕЕ</MyButtonVue>
        </div>

        <img :src="img" alt="" />
    </div>
</template>

<script lang="ts">
import MyButtonVue from '@/components/UI/MyButton.vue';

export default {
    props: {
        label: {
            type: String,
            required: true
        },
        img: {
            type: String,
            required: true
        }
    },

    components: { MyButtonVue }
}
</script>

<style scoped lang="scss">
img {
    object-fit: cover;
    width: 100%;
    height: 600px;
    z-index: -2;
}

.more-btn {
    margin-top: 20px;
    padding-left: 40px;
    padding-right: 40px;
}

.img-text {
    z-index: 1;

    position: absolute;
    top: 50%;
    left: 10%;
    transform: translateY(-50%);
    display: flex;
    flex-direction: column;
    align-items: flex-start
}

/* Caption text */
.text {
    color: #f2f2f2;
    font-size: 3em;
    text-transform: uppercase;
    font-weight: bold;
    max-width: 400px;
}
</style>