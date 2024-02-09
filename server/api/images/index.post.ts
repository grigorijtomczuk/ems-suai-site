import type { ICreateImageRequest } from "@/types/api-types";
import { createImage } from "@/server/db/images";

export default defineEventHandler(async (event) => {
  const data: ICreateImageRequest = await readBody(event);
  return await createImage(data);
});
