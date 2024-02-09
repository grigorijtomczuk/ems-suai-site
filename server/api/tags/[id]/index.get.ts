import { getTagById } from "@/server/db/tags";

export default defineEventHandler((event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  return getTagById({ id });
});
