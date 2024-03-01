import type {
  ISendFormEmailRequest,
  ISendFormEmailResponse,
} from "~/types/api-types";

import type { SendMailOptions } from "nodemailer";
import { StatusCode } from "status-code-enum";
import { createTransport } from "nodemailer";
import validator from "validator";

export default defineEventHandler(
  async (event): Promise<ISendFormEmailResponse> => {
    try {
      const body = await readBody<ISendFormEmailRequest>(event);

      const transporter = createTransport({
        service: "gmail",
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_PASSWORD,
        },
      });

      await isValid(body)
        .then(async (data) => {
          const mailOptions: SendMailOptions = {
            to: process.env.GMAIL_USER,
            subject: "ЛВВС 4 института",
            html: `SENDER: ${data.name} (${data.email})
                  <br />
                  MESSAGE: ${data.message}`,
          };
          transporter.sendMail(mailOptions);
          return Promise.resolve();
        })
        .catch((error) => Promise.reject(error));

      return { status: StatusCode.SuccessOK, message: "SuccessOK" };
    } catch (error) {
      sendError(
        event,
        createError({
          statusCode: 400,
          statusMessage: "Ошибка при обработке формы",
          data: error,
        })
      );
      return {
        status: StatusCode.ClientErrorBadRequest,
        message: "ClientErrorBadRequest",
      };
    }
  }
);

async function isValid(body: ISendFormEmailRequest) {
  const errors: {
    field: string;
    error: string;
  }[] = [];

  if (validator.isEmpty(body.name)) {
    errors.push({
      field: "name",
      error: "Поле обязательное",
    });
  }

  if (validator.isEmpty(body.email)) {
    errors.push({
      field: "email",
      error: "Поле обязательное",
    });
  }

  if (validator.isEmpty(body.message)) {
    errors.push({
      field: "message",
      error: "Поле обязательное",
    });
  }

  if (!validator.isEmail(body.email)) {
    errors.push({
      field: "email",
      error: "Не является email адресом",
    });
  }

  if (errors.length > 0) {
    return Promise.reject(errors);
  } else {
    return Promise.resolve({
      name: validator.escape(body.name),
      email: validator.normalizeEmail(body.email).toString(),
      message: validator.escape(body.message),
    });
  }
}
