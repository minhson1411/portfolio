/**
 * Sends the contact form to Supabase through its REST endpoint. The key used
 * here is the publishable one and is safe in the browser: the database rules in
 * supabase/schema.sql let it add a message and nothing else.
 */
export type ContactMessage = { name: string; email: string; message: string }
export type SendResult = 'sent' | 'rate-limited' | 'not-configured' | 'failed'

const url = import.meta.env.VITE_SUPABASE_URL?.replace(/\/+$/, '')
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export async function sendMessage(data: ContactMessage): Promise<SendResult> {
  if (!url || !key) return 'not-configured'

  const abort = new AbortController()
  const timer = window.setTimeout(() => abort.abort(), 12_000)
  try {
    const res = await fetch(`${url}/rest/v1/contact_messages`, {
      method: 'POST',
      headers: {
        apikey: key,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(data),
      signal: abort.signal,
    })
    if (res.ok) return 'sent'
    return res.status === 429 ? 'rate-limited' : 'failed'
  } catch {
    return 'failed'
  } finally {
    window.clearTimeout(timer)
  }
}
