import { getEmailTransporter } from "@/config/email";
import { env } from "@/config/env";
import { logger } from "@/logger";

export class EmailService {
  async sendEmail(to: string, subject: string, html: string, text?: string): Promise<void> {
    try {
      const t = getEmailTransporter();
      await t.sendMail({
        from: `"${env.EMAIL_FROM_NAME}" <${env.EMAIL_FROM}>`,
        to, subject, html, text,
      });
      logger.info(`Email sent to ${to}`);
    } catch (err) {
      logger.error("Email send failed", err);
    }
  }

  async sendEnquiryNotification(enquiry: any, adminEmail?: string): Promise<void> {
    const to = adminEmail || env.ADMIN_ENQUIRY_EMAIL;
    const subject = `New Enquiry from ${enquiry.firstName} ${enquiry.lastName}`;
    const html = `
      <h2>New Enquiry Received</h2>
      <p><strong>Name:</strong> ${enquiry.firstName} ${enquiry.lastName}</p>
      <p><strong>Email:</strong> ${enquiry.email}</p>
      <p><strong>Phone:</strong> ${enquiry.phone}</p>
      ${enquiry.address ? `<p><strong>Address:</strong> ${enquiry.address}</p>` : ""}
      ${enquiry.productTitle ? `<p><strong>Product:</strong> ${enquiry.productTitle}</p>` : ""}
      <p><strong>Message:</strong></p>
      <p>${enquiry.message}</p>
      <hr><p><small>Enquiry ID: ${enquiry._id}</small></p>
    `;
    await this.sendEmail(to, subject, html);
  }

  async sendEnquiryConfirmation(enquiry: any): Promise<void> {
    const subject = `Thank you for your enquiry`;
    const html = `
      <h2>Thank you, ${enquiry.firstName}</h2>
      <p>We have received your enquiry and will respond shortly.</p>
      <p>Your message:</p>
      <blockquote>${enquiry.message}</blockquote>
    `;
    await this.sendEmail(enquiry.email, subject, html);
  }
}

export const emailService = new EmailService();
