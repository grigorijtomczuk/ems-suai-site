<template>
  <div class="container">
    <section class="people-block">
      <h1 class="heading">Программисты</h1>

      <div class="people">
        <div class="person-card">
          <div class="person-card_image">
            <SvgoPerson class="person-card_icon" />
          </div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image">
            <SvgoPerson class="person-card_icon" />
          </div>
          <div class="person-card_name">Киселев Дмитрий Сергеевич</div>
        </div>
        <div class="person-card">
          <div class="person-card_image">
            <SvgoPerson class="person-card_icon" />
          </div>
          <div class="person-card_name">Иванова Оксана Даниловна</div>
        </div>
        <div class="person-card">
          <div class="person-card_image">
            <SvgoPerson class="person-card_icon" />
          </div>
          <div class="person-card_name">Иванова Оксана Даниловна</div>
        </div>
        <div class="person-card">
          <div class="person-card_image">
            <SvgoPerson class="person-card_icon" />
          </div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
      </div>
    </section>

    <section class="people-block">
      <h1 class="heading">Инженеры</h1>

      <div class="people">
        <div class="person-card">
          <div class="person-card_image">
            <SvgoPerson class="person-card_icon" />
          </div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image">
            <SvgoPerson class="person-card_icon" />
          </div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image">
            <SvgoPerson class="person-card_icon" />
          </div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image">
            <SvgoPerson class="person-card_icon" />
          </div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image">
            <SvgoPerson class="person-card_icon" />
          </div>
          <div class="person-card_name">Иванов Иван Иванович</div>
        </div>
        <div class="person-card">
          <div class="person-card_image">
            <SvgoPerson class="person-card_icon" />
          </div>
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
  margin: 0 auto;
  width: 90%;
  max-width: 1420px;
}

.heading {
  margin-top: 90px;
  font-weight: bold;
  font-size: 64px;
  text-align: center;

  @media (max-width: $media-mobile-breakpoint) {
    margin-top: 32px;
  }
}

.people-block {
  & + & {
    margin-top: 90px;
  }
  &:last-child {
    margin-bottom: 100px;
  }
}

.people {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 60px;
  margin-top: 60px;
}

.person-card {
  width: 380px;
  &:nth-child(odd) &_image {
    transform: rotate(-1deg);
  }
  &:nth-child(even) &_image {
    transform: rotate(1deg);
  }

  &_name {
    text-align: center;
    font-size: 28px;
    line-height: 34px;
    margin-top: 24px;
    max-width: 75%;
    margin-left: auto;
    margin-right: auto;
    @media (max-width: $media-mobile-breakpoint) {
      font-size: 22px;
    }
  }

  &_image {
    width: 330px;
    height: 430px;
    background-color: $color-background-mid;
    border-radius: 50px;
    margin: 0 auto;
  }

  &_icon {
    color: $color-secondary;
    font-size: 225px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}
</style>
