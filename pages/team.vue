<template>
  <div class="container">
    <section class="people-block">
      <h1 class="heading">Программисты</h1>

      <div class="people">
        <div class="person-card">
          <div class="person-card_image"></div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image"></div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image"></div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image"></div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image"></div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
      </div>
    </section>

    <section class="people-block">
      <h1 class="heading">Инженеры</h1>

      <div class="people">
        <div class="person-card">
          <div class="person-card_image"></div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image"></div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image"></div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image"></div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image"></div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image"></div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "Команда",
});
</script>

<style scoped lang="scss">
.container {
  // width: 75%;
  width: 1420px;
  margin: 0 auto;
}

.heading {
  margin-top: 90px;
  font-weight: bold;
  font-size: 64px;
  text-align: center;
}

.people-block:last-child {
  margin-bottom: 100px;
}

.people {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 60px;
  margin-top: 60px;
}

.person-card {
  &:nth-child(odd) {
    transform: rotate(-1deg);
  }
  &:nth-child(even) {
    transform: rotate(1deg);
  }
}

.person-card_name {
}

.person-card_image {
  width: 330px;
  height: 430px;
  background-color: #3f3f3f;
  border-radius: 50px;
}
</style>
