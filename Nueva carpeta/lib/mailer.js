
import sgMail from '@sendgrid/mail';
sgMail.setApiKey(process.env.SENDGRID_API_KEY || '');

export async function sendAdminNotification(subject, text) {
  if (!process.env.SENDGRID_API_KEY) {
    console.log('[mailer] SENDGRID_API_KEY not set — notification skipped. Subject:', subject);
    return;
  }
  const msg = {
    to: process.env.ADMIN_NOTIFICATION_EMAILS.split(','),
    from: process.env.SENDGRID_FROM || 'no-reply@example.com',
    subject,
    text,
  };
  try {
    await sgMail.send(msg);
  } catch (e) {
    console.error('[mailer] error', e);
  }
}
