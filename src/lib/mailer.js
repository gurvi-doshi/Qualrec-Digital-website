// Sends form submissions to your inbox using SMTP (settings come from .env.local).
import nodemailer from "nodemailer";

let transporter;

function getTransporter() {
  if (transporter) return transporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP settings are missing. Copy .env.example to .env.local and fill it in.");
  }

  const port = Number(SMTP_PORT || 465);
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

const escapeHtml = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );

const oneLine = (value) => String(value ?? "").replace(/[\r\n]+/g, " ").trim();

function renderEmail(title, rows) {
  const tableRows = rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #E3E8F0;font-weight:600;color:#142B4A;width:200px;vertical-align:top">${escapeHtml(label)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #E3E8F0;color:#222B36;white-space:pre-wrap">${escapeHtml(value)}</td>
      </tr>`
    )
    .join("");

  return `
  <div style="font-family:Arial,sans-serif;background:#F3F6FA;padding:24px">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden">
      <div style="background:#142B4A;color:#ffffff;padding:18px 24px;font-size:18px;font-weight:bold">${escapeHtml(title)}</div>
      <table style="width:100%;border-collapse:collapse;font-size:14px">${tableRows}</table>
      <p style="padding:16px 24px;margin:0;color:#8A94A6;font-size:12px">Sent from the website form at ${new Date().toUTCString()}</p>
    </div>
  </div>`;
}

export async function sendFormEmails({ formName, schema, data }) {
  const to = process.env.MAIL_TO;
  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  if (!to) throw new Error("MAIL_TO is missing in .env.local.");

  const rows = Object.entries(schema)
    .filter(([, rule]) => rule.type !== "checkbox")
    .map(([key, rule]) => [rule.label, data[key] || "—"]);

  const title = `New ${formName} from ${oneLine(data.name)}`;
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");

  const mail = getTransporter();

  // 1) Notification to you
  await mail.sendMail({
    from,
    to,
    replyTo: data.email,
    subject: title,
    text,
    html: renderEmail(title, rows),
  });

  // 2) Optional thank-you email to the visitor (a failure here should not fail the form)
  if (process.env.SEND_AUTOREPLY === "true") {
    try {
      const firstName = oneLine(data.name).split(" ")[0];
      await mail.sendMail({
        from,
        to: data.email,
        subject: "Thanks for contacting Qualrec Digital",
        text: `Hi ${firstName},\n\nThank you for getting in touch. We have received your ${formName.toLowerCase()} and will reply within one working day.\n\nQualrec Digital\nYour global partner for digital growth.`,
        html: `<div style="font-family:Arial,sans-serif;color:#222B36;font-size:15px;line-height:1.6">
          <p>Hi ${escapeHtml(firstName)},</p>
          <p>Thank you for getting in touch. We have received your ${escapeHtml(formName.toLowerCase())} and will reply within one working day.</p>
          <p style="margin-top:24px"><strong style="color:#142B4A">Qualrec Digital</strong><br/><span style="color:#1F66DB">Your global partner for digital growth.</span></p>
        </div>`,
      });
    } catch (err) {
      console.error("Auto-reply failed:", err.message);
    }
  }
}
