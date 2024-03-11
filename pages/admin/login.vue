<template>
  <form class="form" @submit.prevent="signInWithCredentials">
    <h1>Авторизация</h1>
    <input
      v-model="email"
      class="input-field"
      name="email"
      type="email"
      required
      placeholder="Email"
    />
    <input
      v-model="phone"
      class="input-field"
      name="tel"
      type="tel"
      required
      placeholder="Phone number"
    />
    <input
      v-model="password"
      class="input-field"
      name="password"
      type="password"
      required
      placeholder="Password"
    />
    <UIMyButton>ВОЙТИ</UIMyButton>
  </form>
</template>

<script setup>
async function signInWithCredentials() {
  // Probably you'll do some validation here before submitting to the backend
  // ...

  // This is the object that our backend expects for the `signIn` endpoint
  const credentials = {
    email: email.value,
    phone: phone.value,
    password: password.value,
  };

  try {
    // This sends a POST request to the `auth.provider.endpoints.signIn` endpoint with `credentials` as the body
    await signIn(credentials);
    alert("Successfully logged in!");
  } catch (error) {
    console.error(error);
  }
}

useHead({
  title: "Логин",
});

const email = ref("");
const phone = ref("");
const password = ref("");

const { signIn } = useAuth();
</script>
