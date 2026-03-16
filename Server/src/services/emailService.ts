import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT ?? 587),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export const emailService = {
  async sendPasswordReset(to: string, token: string) {
    const resetUrl = `${process.env.CLIENT_ORIGIN ?? 'http://localhost:3000'}/reset-password/${token}`
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject: 'Password Reset Request',
      html: `<p>Click <a href="${resetUrl}">here</a> to reset your password. This link expires in 1 hour.</p>`,
    })
  },

  async sendOrderConfirmation(to: string, orderId: string) {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject: `Order Confirmation #${orderId}`,
      html: `<p>Your order <strong>#${orderId}</strong> has been placed successfully.</p>`,
    })
  },
}
