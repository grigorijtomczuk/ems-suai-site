import { getTags } from "@/server/db/tags";

export default defineEventHandler(async (event) => {
  return await getTags();
});
