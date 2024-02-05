// import type { ICreateUserRequest } from "@/types/api-types";
import prisma from "@/server/utils/prisma";

export const getTags = async () => await prisma.tag.findMany();
