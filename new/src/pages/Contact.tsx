import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { contact } from '../data/cv'
import { useT } from '../i18n'
import './PortfolioPages.css'

export default function Contact() {
  const t = useT()
  const [subject, setSubject] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body = `${t.contactPage.mailName} : ${name}\n${t.contactPage.mailEmail} : ${email}\n\n${message}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <main className="portfolio-page contact-page" id="main">
      <header className="page-hero">
        <span className="page-index">{t.contactPage.index}</span>
        <h1>{t.contactPage.title}<br /><em>{t.contactPage.titleEm}</em></h1>
        <p>{t.contactPage.lead}</p>
      </header>

      <section className="contact-layout">
        <div className="contact-aside">
          <span>{t.contactPage.asideLabel}</span>
          <h2>{t.contactPage.asideTitle}</h2>
          <p>{t.contactPage.asideText}</p>
          <div>
            <span>{t.contactPage.writeDirect}</span>
            <a className="link-out" href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div className="contact-social">
            <a className="link-out" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="link-out" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <form onSubmit={prepareEmail} className="contact-form">
          <span>{t.contactPage.formLabel}</span>
          <div className="contact-form-row">
            <label>
              {t.contactPage.name}
              <input name="name" autoComplete="name" value={name} onChange={event => setName(event.target.value)} required placeholder={t.contactPage.namePlaceholder} />
            </label>
            <label>
              {t.contactPage.email}
              <input name="email" type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} required placeholder={t.contactPage.emailPlaceholder} />
            </label>
          </div>
          <label>
            {t.contactPage.subject}
            <select name="subject" value={subject} onChange={event => setSubject(event.target.value)} required>
              <option value="">{t.contactPage.subjectPlaceholder}</option>
              {t.contactPage.subjects.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            {t.contactPage.message}
            <textarea name="message" rows={7} value={message} onChange={event => setMessage(event.target.value)} minLength={10} required placeholder={t.contactPage.messagePlaceholder} />
          </label>
          <button className="link-out" type="submit">{t.contactPage.submit}</button>
        </form>
      </section>

      <div className="contact-back">
        <Link className="link-back" to="/">{t.contactPage.back}</Link>
      </div>
    </main>
  )
}
