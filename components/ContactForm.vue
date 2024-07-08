<template>
  <form class="form" :novalidate="true" @submit.prevent="submit(form)">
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
    <UIMyButton class="btn" opaque>ОТПРАВИТЬ</UIMyButton>
  </form>
</template>

<script setup lang="ts">
import { useToast } from "vue-toastification";
import type {
  ISendFormEmailRequest,
  ISendFormEmailResponse,
} from "~/types/api-types";

const toast = useToast();

async function submit(form: ISendFormEmailRequest) {
  await $fetch<ISendFormEmailResponse>("/api/contact", {
    method: "POST",
    body: form,
  })
    .then(() => {
      form.name = "";
      form.email = "";
      form.message = "";
      toast.success("Спасибо! Ваше сообщение отправлено.");
    })
    .catch(() => {
      toast.error("Что-то пошло не так...");
    });
}

const form = useState("form", () => ({
  name: "",
  email: "",
  message: "",
}));
</script>

<style scoped lang="scss">
.form {
  margin-bottom: 96px;
}

.btn {
  display: block;
  margin: 0 auto;
}

.input-field {
  margin: 0 auto;
  margin-bottom: 30px;

  @media (max-width: $media-mobile-breakpoint) {
    width: 100%;
    margin-bottom: 20px;
  }
}

.text-area {
  @media (max-width: $media-mobile-breakpoint) {
    min-width: 100%;
    max-width: 100%;
  }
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

.message {
  margin-top: 24px;
  min-height: 24px;
  font-size: 24px;
  text-align: center;
}
</style>
