import { getProjectById } from "@/server/db/projects";

export default defineEventHandler((event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  return getProjectById({ id });
});
