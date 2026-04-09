import { useState } from 'react'
import SectionLabel from './SectionLabel'
import styles from './Contact.module.css'

const SERVICES_OPTIONS = [
  'Web Development',
  'AI / ML Solutions',
  'Data Analytics',
  'IoT Engineering',
  'IT Consulting',
  'Cloud Services',
]

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', service: '', message: '' })
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSuccess(true)
      setForm({ name: '', email: '', service: '', message: '' })
      setTimeout(() => setSuccess(false), 5000)
    }, 1400)
  }

  return (
    <section className="section" id="contact">
      <div className={`container ${styles.inner}`}>

        {/* Info */}
        <div className={`${styles.info} reveal-left`}>
          <SectionLabel>Let's Connect</SectionLabel>
          <h2 className={styles.title}>
            Start Your <em>Journey</em>
          </h2>
          <p className={styles.desc}>
            Ready to build something extraordinary? Let's talk about your
            project and explore how we can help you achieve your goals.
          </p>
          <div className={styles.details}>
            <div className={styles.detail}>
              <span className={styles.icon}>📧</span>
              <div>
                <strong>Email Us</strong>
                <a href="mailto:hello@infocera.in">info@infocera.in</a>
              </div>
            </div>
            <div className={styles.detail}>
              <span className={styles.icon}>📞</span>
              <div>
                <strong>Call Us</strong>
                <a href="tel:+919876543210">+91 8882824948</a>
              </div>
            </div>
            <div className={styles.detail}>
              <span className={styles.icon}>📍</span>
              <div>
                <strong>Office</strong>
                <span>First Floor, L29-L34, Block L
Connaught Place, New Delhi, Delhi -
110001</span>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className={`${styles.formWrap} reveal-right`}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>

            <div className={styles.group}>
              <input
                type="text"
                id="fname"
                name="name"
                required
                placeholder=" "
                value={form.name}
                onChange={handleChange}
              />
              <label htmlFor="fname">Your Name</label>
            </div>

            <div className={styles.group}>
              <input
                type="email"
                id="femail"
                name="email"
                required
                placeholder=" "
                value={form.email}
                onChange={handleChange}
              />
              <label htmlFor="femail">Email Address</label>
            </div>

            <div className={styles.group}>
              <select
                id="fservice"
                name="service"
                required
                value={form.service}
                onChange={handleChange}
              >
                <option value="" disabled />
                {SERVICES_OPTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <label htmlFor="fservice" className={form.service ? styles.labelRaised : ''}>
                Service Needed
              </label>
            </div>

            <div className={styles.group}>
              <textarea
                id="fmsg"
                name="message"
                rows={4}
                required
                placeholder=" "
                value={form.message}
                onChange={handleChange}
              />
              <label htmlFor="fmsg">Tell Us About Your Project</label>
            </div>

            <button type="submit" className={styles.submit} disabled={sending}>
              <span>{sending ? 'Sending…' : 'Send Message'}</span>
              <svg viewBox="0 0 24 24">
                <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" />
              </svg>
            </button>

            {success && (
              <div className={styles.success}>
                ✅ Message sent! We'll be in touch within 24 hours.
              </div>
            )}
          </form>
        </div>

      </div>
    </section>
  )
}
