<template>
  <nav class="navbar">
    <div class="mobile-menu-open-button" @click="mobileMenuShown = true">
      <SvgoMenu />
    </div>
    <div class="mobile-menu" v-if="mobileMenuShown">
      <div class="mobile-menu_top">
        <div class="mobile-menu_close-button" @click="mobileMenuShown = false">
          <SvgoCross />
        </div>
      </div>
      <div class="mobile-menu_nav-buttons">
        <NuxtLink to="/" @click="mobileMenuShown = false">Главная</NuxtLink>
        <NuxtLink to="/news" @click="mobileMenuShown = false">Новости</NuxtLink>
        <NuxtLink to="/projects" @click="mobileMenuShown = false"
          >Проекты</NuxtLink
        >
        <NuxtLink to="/team" @click="mobileMenuShown = false">Команда</NuxtLink>
        <NuxtLink to="/gallery" @click="mobileMenuShown = false"
          >Галерея</NuxtLink
        >
      </div>
    </div>
    <div class="logo" @click="toMain">
      <SvgoLogo class="logo_img" />
      <p class="logo_text">ЛВВС<br />4 ИНСТИТУТА</p>
    </div>
    <div class="nav-buttons">
      <NuxtLink to="/">Главная</NuxtLink>
      <NuxtLink to="/news">Новости</NuxtLink>
      <NuxtLink to="/projects">Проекты</NuxtLink>
      <NuxtLink to="/team">Команда</NuxtLink>
      <NuxtLink to="/gallery">Галерея</NuxtLink>
    </div>

    <button id="theme-switcher" @click="switchTheme">
      <SvgoSystem class="theme-icon" :class="{ active: themeCookie == 0 }" />
      <SvgoSun class="theme-icon" :class="{ active: themeCookie == 1 }" />
      <SvgoMoon class="theme-icon" :class="{ active: themeCookie == 2 }" />
    </button>
  </nav>
</template>

<script setup lang="ts">
const colorMode = useColorMode();
const themeCookie = useCookie<number>("theme", { maxAge: 259200 });
themeCookie.value = themeCookie.value || 0;

const applyTheme = () => {
  switch (themeCookie.value) {
    case 0:
      colorMode.preference = "system";
      break;
    case 1:
      colorMode.preference = "light";
      break;
    case 2:
      colorMode.preference = "dark";
      break;
    default:
      colorMode.preference = "dark";
      break;
  }
};

applyTheme();

const switchTheme = () => {
  let theme = themeCookie.value;
  theme++;
  if (theme > 2) theme = 0;
  themeCookie.value = theme;

  applyTheme();
};

const mobileMenuShown = ref(false);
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
  background-color: $color-foreground;

  @media (max-width: $media-mobile-breakpoint) {
    justify-content: flex-start;
  }
}

.mobile-menu-open-button {
  display: none;
  position: relative;
  width: 45px;
  height: 45px;
  svg {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    stroke: $color-primary;
    font-size: 32px;
  }
  @media (max-width: $media-mobile-breakpoint) {
    display: block;
  }
}

.mobile-menu {
  position: absolute;
  left: 0;
  width: 30%;
  height: 100vh;
  background-color: $color-background;

  &_top {
    height: 45px;
  }

  &_close-button {
    position: absolute;
    width: 45px;
    height: 45px;
    right: 0;
    svg {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: $color-primary;
      font-size: 32px;
    }
  }

  &_nav-buttons {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-weight: bold;

    * {
      padding: 10px;
      text-decoration: none;
      color: inherit;
      transition: $transition-normal;
      user-select: none;
    }

    *:hover {
      color: $color-accent;
    }

    .router-link-exact-active {
      color: $color-accent;
    }
  }
}

.nav-buttons {
  background-color: $color-foreground;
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
    color: $color-accent;
  }

  .router-link-exact-active {
    color: $color-accent;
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
    height: 45px;
    width: 45px;
    object-fit: contain;
    fill: inherit;
    stroke: $color-primary;
  }

  &_text {
    align-self: center;
    font-weight: 700;
  }

  @media (max-width: $media-mobile-breakpoint) {
    margin-left: 0;
  }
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
  cursor: pointer;

  & .nuxt-icon {
    height: 60%;
    width: auto;
    display: none;
    &.active {
      display: block;
    }
  }

  & .theme-icon {
    color: $color-primary;
    transition: $transition-normal;
  }

  &:hover .theme-icon {
    color: $color-accent;
  }
}
</style>
