import { getNewsById } from "@/server/db/news";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  return { data: await getNewsById({ id }) };
});
