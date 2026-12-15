import { createClient, type SupabaseClient } from '@supabase/supabase-js'

export interface Enquiry {
  name: string
  email: string
  phone: string
  message: string
}

export class EnquiryConfigurationError extends Error {
  constructor() {
    super(
      'The enquiry form is not connected yet. Configure the Supabase environment variables and restart the app.'
    )
    this.name = 'EnquiryConfigurationError'
  }
}

let cachedClient: SupabaseClient | null = null

function getSupabaseClient(): SupabaseClient {
  if (cachedClient) return cachedClient

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new EnquiryConfigurationError()
  }

  cachedClient = createClient(supabaseUrl, supabaseAnonKey)
  return cachedClient
}

export async function submitEnquiry(enquiry: Enquiry): Promise<void> {
  const supabase = getSupabaseClient()
  const { error } = await supabase.from('enquiries').insert({
    name: enquiry.name.trim(),
    email: enquiry.email.trim(),
    phone: enquiry.phone.trim() || null,
    message: enquiry.message.trim(),
  })

  if (error) {
    throw new Error('We could not send your enquiry. Please try again.')
  }
}
