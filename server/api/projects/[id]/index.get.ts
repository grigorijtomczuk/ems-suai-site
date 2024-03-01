import { getProjectById } from "@/server/db/projects";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  return { data: await getProjectById({ id }) };
});
