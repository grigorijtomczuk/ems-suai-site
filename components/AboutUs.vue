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
        <KinesisElement id="top-image" class="parallax_item" :strength="30">
          <img
            class="parallax_item_image"
            src="@/assets/images/controller1.png"
            draggable="false"
            alt=""
          />
        </KinesisElement>
        <KinesisElement id="right-image" class="parallax_item" :strength="25">
          <img
            class="parallax_item_image"
            src="@/assets/images/circuit.png"
            draggable="false"
            alt=""
          />
        </KinesisElement>
        <KinesisElement id="left-image" class="parallax_item" :strength="20">
          <img
            class="parallax_item_image"
            src="@/assets/images/controller2.png"
            draggable="false"
            alt=""
          />
        </KinesisElement>
      </div>
    </div>

    <div class="background">
      <div class="background_gradient" />
      <img
        class="background_image"
        src="@/assets/images/background.png"
        draggable="false"
        alt=""
      />
    </div>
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

  &_item {
    position: absolute;

    &_image {
      display: block;
      max-width: 100%;
      max-height: 100%;
      user-select: none;
      filter: drop-shadow($shadow-normal);
    }

    &#top-image {
      z-index: 3;
      width: 380px;
      top: 20%;
      left: 22%;

      & .parallax_item_image {
        transform: rotate(-14deg);
      }
    }

    &#right-image {
      z-index: 2;
      width: 430px;
      bottom: 15%;
      right: 0;

      & .parallax_item_image {
        transform: rotate(11deg);
      }
    }

    &#left-image {
      z-index: 1;
      width: 450px;
      bottom: 15%;
      left: 0;

      & .parallax_item_image {
        transform: rotate(-5deg);
      }
    }
  }

  @media (max-width: $media-mobile-breakpoint) {
    display: none;
  }
}

.background {
  position: absolute;
  right: -21%;
  top: 0;

  &_gradient {
    position: absolute;
    left: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, transparent, $color-background);
  }

  &_image {
    position: relative;
    z-index: -2;
    user-select: none;
    .light-mode & {
      filter: brightness(0.66) invert(1);
    }

    @media (max-width: $media-mobile-breakpoint) {
      display: none;
    }
  }
}
</style>
