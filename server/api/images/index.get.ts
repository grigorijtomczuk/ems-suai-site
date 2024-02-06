import { getImages } from "@/server/db/images";

export default defineEventHandler(async (event) => {
  return await getImages();
});
