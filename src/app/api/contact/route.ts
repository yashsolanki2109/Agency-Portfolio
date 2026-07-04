import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { ContactEmailTemplate } from '@/components/ContactEmailTemplate';
import { prisma } from '@/lib/db';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, whatsapp, message } = body;

    // 1. Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    // 2. Save to Database
    let dbRecord;
    try {
      dbRecord = await prisma.contactSubmission.create({
        data: {
          name,
          email,
          whatsapp: whatsapp || '',
          message,
        },
      });
      console.log('Saved contact submission to database:', dbRecord.id);
    } catch (dbError) {
      console.error('Database Error saving contact:', dbError);
      return NextResponse.json(
        { error: 'Failed to save submission to the database.' },
        { status: 500 }
      );
    }

    // 3. Check for API Key
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey || apiKey === 're_your_api_key_here') {
      console.warn('WARNING: RESEND_API_KEY is missing or placeholder. Email notification skipped.');
      return NextResponse.json(
        { message: 'Message saved successfully (email notification bypassed)' },
        { status: 200 }
      );
    }

    // 4. Send Email (Secondary action)
    try {
      console.log('Attempting to send email via Resend...');
      const { data, error } = await resend.emails.send({
        from: 'R&P Agency <onboarding@resend.dev>',
        to: ['yashsolanki0921@gmail.com'], 
        subject: `New Contact Form: ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nWhatsApp: ${whatsapp || 'N/A'}\nMessage: ${message}`,
        react: ContactEmailTemplate({ name, email, whatsapp, message }) as React.ReactElement,
      });

      if (error) {
        console.error('Resend Error:', error);
        return NextResponse.json({ 
          message: 'Message saved successfully, but notification email failed to send.',
          warning: error.message 
        }, { status: 200 });
      }

      console.log('Email sent successfully:', data);
    } catch (emailErr) {
      console.error('Failed sending Resend email:', emailErr);
    }

    return NextResponse.json(
      { message: 'Message received and saved successfully' },
      { status: 200 }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to process request';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
