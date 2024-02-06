import {} from "@/server/db/images";

import type { ICreateImageRequest } from "@/types/api-types";

export default defineEventHandler(async (event) => {
  const data: ICreateImageRequest = await readBody(event);
  // return await createUser(data);
});
