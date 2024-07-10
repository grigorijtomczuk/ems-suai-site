<template>
  <div class="container">
    <h1 class="heading">Админ-панель</h1>

    <div class="setting">
      <h2 class="setting_name">Новости</h2>
      <UIMyButton class="button" opaque @click="navigateTo('/admin/news/new')"
        >ДОБАВИТЬ</UIMyButton
      >
      <UIMyButton class="button" opaque @click="navigateTo('/admin/news')"
        >ИЗМЕНИТЬ</UIMyButton
      >
    </div>

    <div class="setting">
      <h2 class="setting_name">Проекты</h2>
      <UIMyButton
        class="button"
        opaque
        @click="navigateTo('/admin/projects/new')"
        >ДОБАВИТЬ</UIMyButton
      >
      <UIMyButton class="button" opaque @click="navigateTo('/admin/projects')"
        >ИЗМЕНИТЬ</UIMyButton
      >
      <UIMyButton class="button" opaque @click="navigateTo('/admin/showcase')"
        >ВИТРИНА</UIMyButton
      >
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "Админ-панель",
});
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

.setting_name {
  font-size: 48px;
  line-height: 64px;
  margin-bottom: 8px;
}

.setting + .setting {
  margin-top: 54px;
}

.button + .button {
  margin-left: 22px;
}
</style>
