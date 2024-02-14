<template>
    <div class="project_card">
        <div class="project_content">
            <h1>{{ project_name }}</h1>
            <p> {{ project_description }} </p>

            <div class="project_img">
                <NuxtImg :src="project_img" alt="camera" />
            </div>

        </div>
        <MyButton class="btn">ПОДРОБНЕЕ</MyButton>
    </div>
</template>

<script lang="ts">
import MyButton from '@/components/UI/MyButton.vue';

export default {
    props: {
        project_name: {
            type: String,
            required: true,
        },
        project_description: {
            type: String,
            required: true,
        },
        project_img: {
            type: String,
            required: true,
        }
    },
    components: { MyButton }
}
</script>

<style scoped lang="scss">
h1 {
    margin-bottom: 30px;
}

.project_card {
    display: flex;
    flex-direction: column;
    align-items: baseline;
    justify-content: space-between;

    background-color: $dark-background-mid;
    box-shadow: 0px 5px 25px 10px rgba(0, 0, 0, 0.5);

    border: 4px solid $dark-primary;
    border-radius: 40px;
    height: 350px;
    position: relative;

    .btn {
        margin-bottom: 20px;
    }
}

.project_card.left {
    .btn {
        margin-left: auto;
        margin-right: 20px;
    }
}

.project_content {
    margin-top: 10px;
    margin-left: 20px;

    h1 {
        margin-bottom: 10px;
    }

    p {
        padding-right: 350px;
    }

    img {
        max-height: 100%;
        max-width: 100%;
        // height: 100%;
    }

    .project_img {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: center;

        width: 425px;
        height: 380px;
        position: absolute;
        bottom: 0;
        right: -100px;
        margin-left: auto;
    }
}

.project_card.left .project_content {
    margin-left: 0;
    margin-right: 20px;

    .project_img {
        right: auto;
        left: -100px;
        margin-right: auto;
        margin-left: 0;
    }

    h1 {
        padding-left: 350px;
        margin-right: 20px;
    }

    p {
        padding-right: 0;
        padding-left: 350px;
    }
}
</style>