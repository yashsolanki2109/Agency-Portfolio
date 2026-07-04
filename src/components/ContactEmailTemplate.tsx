import * as React from 'react';

interface ContactEmailTemplateProps {
  name: string;
  email: string;
  whatsapp?: string;
  message: string;
}

export const ContactEmailTemplate: React.FC<Readonly<ContactEmailTemplateProps>> = ({
  name,
  email,
  whatsapp,
  message,
}) => (
  <div style={{ fontFamily: 'sans-serif', padding: '20px', color: '#333' }}>
    <h1 style={{ color: '#3b82f6' }}>New Contact Form Submission</h1>
    <p>You have received a new message from your website contact form.</p>
    <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '20px 0' }} />
    <p><strong>Name:</strong> {name}</p>
    <p><strong>Email:</strong> {email}</p>
    {whatsapp && <p><strong>WhatsApp:</strong> {whatsapp}</p>}
    <div style={{ marginTop: '20px', padding: '15px', background: '#f9f9f9', borderRadius: '8px' }}>
      <p><strong>Message:</strong></p>
      <p style={{ whiteSpace: 'pre-wrap' }}>{message}</p>
    </div>
    <footer style={{ marginTop: '30px', fontSize: '12px', color: '#999' }}>
      This email was sent from the R&P Agency contact form.
    </footer>
  </div>
);
