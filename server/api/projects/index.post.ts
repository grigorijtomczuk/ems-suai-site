import type { ICreateProjectRequest } from "@/types/api-types";
import { createProject } from "@/server/db/projects";

export default defineEventHandler(async (event) => {
  const data: ICreateProjectRequest = await readBody(event);
  return await createProject(data);
});
