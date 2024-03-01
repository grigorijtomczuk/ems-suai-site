import { getImageById } from "@/server/db/images";

export default defineEventHandler((event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  return getImageById({ id });
});
