/* Public Supabase settings for the enquiry form.
   The anon key is MEANT to be public: Row Level Security (supabase/schema.sql) lets visitors insert only.
   Leave both empty and the form falls back to opening the visitor's email app. */
window.MARKETERR_SUPABASE = {
  url: "",      // e.g. "https://abcdxyz.supabase.co"
  anonKey: ""   // the "anon public" key (Project Settings > API). NEVER paste the service_role key here.
};
