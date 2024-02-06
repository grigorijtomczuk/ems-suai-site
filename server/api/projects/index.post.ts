import {} from "@/server/db/projects";

import type { ICreateProjectRequest } from "@/types/api-types";

export default defineEventHandler(async (event) => {
  const data: ICreateProjectRequest = await readBody(event);
  // return await createUser(data);
});
