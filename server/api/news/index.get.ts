import { getNews } from "@/server/db/news";

export default defineEventHandler(async (event) => {
  let { page, limit } = getQuery(event);
  page = parseInt(page!.toString());
  limit = parseInt(limit!.toString());
  const news = await getNews();
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  return news.slice(startIndex, endIndex);
});
