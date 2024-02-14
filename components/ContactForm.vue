
<template>
    <h1>Связаться с нами</h1>
    <input class="myInput" type="text" placeholder="Имя">
    <input class="myInput" type="email" placeholder="Почта">
    <textarea class="myInput txtArea" placeholder="Сообщение" />
    <MyButton class="btn">ОТПРАВИТЬ</MyButton>
</template>

<script lang="ts">
import MyButton from './UI/MyButton.vue';

export default {
    components:{MyButton}
}
</script>

<style scoped lang="scss">
.btn{
    display: block;
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 120px;
}

h1 {
    margin-top: 100px;
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
}

.myInput {
    margin-right: auto;
    margin-left: auto;
    display: block;
    width: 70%;
    height: 60px;
    border: none;
    border-radius: 15px;
    background-color: $dark-background-mid;
    color: $dark-primary;
    font-family: inherit;

    padding-left: 20px;
    font-size: 1.1em;
    margin-bottom: 30px;
}

.txtArea {
    min-height: 300px;
    height: 300px;
    max-width: 70%;
    min-width: 70%;
    padding-top: 17px;
}
</style>