import { getImages } from "@/server/db/images";

export default defineEventHandler(async (event) => {
  const images = await getImages();
  let { page, limit } = getQuery(event);

  if (page && limit) {
    page = parseInt(page.toString());
    limit = parseInt(limit.toString());
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const maxPage = Math.ceil(images.length / limit);
    return {
      max_page: maxPage,
      data: images.slice(startIndex, endIndex),
    };
  }

  return { data: images };
});
