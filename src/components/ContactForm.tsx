import { useEffect, useRef, useState, type FormEvent } from 'react'
import { sendMessage, type ContactMessage, type SendResult } from '../lib/contact'
import { onEnquiry } from '../lib/enquiry'
import styles from './ContactForm.module.css'

type Field = keyof ContactMessage
type Status = 'idle' | 'sending' | SendResult

// Limits match the checks in supabase/schema.sql.
const LIMITS: Record<Field, number> = { name: 100, email: 254, message: 5000 }
const FIELDS: Field[] = ['name', 'email', 'message']

function check(field: Field, value: string): string | undefined {
  const v = value.trim()
  if (field === 'name' && !v) return 'Enter your name.'
  if (field === 'email') {
    if (!v) return 'Enter your email address.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return 'Enter a full email address, like name@example.com.'
  }
  if (field === 'message' && !v) return 'Write a message.'
}

const FEEDBACK: Record<SendResult, string> = {
  sent: 'Message sent. Thank you, I will reply by email.',
  'rate-limited': 'Too many messages were sent in the last hour. Try again later, or message me on LinkedIn.',
  'not-configured': 'This form is not connected yet. Please message me on LinkedIn instead.',
  failed: 'Your message was not sent. Check your connection and try again, or message me on LinkedIn.',
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [status, setStatus] = useState<Status>('idle')

  // A "talk to me" button elsewhere on the page starts the message, but never
  // replaces something the visitor wrote.
  const starter = useRef('')
  useEffect(
    () =>
      onEnquiry((topic) => {
        const el = form.current
        const message = el?.querySelector<HTMLTextAreaElement>('[name="message"]')
        if (!el || !message) return
        if (!message.value.trim() || message.value === starter.current) {
          starter.current = topic ? `I’m interested in this use case: ${topic}.\n\nMy business: ` : ''
          message.value = starter.current
        }
        setStatus('idle')
        el.querySelector<HTMLElement>('[name="name"]')?.focus({ preventScroll: true })
      }),
    [],
  )

  const validate = (field: Field, value: string) =>
    setErrors((prev) => ({ ...prev, [field]: check(field, value) }))

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending' || !form.current) return

    const data = new FormData(form.current)
    const read = (name: string) => String(data.get(name) ?? '').trim()
    const values: ContactMessage = { name: read('name'), email: read('email'), message: read('message') }

    const found = Object.fromEntries(FIELDS.map((f) => [f, check(f, values[f])]))
    setErrors(found)
    const firstInvalid = FIELDS.find((f) => found[f])
    if (firstInvalid) {
      setStatus('idle')
      form.current.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setStatus('sending')
    // People never see the "website" field, so only bots fill it in.
    const result = read('website') ? 'sent' : await sendMessage(values)
    setStatus(result)
    if (result === 'sent') form.current?.reset()
  }

  const props = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    required: true,
    maxLength: LIMITS[field],
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    onBlur: (e: { target: { value: string } }) => {
      if (e.target.value || errors[field]) validate(field, e.target.value)
    },
  })
  const error = (field: Field) =>
    errors[field] && (
      <p id={`contact-${field}-error`} className={styles.error}>
        {errors[field]}
      </p>
    )

  return (
    <form ref={form} className={`glass ${styles.form}`} onSubmit={onSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="contact-name">Name</label>
        <input type="text" autoComplete="name" {...props('name')} />
        {error('name')}
      </div>
      <div className={styles.field}>
        <label htmlFor="contact-email">Email</label>
        <input type="email" autoComplete="email" {...props('email')} />
        {error('email')}
      </div>
      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="contact-message">Message</label>
        <textarea rows={6} {...props('message')} />
        {error('message')}
      </div>
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className={`${styles.submit} ${styles.wide}`}>
        <button type="submit" className="btn btn-solid" aria-disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" className={styles.status} data-kind={status === 'sent' ? 'ok' : 'problem'}>
          {status !== 'idle' && status !== 'sending' && FEEDBACK[status]}
        </p>
      </div>
    </form>
  )
}
