import type { ICreateUserRequest } from "@/types/api-types";
import { createUser } from "@/server/db/users";

export default defineEventHandler(async (event) => {
  const data: ICreateUserRequest = await readBody(event);
  return await createUser(data);
});
