const { createClient } = require('@supabase/supabase-js');
const { env, isSupabaseConfigured } = require('./env');

let supabaseAdmin = null;
let supabasePublic = null;

if (isSupabaseConfigured()) {
  supabaseAdmin = createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });

  if (env.supabaseAnonKey && !env.supabaseAnonKey.includes('your-supabase')) {
    supabasePublic = createClient(env.supabaseUrl, env.supabaseAnonKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    });
  }
}

module.exports = {
  supabaseAdmin,
  supabasePublic,
  isSupabaseConfigured
};
