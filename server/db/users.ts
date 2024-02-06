import type {
  ICreateUserRequest,
  IDeleteUserByIdRequest,
  IDeleteUserByLoginRequest,
  IGetAllUsersRequest,
  IGetUserByIdRequest,
  IGetUserByLoginRequest,
  IUpdateUserByIdRequest,
} from "@/types/api-types";

import prisma from "@/server/utils/prisma";

export const getUsers = async ({}: IGetAllUsersRequest) =>
  await prisma.user.findMany();
export const getUserById = async ({ id }: IGetUserByIdRequest) =>
  await prisma.user.findUnique({ where: { id } });
export const getUserByLogin = async ({ login }: IGetUserByLoginRequest) =>
  await prisma.user.findUnique({ where: { login } });

export const createUser = async (data: ICreateUserRequest) =>
  await prisma.user.create({ data });

export const updateUserById = async ({ id, data }: IUpdateUserByIdRequest) =>
  await prisma.user.update({
    where: { id },
    data: { login: data.login!, password: data.password! },
  });

export const deleteUserById = async ({ id }: IDeleteUserByIdRequest) =>
  await prisma.user.delete({ where: { id } });
export const deleteUserByLogin = async ({ login }: IDeleteUserByLoginRequest) =>
  await prisma.user.delete({ where: { login } });

// TODO: type-safety responses
