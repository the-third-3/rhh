const SUPABASE_URL = "https://gaqlndqmeduqwohuvnmo.supabase.co";

const SUPABASE_ANON_KEY = "YOUR_ACTUAL_SB_PUBLISHABLE_KEY";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);