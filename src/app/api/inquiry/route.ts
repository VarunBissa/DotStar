import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface InquiryPayload {
  name?: string;
  email?: string;
  phone?: string;
  country?: string;
  inquiryType?: string;
  collection?: string;
  colorway?: string;
  fabric?: string;
  yardage?: string;
  notes?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: InquiryPayload;
  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim() || "Not provided";
  const country = (body.country ?? "").trim() || "Not specified";
  const inquiryType = (body.inquiryType ?? "").trim() || "Wholesale Print Catalog";
  const collection = (body.collection ?? "").trim() || "Not specified";
  const colorway = (body.colorway ?? "").trim();
  const fabric = (body.fabric ?? "").trim();
  const yardage = (body.yardage ?? "").trim() || "Not specified";
  const notes = (body.notes ?? "").trim() || "None";

  if (!name || !email || !email.includes("@")) {
    return NextResponse.json(
      { error: "Please provide your name or company and a valid business email." },
      { status: 400 }
    );
  }

  const toEmail = process.env.INQUIRY_TO_EMAIL || process.env.SMTP_USER;
  const fromEmail =
    process.env.INQUIRY_FROM_EMAIL ||
    process.env.SMTP_USER ||
    "DotStar Export Desk <onboarding@resend.dev>";

  const subject = `[DotStar Inquiry] ${inquiryType} — ${name}`;

  const textBody = [
    `New Wholesale / Custom Print Inquiry`,
    `====================================`,
    `Name / Company: ${name}`,
    `Business Email: ${email}`,
    `Contact / WA:   ${phone}`,
    `Destination:    ${country}`,
    `Inquiry Type:   ${inquiryType}`,
    `Collection:     ${collection}`,
    colorway ? `Colorway:       ${colorway}` : null,
    fabric ? `Base Fabric:    ${fabric}` : null,
    `Est. Yardage:   ${yardage}`,
    ``,
    `Notes:`,
    notes,
  ]
    .filter(Boolean)
    .join("\n");

  const htmlBody = `
    <div style="font-family: Georgia, serif; max-width: 600px; color: #2b241d; background: #f5f1e8; padding: 28px; border: 1px solid #d7cfc2;">
      <h2 style="margin: 0 0 8px; font-weight: 400;">DotStar — New Export Desk Inquiry</h2>
      <p style="margin: 0 0 20px; color: #6b6359; font-size: 14px;">${escapeHtml(inquiryType)}</p>
      <table style="width: 100%; border-collapse: collapse; font-family: system-ui, sans-serif; font-size: 14px;">
        <tr><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; color: #6b6359;">Name / Company</td><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; text-align: right;"><strong>${escapeHtml(name)}</strong></td></tr>
        <tr><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; color: #6b6359;">Business Email</td><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; text-align: right;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; color: #6b6359;">Contact / WhatsApp</td><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; text-align: right;">${escapeHtml(phone)}</td></tr>
        <tr><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; color: #6b6359;">Destination</td><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; text-align: right;">${escapeHtml(country)}</td></tr>
        <tr><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; color: #6b6359;">Collection</td><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; text-align: right;">${escapeHtml(collection)}</td></tr>
        ${colorway ? `<tr><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; color: #6b6359;">Colorway</td><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; text-align: right;">${escapeHtml(colorway)}</td></tr>` : ""}
        ${fabric ? `<tr><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; color: #6b6359;">Base Fabric</td><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; text-align: right;">${escapeHtml(fabric)}</td></tr>` : ""}
        <tr><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; color: #6b6359;">Est. Yardage</td><td style="padding: 8px 0; border-top: 1px solid #d7cfc2; text-align: right;">${escapeHtml(yardage)}</td></tr>
      </table>
      <div style="margin-top: 18px; padding-top: 14px; border-top: 1px solid #2b241d; font-family: system-ui, sans-serif; font-size: 14px;">
        <div style="color: #6b6359; margin-bottom: 6px;">Project Notes</div>
        <div style="white-space: pre-wrap;">${escapeHtml(notes)}</div>
      </div>
    </div>
  `;

  // Option 1: SMTP via Nodemailer (Gmail, Zoho, Outlook, SES, etc.)
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpHost && smtpUser && smtpPass && toEmail) {
    try {
      const port = Number(process.env.SMTP_PORT || 587);
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject,
        text: textBody,
        html: htmlBody,
      });

      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("SMTP sendMail failed:", err);
      return NextResponse.json(
        { error: "Unable to send email right now. Please try again shortly." },
        { status: 502 }
      );
    }
  }

  // Option 2: Resend HTTP API
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey && toEmail) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (!res.ok) {
        const detail = await res.text();
        console.error("Resend API error:", detail);
        return NextResponse.json(
          { error: "Email provider rejected the request." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("Resend fetch failed:", err);
      return NextResponse.json(
        { error: "Unable to reach email provider." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      error:
        "Email delivery is not configured yet. Add SMTP_HOST, SMTP_USER, SMTP_PASS, and INQUIRY_TO_EMAIL (or RESEND_API_KEY) to .env.local.",
    },
    { status: 503 }
  );
}
