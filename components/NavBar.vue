<template>
  <nav class="navbar">
    <div class="logo" @click="toMain()">
      <img class="logo_img" src="../assets/logo.svg" />
      <p class="logo_text">ЛВВС<br />4 ИНСТИТУТА</p>
    </div>
    <div class="nav-buttons">
      <NuxtLink to="/">Главная</NuxtLink>
      <NuxtLink to="/news">Новости</NuxtLink>
      <NuxtLink to="/projects">Проекты</NuxtLink>
      <NuxtLink to="/team">Команда</NuxtLink>
      <NuxtLink to="/gallery">Галерея</NuxtLink>
    </div>

    <button id="theme-switcher" @click="switchTheme()">
      <SvgoSystem class="theme-icon" :class="{ active: themeCookie == 0 }" />
      <SvgoSun class="theme-icon" :class="{ active: themeCookie == 1 }" />
      <SvgoMoon class="theme-icon" :class="{ active: themeCookie == 2 }" />
    </button>
  </nav>
</template>

<script setup lang="ts">
const colorMode = useColorMode()

const themeCookie = useCookie<number>('theme')
themeCookie.value = themeCookie.value || 0;

switch (themeCookie.value) {
  case 0:
    colorMode.preference = 'system'
    break;
  case 1:
    colorMode.preference = 'light'
    break;
  case 2:
    colorMode.preference = 'dark'
    break;
  default:
    break;
}
console.log(colorMode.preference)

const switchTheme = () => {
  let theme = themeCookie.value;
  theme++;

  if (theme > 2) {
    theme = 0;
  }

  themeCookie.value = theme
}

</script>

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

#theme-switcher {
  margin-right: 15px;
  position: absolute;
  right: 0;
  background-color: transparent;
  border: none;
  margin-top: auto;
  margin-bottom: auto;
  height: 100%;

  display: block;
  color: white;

  &:hover {
    cursor: pointer;
  }

  .nuxt-icon {
    height: 60%;
    width: auto;
    display: none;

  }

  .active {
    display: block;
  }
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
    user-select: none;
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
  user-select: none;

  :hover {
    cursor: pointer;
  }

  &_img {
    padding: 5px;
    height: 100%;
    object-fit: contain;
  }

  &_text {
    align-self: center;
  }

  @media (max-width: $media-mobile-breakpoint) {
    margin-left: 0;
  }
}
</style>
