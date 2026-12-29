export async function sendEmail({ to, subject, text, html }) {
  // Replace with SMTP / Resend / SendGrid transport in production
  console.log(`[EmailService] To: ${to} | Subject: ${subject}`);
  return { queued: true, to, subject, preview: text || html };
}

export async function sendEnquiryConfirmationEmail({ to, patientName, department }) {
  return sendEmail({
    to,
    subject: 'Kayo Care — Medical Enquiry Received',
    text: `Hello ${patientName}, we have received your enquiry for ${department}. Your assigned coordinator will review your consent and requirements shortly.`,
  });
}
