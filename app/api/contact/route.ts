import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import fs from "fs";
import path from "path";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10).max(15),
  email: z.string().email().optional().or(z.literal("")),
  service: z.string().min(1),
  quantity: z.string().optional(),
  message: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    // Attempt to send email via Resend
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_EMAIL || "rkadvertising1996@gmail.com";
    const fromEmail = process.env.FROM_EMAIL || "onboarding@resend.dev";

    if (resendKey) {
      await sendWithResend({
        apiKey: resendKey,
        from: fromEmail,
        to: toEmail,
        subject: `New Quote Request — ${data.service} — ${data.name}`,
        html: buildEmailHtml(data),
      });
    }

    // Always also save to local JSON as fallback/log
    saveLead(data);

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid form data", details: err.errors },
        { status: 400 }
      );
    }
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

async function sendWithResend(opts: {
  apiKey: string;
  from: string;
  to: string;
  subject: string;
  html: string;
}) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${opts.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: opts.from,
      to: [opts.to],
      subject: opts.subject,
      html: opts.html,
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Resend API error: ${err}`);
  }
}

function buildEmailHtml(data: z.infer<typeof schema>): string {
  return `
  <div style="font-family:sans-serif;max-width:600px;margin:auto;border:1px solid #E2E2DC;border-radius:12px;overflow:hidden">
    <div style="background:#0F1115;padding:24px;text-align:center">
      <h1 style="color:#D4AF37;font-size:22px;margin:0">RK Advertising</h1>
      <p style="color:#ffffff80;font-size:13px;margin:6px 0 0">New Quote Request</p>
    </div>
    <div style="padding:28px;background:#FAFAF7">
      <table style="width:100%;border-collapse:collapse">
        ${row("Name", data.name)}
        ${row("Phone", data.phone)}
        ${row("Email", data.email || "—")}
        ${row("Service", data.service)}
        ${row("Quantity / Size", data.quantity || "—")}
        ${row("Message", data.message || "—")}
      </table>
      <div style="margin-top:24px;text-align:center">
        <a href="tel:${data.phone}" style="background:#D4AF37;color:#0F1115;padding:12px 28px;border-radius:10px;text-decoration:none;font-weight:600;font-size:14px">
          Call Back: ${data.phone}
        </a>
      </div>
    </div>
    <div style="padding:16px;background:#F0F0EB;text-align:center;font-size:11px;color:#9ca3af">
      RK Advertising · D-325, Sector-10, Noida · rkadvertising1996@gmail.com
    </div>
  </div>`;
}

function row(label: string, value: string): string {
  return `
  <tr style="border-bottom:1px solid #E2E2DC">
    <td style="padding:10px 0;font-size:12px;color:#6b7280;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;width:36%">${label}</td>
    <td style="padding:10px 0;font-size:14px;color:#0F1115">${value}</td>
  </tr>`;
}

interface LeadData {
  name: string;
  phone: string;
  email?: string;
  service: string;
  quantity?: string;
  message?: string;
  timestamp: string;
}

function saveLead(data: z.infer<typeof schema>) {
  try {
    const filePath = path.join(process.cwd(), "leads.json");
    let leads: LeadData[] = [];
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf-8");
      leads = JSON.parse(raw) as LeadData[];
    }
    leads.push({ ...data, timestamp: new Date().toISOString() });
    fs.writeFileSync(filePath, JSON.stringify(leads, null, 2));
  } catch (e) {
    // Non-fatal — email already sent
    console.warn("Could not save lead to file:", e);
  }
}
