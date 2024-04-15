import { getProjectById, updateProjectById } from "~/server/db/projects";

import { StatusCode } from "status-code-enum";

export default defineEventHandler(async (event) => {
  const id = parseInt(getRouterParam(event, "id")!);
  const candidate = await getProjectById({ id });
  const { data } = await readBody(event);

  if (!candidate) {
    setResponseStatus(event, StatusCode.ClientErrorNotFound);
    return {
      status: StatusCode.ClientErrorNotFound,
      message: "ClientErrorNotFound",
    };
  }

  return updateProjectById({ id, data }).then(
    (data) => data,
    (error) => error
  );
});
