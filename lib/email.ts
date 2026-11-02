import nodemailer from 'nodemailer'

const SMTP_HOST = process.env.SMTP_HOST || process.env.EMAIL_HOST
const SMTP_PORT = parseInt(
  process.env.SMTP_PORT || process.env.EMAIL_PORT || '587',
  10
)
const SMTP_USER = process.env.SMTP_USER || process.env.EMAIL_USER
const SMTP_PASS = process.env.SMTP_PASS || process.env.EMAIL_PASS
// cPanel requires From to match the authenticated mailbox
const SMTP_FROM =
  process.env.EMAIL_FROM ||
  (SMTP_USER ? `"Crowther from TechSilo" <${SMTP_USER}>` : 'TechSilo <hello@techsilo.world>')

function getTransport() {
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error(
      'Email configuration missing. Set EMAIL_HOST, EMAIL_USER, EMAIL_PASS (or SMTP_HOST, SMTP_USER, SMTP_PASS).'
    )
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: true,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  })
}

export async function sendBulkEmail({
  subject,
  html,
  text,
  to,
}: {
  subject: string
  html: string
  text: string
  to: string[]
}) {
  if (!to.length) return

  const transporter = getTransport()

  // cPanel SMTP often rejects BCC bulk; send individually (matches scripts/send-newsletter.mjs)
  for (const recipient of to) {
    await transporter.sendMail({
      from: SMTP_FROM,
      to: recipient,
      subject,
      text,
      html,
    })
  }
}
