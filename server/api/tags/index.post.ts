import type { ICreateTagRequest } from "@/types/api-types";
import { createTag } from "@/server/db/tags";

export default defineEventHandler(async (event) => {
  const data: ICreateTagRequest = await readBody(event);
  return await createTag(data);
});
