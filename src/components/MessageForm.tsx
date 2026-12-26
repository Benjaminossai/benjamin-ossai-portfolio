import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { Check, Send } from 'lucide-react'
import { LIMIT, asEmail, check, send, type Message } from '../lib/message'
import { EMBED } from '../lib/router'
import { btn } from './ui'

const EMPTY: Message = { name: '', email: '', text: '' }
const box = 'mt-1.5 block w-full rounded-xl border bg-bg px-4 py-3 text-[1.05rem] outline-none transition-[border-color,box-shadow] focus:border-data focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--data)_28%,transparent)]'

type Field = { id: keyof Message; label: string; error?: string } & (InputHTMLAttributes<HTMLInputElement> & TextareaHTMLAttributes<HTMLTextAreaElement>)
function Row({ id, label, error, ...rest }: Field) {
  const Tag = id === 'text' ? 'textarea' : 'input'
  return (
    <div>
      <label htmlFor={`msg-${id}`} className="font-medium">{label}</label>
      <Tag id={`msg-${id}`} name={id} required aria-invalid={!!error} aria-describedby={error ? `msg-${id}-error` : undefined} maxLength={LIMIT[id]} {...rest}
        className={`${box} ${id === 'text' ? 'min-h-36 resize-y' : ''} ${error ? 'border-alert' : 'border-[color-mix(in_srgb,var(--ink)_48%,var(--raise))]'}`} />
      {error && <p id={`msg-${id}-error`} className="mt-1.5 text-[.95rem] font-medium text-[color-mix(in_srgb,var(--alert)_78%,var(--ink))]">{error}</p>}
    </div>
  )
}

/** Contact form on a card that turns over once the message has been sent. */
export default function MessageForm() {
  const [m, set] = useState(EMPTY), [bad, setBad] = useState<ReturnType<typeof check>>({})
  const [state, setState] = useState<'write' | 'sending' | 'sent' | 'failed' | 'unconfirmed'>('write')
  const form = useRef<HTMLFormElement>(null), done = useRef<HTMLHeadingElement>(null), trap = useRef<HTMLInputElement>(null), touched = useRef(false)
  const sent = state === 'sent'
  // Focus follows the card once its other side is showing.
  useEffect(() => {
    if (!touched.current || (state !== 'sent' && state !== 'write')) return
    const t = setTimeout(() => (sent ? done.current : form.current?.querySelector('input'))?.focus({ preventScroll: true }), 560)
    return () => clearTimeout(t)
  }, [sent, state])
  const field = (id: keyof Message) => ({ id, value: m[id], error: bad[id], onChange: (e: { target: { value: string } }) => { set({ ...m, [id]: e.target.value }); if (bad[id]) setBad({ ...bad, [id]: undefined }) } })

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (state === 'sending') return
    const wrong = check(m)
    setBad(wrong)
    const first = (['name', 'email', 'text'] as const).find(k => wrong[k])
    if (first) return document.getElementById(`msg-${first}`)?.focus()
    setState('sending')
    try { await send(m, trap.current?.value ?? ''); touched.current = true; setState('sent') } catch (err) { setState((err as Error).message === 'unconfirmed' ? 'unconfirmed' : 'failed') }
  }

  return (
    <div className="flip text-ink" data-turned={sent}>
      <form ref={form} noValidate onSubmit={submit} inert={sent} className="face space-y-5 rounded-[26px] bg-raise p-6 shadow-[0_50px_90px_-40px_rgb(4_8_40/.75)] sm:p-9">
        <h3 className="text-[1.6rem]">Send me a message</h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <Row label="Your name" autoComplete="name" {...field('name')} />
          <Row label="Your email" type="email" inputMode="email" autoComplete="email" {...field('email')} />
        </div>
        <Row label="Message" rows={5} {...field('text')} />
        <input ref={trap} name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <button type="submit" aria-disabled={state === 'sending'} className={`${btn.solid} group`}>{state === 'sending' ? 'Sending' : 'Send message'}<Send size={18} aria-hidden className={`transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 ${state === 'sending' ? 'animate-pulse' : ''}`} /></button>
          <p className="text-[.92rem] text-soft">{m.text.length > LIMIT.text - 300 ? `${LIMIT.text - m.text.length} characters left` : 'I’ll reply by email.'}</p>
        </div>
        <div role="alert">{(state === 'failed' || state === 'unconfirmed') && <p className="rounded-xl bg-panel px-4 py-3 text-[1rem]">{state === 'unconfirmed' ? 'This form is still waiting for me to confirm my inbox, so your message was not delivered. Please ' : 'Your message was not sent, but it is still here. Try again, or '}<a href={asEmail(m)} className="textlink font-semibold">send it from your email app</a>.</p>}</div>
        <p className="border-t border-line pt-4 text-[.92rem] text-soft">Your name, email and message go to my inbox through FormSubmit, a form delivery service.</p>
      </form>
      <div inert={!sent} className="face back flex flex-col items-start justify-center rounded-[26px] bg-raise p-8 shadow-[0_50px_90px_-40px_rgb(4_8_40/.75)] sm:p-12">
        <span aria-hidden className="grid size-16 place-items-center rounded-full bg-data text-bg"><Check size={30} /></span>
        <h3 ref={done} tabIndex={-1} className="mt-7 text-[2.2rem] outline-none">Message sent</h3>
        <p className="mt-3 max-w-[34ch] text-[1.12rem] text-soft">{EMBED ? 'This is the private preview, so nothing was really sent. On the live site it goes to your inbox.' : 'Thank you. I’ll reply to the email address you gave.'}</p>
        <button type="button" onClick={() => { set(EMPTY); setState('write') }} className={`${btn.line} mt-8`}>Write another</button>
      </div>
    </div>
  )
}
