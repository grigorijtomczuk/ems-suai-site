import { getNews } from "@/server/db/news";

export default defineEventHandler(async (event) => {
  const news = await getNews();
  let { page, limit } = getQuery(event);

  if (page && limit) {
    page = parseInt(page.toString());
    limit = parseInt(limit.toString());
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const maxPage = Math.ceil(news.length / limit);
    return {
      max_page: maxPage,
      data: news.slice(startIndex, endIndex),
    };
  }

  return { data: news };
});
