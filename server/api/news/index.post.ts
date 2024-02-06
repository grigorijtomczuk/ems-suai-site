import {} from "@/server/db/news";

import type { ICreateNewsRequest } from "@/types/api-types";

export default defineEventHandler(async (event) => {
  const data: ICreateNewsRequest = await readBody(event);
  // return await createUser(data);
});
