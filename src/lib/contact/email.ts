
import "server-only";

import { Resend } from "resend";

type ContactNotificationInput = {
  name: string;
  email: string;
  subject?: string;
  message: string;
};

export async function sendContactNotification(
  data: ContactNotificationInput,
) {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_NOTIFICATION_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    throw new Error("Contact email environment variables are missing.");
  }

  const resend = new Resend(apiKey);

  const { data: result, error } = await resend.emails.send({
    from: sender,
    to: [recipient],
    replyTo: data.email,
    subject: `New portfolio enquiry: ${data.subject || "No subject"}`,
    text: [
      "You have received a new message through your portfolio.",
      "",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Subject: ${data.subject || "Not provided"}`,
      "",
      "Message:",
      data.message,
    ].join("\n"),
  });

  if (error) {
    throw new Error(error.message);
  }

  return result;
}
