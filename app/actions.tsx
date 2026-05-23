"use server";

import { Resend } from "resend";
import { render } from "@react-email/render";
import { readFile } from "node:fs/promises";
import path from "node:path";
import FlowerEmail from "@/emails/FlowerEmail";

const resend = new Resend(process.env.RESEND_API_KEY);

export type SendState = {
  success?: boolean;
  error?: string;
};

export async function sendFlowers(
  prevState: SendState,
  formData: FormData,
): Promise<SendState> {
  const recipientEmail = formData.get("recipientEmail") as string;
  const subject = formData.get("subject") as string;
  const senderName = formData.get("senderName") as string;
  const message = formData.get("message") as string;
  const flowerPath = formData.get("flowerPath") as string;

  if (!recipientEmail || !subject || !senderName || !message || !flowerPath) {
    return { error: "All fields are required" };
  }

  try {
    const html = await render(
      <FlowerEmail
        senderName={senderName}
        subject={subject}
        message={message}
      />,
    );

    const imageBuffer = await readFile(
      path.join(process.cwd(), "public", flowerPath),
    );

    const { error } = await resend.emails.send({
      from: process.env.FROM_EMAIL!,
      to: recipientEmail,
      subject,
      html,
      attachments: [
        {
          filename: path.basename(flowerPath),
          content: imageBuffer.toString("base64"),
          contentId: "flower-image",
        },
      ],
    });

    if (error) {
      console.error("Resend API error:", error);
      return { error: `Resend: ${error.message}` };
    }

    return { success: true };
  } catch (err) {
    console.error("Failed to send email:", err);
    if (err instanceof Error) {
      return { error: err.message };
    }
    return {
      error: "Something went wrong. Check your Resend API key and try again.",
    };
  }
}
