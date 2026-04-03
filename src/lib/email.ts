import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST,
  port:   Number(process.env.SMTP_PORT ?? 587),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const FROM = `"MCODev" <${process.env.SMTP_FROM ?? process.env.SMTP_USER}>`;
const TO   = process.env.SMTP_FROM ?? process.env.SMTP_USER ?? "";

export interface ContactEmailData {
  name:    string;
  email:   string;
  subject: string;
  message: string;
}

export interface HireEmailData {
  name:        string;
  email:       string;
  company?:    string;
  projectType: string;
  budget:      string;
  timeline:    string;
  description: string;
}

export async function sendContactEmail(data: ContactEmailData): Promise<void> {
  await transporter.sendMail({
    from:    FROM,
    to:      TO,
    replyTo: `"${data.name}" <${data.email}>`,
    subject: `[MCODev Contact] ${data.subject}`,
    text: [
      `From:    ${data.name} <${data.email}>`,
      `Subject: ${data.subject}`,
      ``,
      data.message,
    ].join("\n"),
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0d1117;color:#f0f4ff;border-radius:12px">
        <h2 style="color:#818cf8;margin-top:0">New Contact Message</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px">
          <tr><td style="padding:8px 0;color:#94a3b8;width:90px">From</td><td style="color:#f0f4ff">${data.name} &lt;${data.email}&gt;</td></tr>
          <tr><td style="padding:8px 0;color:#94a3b8">Subject</td><td style="color:#f0f4ff">${data.subject}</td></tr>
        </table>
        <div style="background:#131920;border-radius:8px;padding:16px;color:#94a3b8;white-space:pre-wrap;line-height:1.7">${data.message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
        <p style="color:#64748b;font-size:12px;margin-bottom:0">Reply directly to this email to respond to ${data.name}.</p>
      </div>
    `,
  });
}

export async function sendHireEmail(data: HireEmailData): Promise<void> {
  const lines = [
    `Name:         ${data.name}`,
    `Email:        ${data.email}`,
    data.company ? `Company:      ${data.company}` : null,
    `Project Type: ${data.projectType}`,
    `Budget:       ${data.budget}`,
    `Timeline:     ${data.timeline}`,
    ``,
    `Description:`,
    data.description,
  ].filter((l) => l !== null).join("\n");

  const rows = [
    ["Name",         data.name],
    ["Email",        data.email],
    ...(data.company ? [["Company", data.company] as [string, string]] : []),
    ["Project Type", data.projectType],
    ["Budget",       data.budget],
    ["Timeline",     data.timeline],
  ] as [string, string][];

  await transporter.sendMail({
    from:    FROM,
    to:      TO,
    replyTo: `"${data.name}" <${data.email}>`,
    subject: `[MCODev Hire] ${data.projectType} — ${data.name}`,
    text:    lines,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0d1117;color:#f0f4ff;border-radius:12px">
        <h2 style="color:#818cf8;margin-top:0">New Hire Enquiry</h2>
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px">
          ${rows.map(([label, value]) => `
            <tr>
              <td style="padding:8px 0;color:#94a3b8;width:110px;vertical-align:top">${label}</td>
              <td style="color:#f0f4ff">${String(value).replace(/</g, "&lt;").replace(/>/g, "&gt;")}</td>
            </tr>
          `).join("")}
        </table>
        <p style="color:#94a3b8;margin-bottom:6px;font-size:13px;text-transform:uppercase;letter-spacing:.05em">Description</p>
        <div style="background:#131920;border-radius:8px;padding:16px;color:#94a3b8;white-space:pre-wrap;line-height:1.7">${data.description.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
        <p style="color:#64748b;font-size:12px;margin-bottom:0">Reply directly to this email to respond to ${data.name}.</p>
      </div>
    `,
  });
}
