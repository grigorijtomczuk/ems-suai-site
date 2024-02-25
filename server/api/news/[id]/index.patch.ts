import { getNewsById, updateNewsById } from "@/server/db/news";

import { StatusCode } from "status-code-enum";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  const candidate = await getNewsById({ id });
  const data = await readBody(event);

  if (!candidate) {
    setResponseStatus(event, StatusCode.ClientErrorNotFound);
    return {
      status: StatusCode.ClientErrorNotFound,
      message: "ClientErrorNotFound",
    };
  }

  return updateNewsById({ id, data }).then(
    (data) => data,
    (error) => error
  );
});
