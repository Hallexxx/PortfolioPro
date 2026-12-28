// Le formulaire public n'envoie qu'à l'URL configurée au build. Aucun secret côté navigateur.
export const CONTACT_SUBJECTS = ['project', 'recruitment', 'application', 'other'] as const
export type ContactSubject = (typeof CONTACT_SUBJECTS)[number]
export type ContactMessage = { name: string; email: string; subject: ContactSubject; message: string; website: string }

export function contactEndpoint(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim()) return null
  try {
    const url = new URL(value.trim())
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) return null
    return url.href
  } catch {
    return null
  }
}

export function validContact(fields: ContactMessage): boolean {
  const name = fields.name.trim(), email = fields.email.trim(), message = fields.message.trim()
  return !!name && name.length <= 120 && !/[\r\n]/.test(name)
    && email.length <= 254 && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)
    && CONTACT_SUBJECTS.includes(fields.subject)
    && message.length >= 10 && message.length <= 6000 && fields.website.length <= 200
}

/** Un 2xx seul ne confirme pas l'envoi : l'API doit répondre explicitement sent:true. */
export async function sendPortfolioMessage(endpoint: string, fields: ContactMessage, request: typeof fetch = fetch): Promise<boolean> {
  if (!contactEndpoint(endpoint) || !validContact(fields)) return false
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const response = await request(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fields, name: fields.name.trim(), email: fields.email.trim(), message: fields.message.trim() }),
      signal: controller.signal,
    })
    if (!response.ok) return false
    const result = await response.json() as { sent?: unknown }
    return result?.sent === true
  } catch {
    return false
  } finally {
    clearTimeout(timer)
  }
}
