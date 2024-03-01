import type { ICreateNewsRequest } from "@/types/api-types";
import { createNews } from "@/server/db/news";

export default defineEventHandler(async (event) => {
  const data: ICreateNewsRequest = await readBody(event);
  return await createNews(data);
});
