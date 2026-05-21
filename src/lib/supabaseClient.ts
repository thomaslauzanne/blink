import { createClient } from '@supabase/supabase-js'

const url: string = import.meta.env.VITE_SUPABASE_URL
const key: string = import.meta.env.VITE_SUPABASE_ANON_KEY
const isConfigured = url?.startsWith('http')

// Falls back to a no-op client when .env.local isn't filled in yet
export const supabase = isConfigured
  ? createClient(url, key)
  : createClient('https://placeholder.supabase.co', 'placeholder-anon-key')
