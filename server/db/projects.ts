// import type { ICreateUserRequest } from "@/types/api-types";
import prisma from "@/server/utils/prisma";

export const getProjects = async () => await prisma.project.findMany();
