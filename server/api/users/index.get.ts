import { getUsers } from "@/server/db/users";

export default defineEventHandler(async (event) => {
  return await getUsers().then(
    (users) => {
      setResponseStatus(event, 200);
      return users;
    },
    (error) => {
      setResponseStatus(event, 400);
    }
  );
});
