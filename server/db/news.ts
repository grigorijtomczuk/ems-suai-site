import type {
  ICreateNewsRequest,
  IDeleteNewsByIdRequest,
  IDeleteNewsByTitleRequest,
  IGetAllNewsRequest,
  IGetNewsByIdRequest,
  IGetNewsByTitleRequest,
  IUpdateNewsByIdRequest,
} from "@/types/api-types";

import prisma from "@/server/utils/prisma";

export const getNews = async ({}: IGetAllNewsRequest) =>
  await prisma.news.findMany();
export const getNewsById = async ({ id }: IGetNewsByIdRequest) =>
  await prisma.news.findUnique({ where: { id } });
export const getNewsByTitle = async ({ title }: IGetNewsByTitleRequest) =>
  await prisma.news.findUnique({ where: { title } });

export const createNews = async (data: ICreateNewsRequest) =>
  await prisma.news.create({ data });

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
