<template>
  <div class="navbar">
    <div class="logo">
      <img class="logo_img" src="~/assets/logo.svg"/>
      <p class="logo_text">ЛВВС<br/>4 ИНСТИТУТА</p>
    </div>
    <div class="nav_buttons">
      <NuxtLink to="/">Главная</NuxtLink>
      <NuxtLink to="/news">Новости</NuxtLink>
      <NuxtLink to="/projects">Проекты</NuxtLink>
      <NuxtLink to="/team">Команда</NuxtLink>
      <NuxtLink to="/gallery">Галерея</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  display: flex;
  height: 60px;
  justify-content: space-between;
  filter: drop-shadow(2px 0px 10px rgba(0, 0, 0, .5));
  background-color: var(--dark-foreground);
}

.nav_buttons {
  /* color: var(--dark-text); */
  background-color: var(--dark-foreground);
  /* border-radius: 30px 30px 0 0; */
  margin-top: 30px;
  margin-right: 10%;
  height: 55px;
  border-radius: 30px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  gap: 20px;
  font-weight: bold;
}

.nav_buttons>* {
  text-decoration: none;
  color: inherit;
}

.logo{
  display: flex;
  margin-left: 10%;
}
.logo_img{
  padding: 10px;
  height:100%;
  object-fit: contain;
  filter: brightness(0) invert(1);
}

.logo_text{
  align-self: center;
}

</style>