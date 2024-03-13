<template>
  <form class="form" @submit.prevent="submit(form)">
    <h1>Связаться с нами</h1>
    <input
      v-model="form.name"
      class="input-field"
      name="name"
      type="text"
      required
      placeholder="Имя"
    />
    <input
      v-model="form.email"
      class="input-field"
      name="email"
      type="email"
      required
      placeholder="Почта"
    />
    <textarea
      v-model="form.message"
      class="input-field text-area"
      name="message"
      required
      placeholder="Сообщение"
    />
    <UIMyButton class="btn">ОТПРАВИТЬ</UIMyButton>
    <div class="message">
      <p v-if="succeed">✉️ Спасибо! Ваше сообщение отправлено.</p>
      <p v-if="failed">🚫 Что-то пошло не так...</p>
    </div>
  </form>
</template>

<script setup lang="ts">
import type {
  ISendFormEmailRequest,
  ISendFormEmailResponse,
} from "~/types/api-types";

async function submit(form: ISendFormEmailRequest) {
  await $fetch<ISendFormEmailResponse>("/api/contact", {
    method: "POST",
    body: form,
  })
    .then(() => {
      succeed.value = true;
      failed.value = false;
      form.name = "";
      form.email = "";
      form.message = "";
    })
    .catch(() => {
      failed.value = true;
      succeed.value = false;
    });
}

const form = useState("form", () => ({
  name: "",
  email: "",
  message: "",
}));

const succeed = ref(false);
const failed = ref(false);
</script>

<style scoped lang="scss">
.form {
  margin-bottom: 96px;
}
.btn {
  display: block;
  margin: 0 auto;
}

h1 {
  font-size: 48px;
  line-height: 64px;
  margin-top: 100px;
  display: flex;
  justify-content: center;
  margin-bottom: 20px;

  @media (max-width: $media-mobile-breakpoint) {
    margin-top: 32px;
  }
}

.input-field {
  margin: 0 auto;
  display: block;
  width: 70%;
  height: 60px;
  border: none;
  border-radius: 15px;
  background-color: $color-background-mid;
  color: $color-primary;
  font-family: inherit;
  padding-left: 20px;
  font-size: 1.1em;
  margin-bottom: 30px;

  @media (max-width: $media-mobile-breakpoint) {
    width: 100%;
    margin-bottom: 20px;
  }
}

.text-area {
  min-height: 300px;
  height: 300px;
  min-width: 70%;
  max-width: 70%;
  padding-top: 17px;

  @media (max-width: $media-mobile-breakpoint) {
    min-width: 100%;
    max-width: 100%;
  }
}

.message {
  margin-top: 24px;
  min-height: 24px;
  font-size: 24px;
  text-align: center;
}
</style>
