import type { ICreateUserRequest } from "@/types/api-types";
import prisma from "@/server/utils/prisma";

export const getUsers = async () => await prisma.user.findMany();
export const createUser = async (data: ICreateUserRequest) =>
  await prisma.user.create({ data });

// TODO: type-safety responses
// TODO: db operations
