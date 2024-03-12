<template>
  <footer class="footer">
    <div class="footer_content">
      <div class="logo" @click="toMain()">
        <SvgoLogo class="logo_img" />
        <p class="logo_text">ЛВВС<br />4 ИНСТИТУТА</p>
      </div>
      <div class="nav-buttons">
        <NuxtLink to="/" class="nav-buttons_button">Главная</NuxtLink>
        <NuxtLink to="/news" class="nav-buttons_button">Новости</NuxtLink>
        <NuxtLink to="/projects" class="nav-buttons_button">Проекты</NuxtLink>
        <NuxtLink to="/team" class="nav-buttons_button">Команда</NuxtLink>
        <NuxtLink to="/gallery" class="nav-buttons_button">Галерея</NuxtLink>
        <NuxtLink to="#" class="nav-buttons_button"
          >Политика обработки персональных данных</NuxtLink
        >
      </div>
      <div class="info">
        <div class="info_item">
          <div class="info_item_title">Контактная электронная почта:</div>
          <div class="info_item_text">
            <a class="link-oneline" href="mailto:emslab@guap.ru"
              >emslab@guap.ru</a
            >
          </div>
        </div>
        <div class="info_item">
          <div class="info_item_title">Вопросы по работе сайта:</div>
          <div class="info_item_text">
            <a class="link-oneline" href="mailto:devemslab@guap.ru"
              >devemslab@guap.ru</a
            >
          </div>
        </div>
        <div class="info_item">
          <div class="info_item_title">Отдел разработки:</div>
          <div class="info_item_text">
            +7 (123) 456-78-90,
            <a class="link-oneline" href="mailto:emsdevdept@guap.ru"
              >emsdevdept@guap.ru</a
            >
          </div>
        </div>
        <div class="info_item">
          <div class="info_item_title">Почтовый адрес:</div>
          <div class="info_item_text">
            ГУАП, ул. Большая Морская, д. 67, лит. А, Санкт-Петербург, 190000,
            Россия
          </div>
        </div>
      </div>
    </div>
  </footer>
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
.footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  border-top: 1px solid $color-secondary;
  width: 100%;
  height: 216px;
  background-color: $color-foreground;

  &_content {
    margin: 0 auto;
    width: 70%;
    display: grid;
    grid-template: auto / 1fr 3fr;
    align-items: center;
  }

  // FIXME: mobile footer
  @media (max-width: $media-mobile-breakpoint) {
    display: none;
  }
}

.logo {
  display: flex;
  justify-content: center;
  justify-self: center;
  width: 263px;
  height: 72px;
  grid-area: 1 / 1 / span 2;
  user-select: none;
  cursor: pointer;

  &_img {
    padding: 5px 0;
    height: 100%;
    width: auto;
    stroke: $color-primary;
    object-fit: contain;
  }

  &_text {
    margin-left: 15px;
    font-size: 24px;
    align-self: center;
    font-weight: 700;
  }
}

.nav-buttons {
  grid-area: 1 / 2;
  display: flex;
  align-items: center;
  gap: 8px;

  &_button {
    transition: $transition-normal;
    border: 1px solid $color-primary;
    border-radius: 3px;
    font-size: 14px;
    padding: 8px 10px;
    text-decoration: none;
    color: $color-primary;
    // max-width: 175px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    user-select: none;

    &:hover {
      color: $color-accent;
      border-color: $color-accent;
    }
  }
}

.info {
  grid-area: 2 / 2;
  display: grid;
  grid-template: 1fr 1fr / 1fr 1fr;
  width: 70%;
  margin-top: 16px;
  line-height: 1.2;

  &_item {
    &_title {
      color: $color-secondary;
    }

    &_text {
      color: $color-primary;
    }
  }
}
</style>
