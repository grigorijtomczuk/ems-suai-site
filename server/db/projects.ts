import type {
  ICreateProjectRequest,
  IDeleteProjectByIdRequest,
  IDeleteProjectByTitleRequest,
  IGetProjectByIdRequest,
  IGetProjectByTitleRequest,
  IUpdateProjectByIdRequest,
} from "@/types/api-types";

import { getImageById } from "@/server/db/images";
import prisma from "@/server/utils/prisma";

export const getProjects = async () => await prisma.project.findMany();
export const getProjectById = async ({ id }: IGetProjectByIdRequest) =>
  await prisma.project.findUnique({ where: { id } });
export const getProjectByTitle = async ({ title }: IGetProjectByTitleRequest) =>
  await prisma.project.findUnique({ where: { title } });

export const createProject = async (data: ICreateProjectRequest) => {
  const showcaseImage = data.showcaseImageId
    ? await getImageById({ id: data.showcaseImageId! })
    : null;
  return await prisma.project.create({
    data: {
      title: data.title,
      text: data.text,
      showcaseImage: showcaseImage?.image,
      images: {
        connect: data.imageIds.map((imageId) => ({
          id: imageId,
        })),
      },
    },
  });
};

export const updateProjectById = async ({
  id,
  data,
}: IUpdateProjectByIdRequest) => {
  const showcaseImage = data.showcaseImageId
    ? await getImageById({ id: data.showcaseImageId! })
    : null;
  return await prisma.project.update({
    where: { id },
    data: {
      title: data.title!,
      text: data.text!,
      isOnShowcase: data.isOnShowcase,
      showcaseImage: showcaseImage?.image,
      updatedAt: new Date(),
    },
  });
};

export const deleteProjectById = async ({ id }: IDeleteProjectByIdRequest) =>
  await prisma.project.delete({ where: { id } });
export const deleteProjectByTitle = async ({
  title,
}: IDeleteProjectByTitleRequest) =>
  await prisma.project.delete({ where: { title } });
