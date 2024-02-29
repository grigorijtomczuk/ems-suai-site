import type {
  ICreateNewsRequest,
  IDeleteNewsByIdRequest,
  IDeleteNewsByTitleRequest,
  IGetNewsByIdRequest,
  IGetNewsByTitleRequest,
  IUpdateNewsByIdRequest,
} from "@/types/api-types";

import prisma from "@/server/utils/prisma";

export const getNews = async () => await prisma.news.findMany();
export const getNewsById = async ({ id }: IGetNewsByIdRequest) =>
  await prisma.news.findUnique({ where: { id }, include: { tags: true } });
export const getNewsByTitle = async ({ title }: IGetNewsByTitleRequest) =>
  await prisma.news.findUnique({ where: { title } });

export const createNews = async (data: ICreateNewsRequest) =>
  await prisma.news.create({
    data: {
      title: data.title,
      text: data.text,
      images: {
        connect: data.imageIds.map((imageId) => ({
          id: imageId,
        })),
      },
      tags: {
        connect: data.tagIds.map((tagId) => ({
          id: tagId,
        })),
      },
    },
  });

export const updateNewsById = async ({ id, data }: IUpdateNewsByIdRequest) =>
  await prisma.news.update({
    where: { id },
    data: {
      title: data.title!,
      text: data.text!,
      updatedAt: new Date(),
    },
  });

export const deleteNewsById = async ({ id }: IDeleteNewsByIdRequest) =>
  await prisma.news.delete({ where: { id } });
export const deleteNewsByTitle = async ({ title }: IDeleteNewsByTitleRequest) =>
  await prisma.news.delete({ where: { title } });
