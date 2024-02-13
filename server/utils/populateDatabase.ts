// * Dev-only
// Наполняет пустую БД mock-данными

// import { createImage, getImages } from "~/server/db/images";
import { createNews, getNews } from "~/server/db/news";
import { createProject, getProjects } from "~/server/db/projects";
import { createTag, getTags } from "~/server/db/tags";

export default async function () {
  const keys: number[] = [...Array(18).keys()];

  if (!(await getTags()).length) {
    await createTag({
      name: "Встраиваемые системы",
    });
    await createTag({
      name: "IoT",
    });
    await createTag({
      name: "Мероприятия",
    });
    await createTag({
      name: "События",
    });
    await createTag({
      name: "Информация",
    });
  }

  if (!(await getNews()).length) {
    for (const i of keys) {
      await createNews({
        title: `Новость ${i}`,
        text: "Текст новости",
        tagIds: [],
        imageIds: [],
      });
    }
  }

  if (!(await getProjects()).length) {
    for (const i of keys) {
      await createProject({
        title: `Проект ${i}`,
        text: "Текст проекта",
        showcaseImageId: null,
        imageIds: [],
      });
    }
  }

  // if (!(await getImages()).length) {
  //   for (const i of keys) {
  //     await createImage({
  //       image: Buffer.prototype,
  //     });
  //   }
  // }
}
