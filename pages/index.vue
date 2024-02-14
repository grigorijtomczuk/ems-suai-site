<template>
  <NewsSlider />
  <div class="content">
    <h1>О нас</h1>
    <div class="about">
      <p>Научная лаборатория встраиваемых вычислительных систем активно сотрудничает с другими исследовательскими группами
        и промышленными партнерами, участвует в международных конференциях и публикует результаты своих исследований в
        ведущих научных журналах и сборниках.<br /><br />
        В лаборатории работают опытные инженеры, программисты и ученые, которые занимаются разработкой и анализом
        алгоритмов и архитектур встраиваемых вычислительных устройств, а также оптимизацией программного обеспечения и
        аппаратных компонентов для достижения максимальной эффективности и производительности.</p>

      <div class="paralax">
        <img id="controller1" src="@/assets/controller1.png" alt="circuit">
        <img id="circuit" src="@/assets/circuit.png" alt="circuit">
        <img id="controller2" src="@/assets/controller2.png" alt="circuit">
      </div>
    </div>

    <ProjectShowcase/>
    <ContactForm/>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "Главная",
});
</script>

<style lang="scss" scoped>
// h1 {
//   font-size: 2.5em;
//   margin-bottom: 10px;
// }

.about {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  p {
    width: 100%;
    line-height: 25px;
  }
}

.paralax {
  width: 100%;
  box-sizing: border-box;

  img {
    display: block;
    width: 300px;
    object-fit: fill;
    margin: auto;
  }

  #circuit{
    transform: rotate(15deg);
  }
  #controller1{
    transform: rotate(15deg);
  }
  #controller2{
    transform: rotate(-5deg);
  }
}

.content {
  margin-top: 60px;
  margin-left: 15%;
  margin-right: 15%;
}
</style>
