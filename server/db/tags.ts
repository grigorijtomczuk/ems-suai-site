import type {
  ICreateTagRequest,
  IDeleteTagByIdRequest,
  IDeleteTagByNameRequest,
  IGetAllTagsRequest,
  IGetTagByIdRequest,
  IGetTagByNameRequest,
  IUpdateTagByIdRequest,
} from "@/types/api-types";

import prisma from "@/server/utils/prisma";

export const getTags = async ({}: IGetAllTagsRequest) =>
  await prisma.tag.findMany();
export const getTagById = async ({ id }: IGetTagByIdRequest) =>
  await prisma.tag.findUnique({ where: { id } });
export const getTagByName = async ({ name }: IGetTagByNameRequest) =>
  await prisma.tag.findUnique({ where: { name } });

export const createTag = async (data: ICreateTagRequest) =>
  await prisma.tag.create({ data });

export const updateTagById = async ({ id, data }: IUpdateTagByIdRequest) =>
  await prisma.tag.update({
    where: { id },
    data: { name: data.name! },
  });

export const deleteTagById = async ({ id }: IDeleteTagByIdRequest) =>
  await prisma.tag.delete({ where: { id } });
export const deleteTagByName = async ({ name }: IDeleteTagByNameRequest) =>
  await prisma.tag.delete({ where: { name } });
