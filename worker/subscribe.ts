import { getSupabaseAdmin } from '@/lib/supabase';
import { sendWelcomeEmail } from '@/lib/email';
import { checkRateLimit, getIp, NEWSLETTER_LIMIT } from '@/lib/ratelimit';

export async function POST(request: Request) {
  // Rate limiting: 3 subscriptions per IP per 10 minutes
  const ip = getIp(request);
  const rateLimitResponse = await checkRateLimit(ip, NEWSLETTER_LIMIT);
  if (rateLimitResponse) return rateLimitResponse;

  try {
    const { email, lang } = await request.json();

    if (!email || !email.includes('@')) {
      return Response.json({ error: 'Email inválido' }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();

    // Insert into subscribers table
    const { data, error } = await supabase
      .from('subscribers')
      .insert([
        { 
          email: email.toLowerCase().trim(), 
          lang: lang || 'es',
          status: 'active' 
        }
      ]);

    if (error) {
      console.error('❌ Supabase Subscription Error:', error);
      // Handle duplicate emails
      if (error.code === '23505') {
        return Response.json({ error: 'Este email ya está suscrito.' }, { status: 400 });
      }
      throw error;
    }


    // Send Welcome Email (Non-blocking for the main response)
    try {
      await sendWelcomeEmail({ email, lang });
    } catch (emailError: any) {
      console.error('❌ Failed to send welcome email:', emailError.message);
      // We don't throw here to avoid failing the whole subscription process
    }

    return Response.json({ success: true });

  } catch (error: any) {
    console.error('Newsletter Subscription Error:', error);
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
