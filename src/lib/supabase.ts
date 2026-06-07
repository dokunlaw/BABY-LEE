import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://tkcxrijrreesdieeoyam.supabase.co/rest/v1/';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRrY3hyaWpycmVlc2RpZWVveWFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2MDU0NTIsImV4cCI6MjA5NjE4MTQ1Mn0.kO_PSQY_X0QS6fb2TNPiTg-77srHcLznBiCQzy08z0M';

// Gracefully clean Supabase URL if it has /rest/v1 appended by mistake (which can lead to malformed fetch requests)
const getCleanUrl = (url: string) => {
  if (!url) return '';
  let clean = url.trim();
  if (clean.endsWith('/rest/v1/')) {
    clean = clean.slice(0, -9);
  } else if (clean.endsWith('/rest/v1')) {
    clean = clean.slice(0, -8);
  }
  return clean;
};

const cleanUrl = getCleanUrl(supabaseUrl);

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase configuration is missing. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your Secrets panel inside Google AI Studio.'
  );
}

// Initialize Supabase Client with graceful fallback URL/Key so that the application doesn't crash if configuration isn't completed yet
export const supabase = createClient(
  cleanUrl || 'https://placeholder-url-waiting-for-setup.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key-waiting-for-setup'
);

/**
 * Checks if the user has successfully configured Supabase credentials in the environment or fallback code.
 */
export const isSupabaseConfigured = (): boolean => {
  const finalUrl = cleanUrl || import.meta.env.VITE_SUPABASE_URL || '';
  const finalKey = supabaseAnonKey || import.meta.env.VITE_SUPABASE_ANON_KEY || '';
  return (
    typeof finalUrl === 'string' &&
    finalUrl.trim() !== '' &&
    !finalUrl.includes('placeholder-url-waiting-for-setup') &&
    typeof finalKey === 'string' &&
    finalKey.trim() !== '' &&
    !finalKey.includes('placeholder-anon-key-waiting-for-setup')
  );
};

/**
 * Validates connection with Supabase by doing a lightweight query.
 * Returns true if successful, false if credentials are blank or invalid.
 */
export const testSupabaseConnection = async (): Promise<{ success: boolean; message: string }> => {
  if (!isSupabaseConfigured()) {
    return {
      success: false,
      message: 'Supabase URL or Anon Key is missing. Click the Settings gear icon in the top right to set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.'
    };
  }

  try {
    // Attempt a simple metadata query (like checking categories table or a generic query)
    const { data, error } = await supabase.from('categories').select('id').limit(1);
    
    if (error) {
      // If error is related to API key or domain resolution
      if (error.message && error.message.includes('FetchError')) {
        return {
          success: false,
          message: `Network Error: Could not resolve Supabase URL address. Please verify your VITE_SUPABASE_URL configuration.`
        };
      }
      return {
        success: false,
        message: `Connected to API endpoint, but table query failed: "${error.message}". Ensure you have run the SUPABASE_SETUP.sql script in your Supabase SQL editor.`
      };
    }
    
    return {
      success: true,
      message: 'Successfully connected to your Supabase Database! Category sync is fully operational.'
    };
  } catch (err: any) {
    return {
      success: false,
      message: `Connection test error: ${err.message || err}`
    };
  }
};

/**
 * Access configured credentials gracefully
 */
export const getSupabaseConfigDetails = () => {
  return {
    url: cleanUrl || 'https://tkcxrijrreesdieeoyam.supabase.co',
    anonKey: supabaseAnonKey || ''
  };
};
