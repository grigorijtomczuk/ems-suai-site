import { deleteNewsById, getNewsById } from "@/server/db/news";

import { StatusCode } from "status-code-enum";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  const candidate = await getNewsById({ id });

  if (!candidate) {
    setResponseStatus(event, StatusCode.ClientErrorNotFound);
    return {
      status: StatusCode.ClientErrorNotFound,
      message: "ClientErrorNotFound",
    };
  }

  return deleteNewsById({ id }).then(
    (data) => data,
    (error) => error
  );
});
