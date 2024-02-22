<template>
  <nav class="navbar">
    <div class="logo" @click="toMain()">
      <img class="logo_img" src="~/assets/logo.svg" />
      <p class="logo_text">ЛВВС<br />4 ИНСТИТУТА</p>
    </div>
    <div class="nav-buttons">
      <NuxtLink to="/">Главная</NuxtLink>
      <NuxtLink to="/news">Новости</NuxtLink>
      <NuxtLink to="/projects">Проекты</NuxtLink>
      <NuxtLink to="/team">Команда</NuxtLink>
      <NuxtLink to="/gallery">Галерея</NuxtLink>
    </div>
  </nav>
</template>

<script lang="ts">
export default {
  methods: {
    toMain() {
      this.$router.push("/");
    },
  },
};
</script>

<style scoped lang="scss">
.navbar {
  z-index: 10;
  position: sticky;
  top: 0;
  display: flex;
  height: 45px;
  justify-content: space-between;
  filter: drop-shadow(2px 0px 10px rgba(0, 0, 0, 0.5));
  background-color: $dark-foreground;
}

.nav-buttons {
  /* color: var(--dark-text); */
  background-color: $dark-foreground;
  /* border-radius: 30px 30px 0 0; */
  margin-top: 18px;
  margin-right: 15%;
  height: 45px;
  border-radius: 30px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: bold;

  * {
    padding: 10px;
    text-decoration: none;
    color: inherit;
    transition: $transition-normal;
  }

  *:hover {
    color: $dark-accent;
  }

  .router-link-exact-active {
    color: $dark-accent;
  }

  @media (max-width: $media-mobile-breakpoint) {
    display: none;
  }
}

.logo {
  display: flex;
  margin-left: 15%;

  -webkit-user-select: none; /* Safari */
  -ms-user-select: none; /* IE 10 and IE 11 */
  user-select: none; /* Standard syntax */

  :hover {
    cursor: pointer;
  }

  &_img {
    padding: 5px;
    height: 100%;
    object-fit: contain;
    filter: brightness(0) invert(1);
  }

  &_text {
    align-self: center;
  }

  @media (max-width: $media-mobile-breakpoint) {
    margin-left: 0;
  }
}
</style>
