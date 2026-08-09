import { createClient } from "@supabase/supabase-js";

// 👉 Remplacez ces deux valeurs par celles de votre projet Supabase
// (Project Settings → API → Project URL / anon public key)
const supabaseUrl = https://wpvczcpgjpzprpbdfggd.supabase.co/rest/v1/;

const supabaseAnonKey = wpvczcpgjpzprpbdfggd;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
