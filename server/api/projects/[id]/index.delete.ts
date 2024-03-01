import { deleteProjectById, getProjectById } from "~/server/db/projects";

import { StatusCode } from "status-code-enum";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  const candidate = await getProjectById({ id });

  if (!candidate) {
    setResponseStatus(event, StatusCode.ClientErrorNotFound);
    return {
      status: StatusCode.ClientErrorNotFound,
      message: "ClientErrorNotFound",
    };
  }

  return deleteProjectById({ id }).then(
    (data) => data,
    (error) => error
  );
});
