import { deleteTagById, getTagById } from "~/server/db/tags";

import { StatusCode } from "status-code-enum";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  const candidate = await getTagById({ id });

  if (!candidate) {
    setResponseStatus(event, StatusCode.ClientErrorNotFound);
    return {
      status: StatusCode.ClientErrorNotFound,
      message: "ClientErrorNotFound",
    };
  }

  return deleteTagById({ id }).then(
    (data) => data,
    (error) => error
  );
});
