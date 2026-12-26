import { SITE } from '../data/site'
import { EMBED } from './router'

/** The site has no server, so FormSubmit forwards each message to Benjamin's inbox. */
const POST_TO = 'https://formsubmit.co/ajax/ossaiben8@gmail.com'
export interface Message { name: string; email: string; text: string }
export const LIMIT = { name: 80, email: 120, text: 2000 }

/** What is wrong with each field, in words the visitor can act on. */
export function check(m: Message): Partial<Record<keyof Message, string>> {
  const bad: Partial<Record<keyof Message, string>> = {}
  if (m.name.trim().length < 2) bad.name = 'Enter your name.'
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(m.email.trim())) bad.email = 'Enter an email address like name@company.com, so I can reply.'
  if (m.text.trim().length < 10) bad.text = 'Write a message of at least 10 characters.'
  return bad
}

/** Sends the message. Throws if it was not accepted. */
export async function send(m: Message, trap: string) {
  if (EMBED) return new Promise<void>(done => setTimeout(done, 700)) // the private preview sends nothing
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000)
  try {
    const name = m.name.trim().replace(/\s+/g, ' ')
    const r = await fetch(POST_TO, {
      method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email: m.email.trim(), message: m.text.trim(), _subject: `Portfolio message from ${name}`, _cc: SITE.email, _template: 'table', _captcha: 'false', _honey: trap }),
    })
    const answer = await r.json()
    if (!r.ok || String(answer.success) !== 'true') throw new Error(/activat/i.test(String(answer.message)) ? 'unconfirmed' : 'not accepted')
  } finally { clearTimeout(timer) }
}

/** The same message as a normal email, for when sending from the page fails. */
export const asEmail = (m: Message) => `mailto:${SITE.email}?subject=${encodeURIComponent(`Portfolio message from ${m.name.trim()}`)}&body=${encodeURIComponent(m.text.trim())}`
