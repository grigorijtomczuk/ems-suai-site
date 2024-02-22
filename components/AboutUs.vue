<template>
  <div class="about-us">
    <div class="flex">
      <div class="text">
        <h1 class="heading">О нас</h1>
        <p class="text_paragraph">
          Научная лаборатория встраиваемых вычислительных систем активно
          сотрудничает с другими исследовательскими группами и промышленными
          партнерами, участвует в международных конференциях и публикует
          результаты своих исследований в ведущих научных журналах и сборниках.
        </p>
        <p class="text_paragraph">
          В лаборатории работают
          <NuxtLink class="link-multiline" to="/team"
            >опытные инженеры, программисты и ученые</NuxtLink
          >, которые занимаются разработкой и анализом алгоритмов и архитектур
          встраиваемых вычислительных устройств, а также оптимизацией
          программного обеспечения и аппаратных компонентов для достижения
          максимальной эффективности и производительности.
        </p>
      </div>
      <div class="parallax">
        <img
          class="parallax_image"
          id="top-image"
          src="@/assets/controller1.png"
          draggable="false"
          alt=""
        />
        <img
          class="parallax_image"
          id="right-image"
          src="@/assets/circuit.png"
          draggable="false"
          alt=""
        />
        <img
          class="parallax_image"
          id="left-image"
          src="@/assets/controller2.png"
          draggable="false"
          alt=""
        />
      </div>
    </div>
    <img
      class="background"
      src="@/assets/background.png"
      draggable="false"
      alt=""
    />
  </div>
</template>

<style scoped lang="scss">
.about-us {
  position: relative;
  margin-bottom: 80px;
}

.heading {
  font-size: 48px;
  line-height: 64px;
  font-weight: bold;
  margin-bottom: 30px;

  @media (max-width: $media-mobile-breakpoint) {
    font-size: 32px;
    line-height: 28px;
  }
}

.flex {
  display: flex;
  justify-content: space-between;
}

.text {
  flex-basis: 50%;
  font-size: 24px;
  line-height: 34px;

  &_paragraph + &_paragraph {
    margin-top: 20px;
  }

  @media (max-width: $media-mobile-breakpoint) {
    flex-basis: 100%;
    font-size: 16px;
    line-height: 20px;
  }
}

.parallax {
  position: relative;
  flex-basis: 700px;
  height: 600px;

  &_image {
    position: absolute;
    display: block;
    object-fit: fill;
    user-select: none;
  }

  & #top-image {
    z-index: 3;
    width: 380px;
    transform: rotate(-14deg);
    top: 20%;
    left: 22%;
  }
  & #right-image {
    z-index: 2;
    width: 430px;
    transform: rotate(11deg);
    bottom: 15%;
    right: 0;
  }
  & #left-image {
    z-index: 1;
    width: 450px;
    transform: rotate(-5deg);
    bottom: 15%;
    left: 0;
  }

  @media (max-width: $media-mobile-breakpoint) {
    display: none;
  }
}

.background {
  position: absolute;
  // FIXME: выровнять background без отрицательного позиционирования
  right: -21%;
  top: 0;
  z-index: -1;
  user-select: none;

  @media (max-width: $media-mobile-breakpoint) {
    display: none;
  }
}
</style>
