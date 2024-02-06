import { getNews } from "@/server/db/news";

export default defineEventHandler(async (event) => {
  return await getNews();
});
