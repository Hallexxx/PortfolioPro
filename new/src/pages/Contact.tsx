import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { contact } from '../data/cv'
import { useT } from '../i18n'
import { CONTACT_SUBJECTS, contactEndpoint, sendPortfolioMessage, validContact, type ContactSubject } from '../contact'
import './PortfolioPages.css'

const endpoint = contactEndpoint(import.meta.env.VITE_PORTFOLIO_CONTACT_URL)

export default function Contact() {
  const t = useT()
  const [subject, setSubject] = useState<ContactSubject | ''>('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'invalid' | 'failed'>('idle')
  const submitting = useRef(false)

  function prepareEmail() {
    const title = subject ? t.contactPage.subjects[CONTACT_SUBJECTS.indexOf(subject)] : t.contactPage.subject
    const body = `${t.contactPage.mailName} : ${name}\n${t.contactPage.mailEmail} : ${email}\n\n${message}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current || !subject) return
    if (!endpoint) {
      prepareEmail()
      return
    }
    const fields = { name, email, subject, message, website }
    if (!validContact(fields)) {
      setStatus('invalid')
      return
    }
    submitting.current = true
    setStatus('sending')
    try {
      if (await sendPortfolioMessage(endpoint, fields)) {
        setStatus('sent')
        setName('')
        setEmail('')
        setSubject('')
        setMessage('')
        setWebsite('')
      } else {
        setStatus('failed')
      }
    } finally {
      submitting.current = false
    }
  }

  return (
    <main className="portfolio-page contact-page" id="main">
      <header className="page-hero">
        <h1>{t.contactPage.title}<br /><em>{t.contactPage.titleEm}</em></h1>
        <p>{t.contactPage.lead}</p>
      </header>

      <section className="contact-layout">
        <div className="contact-aside">
          <h2>{t.contactPage.asideTitle}</h2>
          <p>{endpoint ? t.contactPage.sendAside : t.contactPage.asideText}</p>
          <div>
            <span>{t.contactPage.writeDirect}</span>
            <a className="link-out" href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div className="contact-social">
            <a className="link-out" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="link-out" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <form method="post" onSubmit={submit} className="contact-form" aria-busy={status === 'sending'}>
          <span>{t.contactPage.formLabel}</span>
          <div className="contact-form-row">
            <label>
              {t.contactPage.name}
              <input name="name" autoComplete="name" maxLength={120} disabled={status === 'sending'} value={name} onChange={event => setName(event.target.value)} required placeholder={t.contactPage.namePlaceholder} />
            </label>
            <label>
              {t.contactPage.email}
              <input name="email" type="email" autoComplete="email" maxLength={254} disabled={status === 'sending'} value={email} onChange={event => setEmail(event.target.value)} required placeholder={t.contactPage.emailPlaceholder} />
            </label>
          </div>
          <label>
            {t.contactPage.subject}
            <select name="subject" value={subject} disabled={status === 'sending'} onChange={event => setSubject(event.target.value as ContactSubject | '')} required>
              <option value="">{t.contactPage.subjectPlaceholder}</option>
              {CONTACT_SUBJECTS.map((id, index) => <option key={id} value={id}>{t.contactPage.subjects[index]}</option>)}
            </select>
          </label>
          <label>
            {t.contactPage.message}
            <textarea name="message" rows={7} maxLength={6000} disabled={status === 'sending'} value={message} onChange={event => setMessage(event.target.value)} minLength={10} required placeholder={t.contactPage.messagePlaceholder} />
          </label>
          <div className="contact-trap" aria-hidden="true">
            <label>
              <span>{t.contactPage.website}</span>
              <input name="website" value={website} onChange={event => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" maxLength={200} />
            </label>
          </div>
          <button type="submit" disabled={status === 'sending'}>
            {endpoint ? (status === 'sending' ? t.contactPage.sending : t.contactPage.send) : t.contactPage.submit}
          </button>
          {endpoint && (
            <>
              <p className="contact-status" role="status" data-state={status}>
                {status === 'sent' ? t.contactPage.sent : status === 'failed' ? t.contactPage.failed : status === 'invalid' ? t.contactPage.invalid : status === 'sending' ? t.contactPage.sending : ''}
              </p>
              {status === 'failed' && <button className="contact-fallback" type="button" onClick={prepareEmail}>{t.contactPage.submit}</button>}
            </>
          )}
        </form>
      </section>

      <div className="contact-back">
        <Link className="link-back" to="/">{t.contactPage.back}</Link>
      </div>
    </main>
  )
}
