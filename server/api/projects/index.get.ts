import { getProjects } from "@/server/db/projects";

export default defineEventHandler(async (event) => {
  const projects = await getProjects();
  let { page, limit } = getQuery(event);

  if (page && limit) {
    page = parseInt(page.toString());
    limit = parseInt(limit.toString());
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    return projects.slice(startIndex, endIndex);
  }

  return projects;
});

// TODO: Type safe responses
