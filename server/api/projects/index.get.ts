import { getProjects } from "@/server/db/projects";

export default defineEventHandler(async (event) => {
  return await getProjects();
});
