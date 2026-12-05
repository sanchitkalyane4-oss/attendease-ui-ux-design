import { NextRequest, NextResponse } from 'next/server';
import { PROFILE } from '@/data/profile';
import { buildMailtoHref, validateContactInput } from '@/lib/portfolio-logic';

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const input =
    body && typeof body === 'object' ? (body as Record<string, unknown>) : {};

  const validation = validateContactInput({
    name: typeof input.name === 'string' ? input.name : '',
    email: typeof input.email === 'string' ? input.email : '',
    subject: typeof input.subject === 'string' ? input.subject : '',
    message: typeof input.message === 'string' ? input.message : '',
  });

  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Please correct the highlighted fields.',
        errors: validation.errors,
      },
      { status: 422 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipientEmail = process.env.CONTACT_TO_EMAIL?.trim() || PROFILE.email;

  if (!resendApiKey) {
    return NextResponse.json({
      ok: true,
      mode: 'unconfigured',
      message:
        'Your message passed validation, but no email delivery service (RESEND_API_KEY) is configured on the server yet. Use the button below to send directly via your email client.',
      mailtoHref: buildMailtoHref(recipientEmail, validation.sanitized),
    });
  }

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [recipientEmail],
        reply_to: validation.sanitized.email,
        subject: `[Portfolio] ${validation.sanitized.subject}`,
        text: `Name: ${validation.sanitized.name}\nEmail: ${validation.sanitized.email}\n\n${validation.sanitized.message}`,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            'The email service could not deliver your message right now. Please email sanchitkalyane4@gmail.com directly.',
          mailtoHref: buildMailtoHref(recipientEmail, validation.sanitized),
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: 'delivered',
      message: 'Thank you! Your message has been delivered to Sanchit Kalyane.',
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          'Network error while contacting the email service. Please use your email client below.',
        mailtoHref: buildMailtoHref(recipientEmail, validation.sanitized),
      },
      { status: 502 }
    );
  }
}
