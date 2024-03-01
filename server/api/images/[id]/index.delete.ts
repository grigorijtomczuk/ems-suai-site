import { deleteImageById, getImageById } from "@/server/db/images";

import { StatusCode } from "status-code-enum";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  const candidate = await getImageById({ id });

  if (!candidate) {
    setResponseStatus(event, StatusCode.ClientErrorNotFound);
    return {
      status: StatusCode.ClientErrorNotFound,
      message: "ClientErrorNotFound",
    };
  }

  return deleteImageById({ id }).then(
    (data) => data,
    (error) => error
  );
});
