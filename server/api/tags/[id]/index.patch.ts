import { getTagById, updateTagById } from "~/server/db/tags";

import { StatusCode } from "status-code-enum";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  const candidate = await getTagById({ id });
  const data = await readBody(event);

  if (!candidate) {
    setResponseStatus(event, StatusCode.ClientErrorNotFound);
    return {
      status: StatusCode.ClientErrorNotFound,
      message: "ClientErrorNotFound",
    };
  }

  return updateTagById({ id, data }).then(
    (data) => data,
    (error) => error
  );
});
