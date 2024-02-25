import { getImageById, updateImageById } from "~/server/db/images";

import { StatusCode } from "status-code-enum";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  const candidate = await getImageById({ id });
  const data = await readBody(event);

  if (!candidate) {
    setResponseStatus(event, StatusCode.ClientErrorNotFound);
    return {
      status: StatusCode.ClientErrorNotFound,
      message: "ClientErrorNotFound",
    };
  }

  return updateImageById({ id, data }).then(
    (data) => data,
    (error) => error
  );
});
