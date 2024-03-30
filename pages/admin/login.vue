<template>
  <form class="form" :novalidate="true" @submit.prevent="signInWithCredentials">
    <h1>Авторизация</h1>
    <input
      v-model="login"
      class="input-field"
      name="login"
      type="text"
      required
      placeholder="Логин"
    />
    <input
      v-model="password"
      class="input-field"
      name="password"
      type="password"
      required
      placeholder="Пароль"
    />
    <UIMyButton class="button">ВОЙТИ</UIMyButton>
  </form>
</template>

<script setup lang="ts">
import { useToast } from "vue-toastification";
import type { ISubmitCredentialsRequest } from "~/types/api-types";

const { signIn } = useAuth();

const login = ref("");
const password = ref("");

const toast = useToast();

async function signInWithCredentials() {
  const credentials: ISubmitCredentialsRequest = {
    login: login.value,
    password: password.value,
  };
  try {
    await signIn(credentials, { callbackUrl: "/admin", external: false });
    toast.success("Вход выполнен успешно!");
  } catch (error) {
    toast.error("Неверные данные для входа.");
  }
}

useHead({
  title: "Авторизация",
});
</script>

<style scoped lang="scss">
.form {
  position: absolute;
  top: 25%;
  left: 50%;
  width: 660px;
  height: 370px;
  transform: translate(-50%, -25%);
}

h1 {
  font-size: 48px;
  line-height: 64px;
  margin-top: 100px;
  text-align: center;
  margin-bottom: 20px;
}

.input-field {
  display: block;
  width: 100%;
  height: 60px;
  border: none;
  border-radius: 15px;
  background-color: $color-background-mid;
  color: $color-primary;
  font-family: inherit;
  padding-left: 20px;
  font-size: 1.1em;
  margin-bottom: 30px;
}

.button {
  display: block;
  margin: 0 auto;
}
</style>
