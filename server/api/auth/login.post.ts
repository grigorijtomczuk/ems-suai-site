import type { ISubmitCredentialsRequest } from "~/types/api-types";
import { sign } from "jsonwebtoken";

const refreshTokens: Record<number, Record<string, any>> = {};
export const SECRET = process.env.AUTH_SECRET!;

export default defineEventHandler(async (event) => {
  const body = await readBody<ISubmitCredentialsRequest>(event);
  if (body.login !== "login" || body.password !== "pass") {
    throw createError({
      statusCode: 403,
      statusMessage: "Unauthorized",
    });
  }

  const expiresIn = "12h";
  const refreshToken =
    Math.floor(Math.random() * (1000000000000000 - 1 + 1)) + 1;
  const { login } = body;
  const user = {
    login,
  };

  const accessToken = sign(user, SECRET, {
    expiresIn,
  });
  refreshTokens[refreshToken] = {
    accessToken,
    user,
  };

  return {
    token: {
      accessToken,
      refreshToken,
    },
  };
});
