// import type { ICreateUserRequest } from "@/types/api-types";
import prisma from "@/server/utils/prisma";

export const getNews = async () => await prisma.news.findMany();
