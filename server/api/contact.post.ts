import type { SendMailOptions } from "nodemailer";
import { createTransport } from "nodemailer";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const transporter = createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASSWORD,
    },
  });

  const mailOptions: SendMailOptions = {
    from: process.env.GMAIL_USER,
    to: process.env.GMAIL_USER,
    subject: "ЛВВС 4 института",
    html: `Сообщение`,
  };

  return transporter.sendMail(mailOptions, (error, info) => {
    if (error) console.log(error);
    console.log(info);
  });
});
