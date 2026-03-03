import { createClient } from '@supabase/supabase-js';
// Default to empty strings for development/testing
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
// Create a mock client or a real one based on available credentials
let supabase;
// Only show the warning in development
if ((!supabaseUrl || !supabaseAnonKey)) {
    console.warn('Supabase credentials missing. Make sure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set in your environment variables.');
    // Mock Supabase client with empty methods that won't throw errors
    supabase = {
        auth: {
            getSession: () => Promise.resolve({ data: { session: null }, error: null }),
            signInWithPassword: () => Promise.resolve({ data: { user: null }, error: null }),
            signUp: () => Promise.resolve({ data: { user: null }, error: null }),
            signOut: () => Promise.resolve({ error: null }),
            onAuthStateChange: () => ({ subscription: { unsubscribe: () => { } } }),
        },
        from: () => ({
            select: () => ({
                eq: () => ({
                    single: () => Promise.resolve({ data: null, error: null }),
                }),
                insert: () => Promise.resolve({ error: null }),
            }),
        }),
    };
}
else {
    // Create a real Supabase client for interacting with your database
    supabase = createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
            persistSession: true,
        }
    });
}
export { supabase };
