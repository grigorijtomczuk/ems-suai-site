<template>
  <footer class="footer">
    <div class="footer_content">
      <div class="logo" @click="toMain()">
        <img class="logo_img" src="@/assets/logo.svg" />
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
          <div class="info_item_title">
            Отдел информационно-стратегических коммуникаций и рекламы:
          </div>
          <div class="info_item_text">pr@guap.ru</div>
        </div>
        <div class="info_item">
          <div class="info_item_title">Вопросы по работе сайта:</div>
          <div class="info_item_text">ais_team@guap.ru</div>
        </div>
        <div class="info_item">
          <div class="info_item_title">Отдел делопроизводства:</div>
          <div class="info_item_text">
            +7-812-494-70-05, +7-812-494-70-57 (факс), info@guap.ru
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
  // position: absolute;
  // bottom: 0;
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  border-top: 1px solid $dark-secondary;
  width: 100%;
  height: 216px;
  background-color: $dark-foreground;
  &_content {
    margin: 0 auto;
    width: 70%;
    display: grid;
    grid-template: auto / 1fr 3fr;
    align-items: center;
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
    object-fit: contain;
    filter: brightness(0) invert(1);
  }
  &_text {
    margin-left: 15px;
    font-size: 24px;
    align-self: center;
  }
}

.nav-buttons {
  grid-area: 1 / 2;
  display: flex;
  align-items: center;
  gap: 8px;
  &_button {
    border: 1px solid $dark-primary;
    border-radius: 3px;
    font-size: 14px;
    padding: 8px 10px;
    text-decoration: none;
    color: $dark-primary;
    // max-width: 175px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    &:hover {
      color: $dark-accent;
      border-color: $dark-accent;
    }
  }
}

.info {
  grid-area: 2 / 2;
  display: grid;
  grid-template: 1fr 1fr / 12fr 11fr;
  margin-top: 16px;
  line-height: 1.2;
  &_item {
    &_title {
      color: $dark-secondary;
    }
    &_text {
      color: $dark-primary;
    }
  }
}
</style>
