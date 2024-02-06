import {} from "@/server/db/tags";

import type { ICreateTagRequest } from "@/types/api-types";

export default defineEventHandler(async (event) => {
  const data: ICreateTagRequest = await readBody(event);
  // return await createUser(data);
});
