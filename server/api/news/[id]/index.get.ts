import { getNewsById } from "@/server/db/news";

export default defineEventHandler((event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  return getNewsById({ id });
});
