import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { appendLead } from "@/lib/leads";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendNotificationEmail(params: {
  name: string;
  email: string;
  phone: string;
  zip: string;
  message: string;
  leadsFile: Buffer;
}) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_RECEIVER } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !SMTP_RECEIVER) {
    throw new Error("SMTP environment variables are not fully configured.");
  }

  const port = Number(SMTP_PORT);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const { name, email, phone, zip, message, leadsFile } = params;

  await transporter.sendMail({
    from: `"RM Income Solution Website" <${SMTP_USER}>`,
    to: SMTP_RECEIVER,
    replyTo: email,
    subject: `New Contact Form Submission from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Zip Code: ${zip}`,
      "Contact consent: given",
      "",
      "Message:",
      message,
    ].join("\n"),
    html: `
      <table style="font-family: sans-serif; font-size: 14px;">
        <tr><td><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${escapeHtml(phone)}</td></tr>
        <tr><td><strong>Zip Code</strong></td><td>${escapeHtml(zip)}</td></tr>
        <tr><td><strong>Contact consent</strong></td><td>Given</td></tr>
      </table>
      <p><strong>Message</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
    `,
    attachments: [
      {
        filename: "leads.xlsx",
        content: leadsFile,
        contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
    ],
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.phone !== "string" ||
    typeof body.zip !== "string" ||
    typeof body.message !== "string" ||
    !body.name.trim() ||
    !body.email.trim() ||
    !body.zip.trim() ||
    !body.message.trim() ||
    body.consent !== "on"
  ) {
    return NextResponse.json({ ok: false, error: "Missing required fields." }, { status: 400 });
  }

  const { name, email, phone, zip, message } = body as {
    name: string;
    email: string;
    phone: string;
    zip: string;
    message: string;
  };

  let leadsFile: Buffer;
  try {
    leadsFile = await appendLead({ name, email, phone, zip, message });
  } catch (error) {
    console.error("Contact form: failed to save lead to leads.xlsx.", error);
    return NextResponse.json({ ok: false, error: "Failed to save your submission." }, { status: 500 });
  }

  try {
    await sendNotificationEmail({ name, email, phone, zip, message, leadsFile });
  } catch (error) {
    console.error("Contact form: failed to send notification email.", error);
  }

  return NextResponse.json({ ok: true });
}
