import type {
  ICreateImageRequest,
  IDeleteImageByIdRequest,
  IGetAllImagesRequest,
  IGetImageByIdRequest,
  IUpdateImageByIdRequest,
} from "@/types/api-types";

import prisma from "@/server/utils/prisma";

export const getImages = async ({}: IGetAllImagesRequest) =>
  await prisma.image.findMany();
export const getImageById = async ({ id }: IGetImageByIdRequest) =>
  await prisma.image.findUnique({ where: { id } });

export const createImage = async (data: ICreateImageRequest) =>
  await prisma.image.create({ data });

export const updateImageById = async ({ id, data }: IUpdateImageByIdRequest) =>
  await prisma.image.update({
    where: { id },
    data: { image: data.image! },
  });

export const deleteImageById = async ({ id }: IDeleteImageByIdRequest) =>
  await prisma.image.delete({ where: { id } });
