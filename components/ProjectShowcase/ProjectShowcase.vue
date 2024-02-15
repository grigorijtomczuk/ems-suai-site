<template>
  <h1>Наши проекты</h1>
  <ProjectCard
    class="proj_card"
    v-for="(project, index) in projects"
    :key="index"
    :project_name="project.name"
    :project_description="project.description"
    :project_img="project.img"
    :class="{ left: (index + 1) % 2 == 0 }"
  />
  <MyButton class="btn" @click="toProjects()">ПОКАЗАТЬ БОЛЬШЕ</MyButton>
</template>

<script lang="ts">
import ProjectCard from "@/components/ProjectShowcase/ProjectCard.vue";
import MyButton from "@/components/UI/MyButton.vue";

export default {
  data() {
    return {
      projects: [
        {
          name: "Звуковизор",
          description:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio optio, provident voluptatibus voluptates nobis beatae aliquid doloribus ex modi aperiam fugiat laudantium quae sunt sapiente enim eaque neque perferendis aut?",
          img: "/camera.png",
        },
        {
          name: "Робот",
          description:
            "Eu elit occaecat mollit culpa enim consectetur nulla. Proident tempor velit voluptate voluptate sint fugiat nisi ea fugiat sit quis proident incididunt. Laboris velit ex id ullamco excepteur consequat minim enim proident. Aliqua esse sint pariatur aliquip aliquip.",
          img: "/circuit.png",
        },
        {
          name: "Проект",
          description:
            "Elit anim in cupidatat enim. Laborum fugiat nostrud culpa dolor aliqua reprehenderit. Excepteur culpa Lorem mollit reprehenderit incididunt consequat eu.Lorem incididunt nulla laborum ad incididunt dolor eu ut ipsum laboris occaecat commodo officia amet.",
          img: "/server.png",
        },
      ],
    };
  },
  methods: {
    toProjects() {
      this.$router.push("/projects");
    },
  },
  components: { ProjectCard, MyButton },
};
</script>

<style scoped lang="scss">
h1 {
  font-size: 48px;
  line-height: 64px;
  margin-bottom: 30px;
}

.btn {
  display: block;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 30px;
}

.proj_card {
  margin-bottom: 100px;
  margin-right: 5%;
}

.proj_card:nth-child(2n + 1) {
  display: flex;
  margin-left: 5%;
  margin-right: 0%;
}

.proj_card:nth-last-child(2) {
  margin-bottom: 30px;
}
</style>
