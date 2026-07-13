import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

// ── Rate limiting (in-memory, per IP) ──
// 3 kiriman per 10 menit per IP, plus jeda minimal 30 detik antar kiriman.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 3
const MIN_GAP_MS = 30 * 1000
const ipLog = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = (ipLog.get(ip) ?? []).filter(t => now - t < WINDOW_MS)
  if (timestamps.length >= MAX_PER_WINDOW) return true
  const last = timestamps[timestamps.length - 1]
  if (last !== undefined && now - last < MIN_GAP_MS) return true
  timestamps.push(now)
  ipLog.set(ip, timestamps)
  // Cegah Map membengkak tanpa batas
  if (ipLog.size > 5000) {
    for (const [key, ts] of ipLog) {
      if (ts.every(t => now - t >= WINDOW_MS)) ipLog.delete(key)
    }
  }
  return false
}

// ── Sanitasi ──
function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const clip = (v: unknown, max: number) => String(v ?? "").slice(0, max).trim()

export async function POST(req: NextRequest) {
  try {
    const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim()
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 })
    }

    const body = await req.json()

    // Honeypot: field tersembunyi yang manusia tidak pernah isi.
    // Bot mengisinya → balas sukses palsu tanpa mengirim email.
    if (body.website) {
      return NextResponse.json({ success: true })
    }

    const name = clip(body.name, 100)
    const email = clip(body.email, 200)
    const brand = clip(body.brand, 150)
    const budget = clip(body.budget, 50)
    const timeline = clip(body.timeline, 50)
    const category = clip(body.category, 100)
    const services = clip(body.services, 500)
    const notes = clip(body.notes, 2000)
    const lang = body.lang === "en" ? "en" : "id"

    if (!name || !email || !category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    // Versi aman untuk disisipkan ke HTML email
    const safe = {
      name: escapeHtml(name),
      email: escapeHtml(email),
      brand: escapeHtml(brand),
      budget: escapeHtml(budget),
      timeline: escapeHtml(timeline),
      category: escapeHtml(category),
      services: escapeHtml(services),
      notes: escapeHtml(notes),
    }
    const cleanName = name.replace(/\s+/g, " ")

    const subject =
      lang === "id"
        ? `Konsultasi Project - ${cleanName}`
        : `Project Consultation - ${cleanName}`

    const htmlBody = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f5f5f7;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;padding:40px 16px;">
  <tr><td align="center">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:24px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.07);">

      <!-- Header / Logo -->
      <tr>
        <td style="padding:36px 40px 28px;text-align:center;border-bottom:1px solid #f0f0f0;">
          <div style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:22px;font-weight:800;letter-spacing:-0.03em;color:#0a0a0a;">Vlass Studio</div>
          <div style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:10px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#a3a3a3;margin-top:4px;">Creative Digital Studio</div>
        </td>
      </tr>

      <!-- Hero title -->
      <tr>
        <td style="padding:36px 40px 0;text-align:center;">
          <div style="display:inline-block;padding:5px 14px;background:#eff6ff;border-radius:100px;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:11px;font-weight:700;color:#2563eb;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:16px;">
            ${lang === "id" ? "Permintaan Baru" : "New Request"}
          </div>
          <h1 style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:26px;font-weight:700;color:#0a0a0a;margin:0 0 10px;letter-spacing:-0.02em;">
            ${lang === "id" ? "Permintaan Konsultasi Baru" : "New Consultation Request"}
          </h1>
          <p style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:14px;color:#737373;margin:0 0 32px;line-height:1.5;">
            ${lang === "id" ? "Seseorang menghubungi Vlass Studio melalui website." : "Someone reached out via the Vlass Studio website."}
          </p>
        </td>
      </tr>

      <!-- Cards -->
      <tr>
        <td style="padding:0 32px 24px;">

          <!-- Sender card -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;border-radius:16px;overflow:hidden;margin-bottom:12px;">
            <tr>
              <td style="padding:12px 20px;border-bottom:1px solid #efefef;">
                <span style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:10px;font-weight:700;color:#a3a3a3;text-transform:uppercase;letter-spacing:0.12em;">
                  ${lang === "id" ? "Data Pengirim" : "Sender Info"}
                </span>
              </td>
            </tr>
            <tr>
              <td style="padding:20px;">
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:13px;color:#a3a3a3;padding:5px 0;width:72px;">${lang === "id" ? "Nama" : "Name"}</td>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:14px;font-weight:600;color:#0a0a0a;padding:5px 0;">${safe.name}</td>
                  </tr>
                  <tr>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:13px;color:#a3a3a3;padding:5px 0;">Email</td>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:14px;font-weight:600;padding:5px 0;">
                      <a href="mailto:${safe.email}" style="color:#2563eb;text-decoration:none;">${safe.email}</a>
                    </td>
                  </tr>
                  ${brand ? `
                  <tr>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:13px;color:#a3a3a3;padding:5px 0;">Brand</td>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:14px;font-weight:600;color:#0a0a0a;padding:5px 0;">${safe.brand}</td>
                  </tr>
                  ` : ""}
                </table>
              </td>
            </tr>
          </table>

          <!-- Project details card -->
          ${(budget || timeline) ? `
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fdf4;border-radius:16px;overflow:hidden;margin-bottom:12px;">
            <tr>
              <td style="padding:12px 20px;border-bottom:1px solid #bbf7d0;">
                <span style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:10px;font-weight:700;color:#16a34a;text-transform:uppercase;letter-spacing:0.12em;">
                  ${lang === "id" ? "Detail Project" : "Project Details"}
                </span>
              </td>
            </tr>
            <tr>
              <td style="padding:20px;">
                <table width="100%" cellpadding="0" cellspacing="0">
                  ${budget ? `
                  <tr>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:13px;color:#4ade80;padding:5px 0;width:80px;">${lang === "id" ? "Budget" : "Budget"}</td>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:14px;font-weight:600;color:#0a0a0a;padding:5px 0;">${safe.budget}</td>
                  </tr>
                  ` : ""}
                  ${timeline ? `
                  <tr>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:13px;color:#4ade80;padding:5px 0;">Timeline</td>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:14px;font-weight:600;color:#0a0a0a;padding:5px 0;">${safe.timeline}</td>
                  </tr>
                  ` : ""}
                </table>
              </td>
            </tr>
          </table>
          ` : ""}

          <!-- Services card -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#eff6ff;border-radius:16px;overflow:hidden;margin-bottom:12px;">
            <tr>
              <td style="padding:12px 20px;border-bottom:1px solid #dbeafe;">
                <span style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:10px;font-weight:700;color:#2563eb;text-transform:uppercase;letter-spacing:0.12em;">
                  ${lang === "id" ? "Layanan Dipilih" : "Selected Services"}
                </span>
              </td>
            </tr>
            <tr>
              <td style="padding:20px;">
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:13px;color:#60a5fa;padding:5px 0;width:72px;">${lang === "id" ? "Kategori" : "Category"}</td>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:14px;font-weight:600;color:#0a0a0a;padding:5px 0;">${safe.category}</td>
                  </tr>
                  <tr>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:13px;color:#60a5fa;padding:5px 0;">${lang === "id" ? "Layanan" : "Services"}</td>
                    <td style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:14px;font-weight:600;color:#0a0a0a;padding:5px 0;">${safe.services || "—"}</td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          ${notes ? `
          <!-- Notes card -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9f9f9;border-radius:16px;overflow:hidden;margin-bottom:12px;">
            <tr>
              <td style="padding:12px 20px;border-bottom:1px solid #efefef;">
                <span style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:10px;font-weight:700;color:#a3a3a3;text-transform:uppercase;letter-spacing:0.12em;">
                  ${lang === "id" ? "Catatan" : "Notes"}
                </span>
              </td>
            </tr>
            <tr>
              <td style="padding:20px;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:14px;color:#404040;line-height:1.7;white-space:pre-wrap;">${safe.notes}</td>
            </tr>
          </table>
          ` : ""}

        </td>
      </tr>

      <!-- CTA Button -->
      <tr>
        <td style="padding:8px 32px 40px;text-align:center;">
          <a href="mailto:${safe.email}" style="display:inline-block;padding:14px 32px;background:#0a0a0a;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:15px;font-weight:600;text-decoration:none;border-radius:100px;letter-spacing:-0.01em;">
            ${lang === "id" ? `Balas ke ${safe.name} →` : `Reply to ${safe.name} →`}
          </a>
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td style="padding:20px 40px 32px;text-align:center;border-top:1px solid #f0f0f0;">
          <p style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:12px;font-weight:700;color:#737373;margin:0 0 4px;letter-spacing:-0.01em;">Vlass Studio</p>
          <p style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:11px;color:#c4c4c4;margin:0 0 6px;">Creative Digital Studio · Indonesia</p>
          <p style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:11px;color:#c4c4c4;margin:0;">
            Email dikirim otomatis dari website
            <a href="https://vlassstudio.com" style="color:#2563eb;text-decoration:none;">vlassstudio.com</a>
          </p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body>
</html>`

    await transporter.sendMail({
      from: `"Vlass Studio Website" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject,
      html: htmlBody,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Send email error:", error)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}
