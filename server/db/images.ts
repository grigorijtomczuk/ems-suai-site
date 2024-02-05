// import type { ICreateUserRequest } from "@/types/api-types";
import prisma from "@/server/utils/prisma";

export const getImages = async () => await prisma.image.findMany();
