import { createClient } from '@supabase/supabase-js';

// Las variables se leen al usarlas: así vale para el build, los scripts y el Worker.
const url = () => process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';

/**
 * Cliente de servidor. Con SUPABASE_SERVICE_ROLE_KEY puede escribir;
 * sin ella (build de la web) solo lee lo que permita la clave pública.
 */
export const getSupabaseAdmin = () =>
  createClient(
    url(),
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder',
    { auth: { persistSession: false } },
  );
