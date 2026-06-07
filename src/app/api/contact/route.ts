import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { ContactEmailTemplate } from '@/components/ContactEmailTemplate';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // 1. Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // 2. Check for API Key
    const apiKey = process.env.RESEND_API_KEY;
    console.log('API Key Status:', apiKey ? `Present (Starts with ${apiKey.substring(0, 5)}...)` : 'Missing');

    if (!apiKey || apiKey === 're_your_api_key_here') {
      console.error('ERROR: RESEND_API_KEY is missing or not configured in .env');
      return NextResponse.json(
        { error: 'Server configuration error. Please check the API key.' },
        { status: 500 }
      );
    }

    // 3. Send Email
    console.log('Attempting to send email via Resend...');
    const { data, error } = await resend.emails.send({
      from: 'R&P Agency <onboarding@resend.dev>',
      to: ['yashsolanki0921@gmail.com'], 
      subject: `New Contact Form: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`, // Plain text fallback
      react: ContactEmailTemplate({ name, email, message }) as React.ReactElement,
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log('Email sent successfully:', data);

    return NextResponse.json(
      { message: 'Message received successfully' },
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
