import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? "https://bigrrpflrofgjejaxukk.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJpZ3JycGZscm9mZ2plamF4dWtrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4OTk4NTUsImV4cCI6MjA5MDQ3NTg1NX0.FffV-E7IG6avp3YbmIGFhP36h2wG_Vq785jddOJ36i8";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
