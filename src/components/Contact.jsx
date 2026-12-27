import { useState } from 'react'

const info = [
  { icon: 'bi-geo-alt', label: 'Location', value: 'A108 Adam Street, New York, NY 535022' },
  { icon: 'bi-envelope', label: 'Email', value: 'info@example.com', href: 'mailto:info@example.com' },
  { icon: 'bi-phone', label: 'Call', value: '+1 5589 55488 55', href: 'tel:+155895548855' },
]

const initial = { name: '', email: '', subject: '', message: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (values.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => {
    setValues({ ...values, [field]: e.target.value })
    setErrors({ ...errors, [field]: undefined })
    setSent(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setSent(false)
      return
    }
    setSent(true)
    setValues(initial)
  }

  const field = (name, label, control) => (
    <div className="form-field">
      <label htmlFor={`contact-${name}`}>{label}</label>
      {control}
      {errors[name] && (
        <p className="form-error" id={`contact-${name}-error`} role="alert">{errors[name]}</p>
      )}
    </div>
  )

  const inputProps = (name, placeholder) => ({
    id: `contact-${name}`,
    name,
    placeholder,
    value: values[name],
    onChange: update(name),
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  })

  return (
    <section id="contact" className="section" data-reveal>
      <div className="section-title">
        <h2>Contact</h2>
        <p>Tell us about your project — we usually reply within one business day.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h3>Get in touch</h3>
          {info.map((item) => (
            <div className="info-item" key={item.label}>
              <i className={`bi ${item.icon}`} aria-hidden="true"></i>
              <div>
                <h4>{item.label}</h4>
                <p>{item.href ? <a href={item.href}>{item.value}</a> : item.value}</p>
              </div>
            </div>
          ))}
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            {field('name', 'Your Name', <input type="text" autoComplete="name" {...inputProps('name', 'Your Name')} />)}
            {field('email', 'Your Email', <input type="email" autoComplete="email" {...inputProps('email', 'Your Email')} />)}
          </div>
          {field('subject', 'Subject', <input type="text" {...inputProps('subject', 'Subject')} />)}
          {field('message', 'Message', <textarea rows="7" {...inputProps('message', 'Tell us about your project…')} />)}
          <button type="submit" className="btn">Send Message</button>
          {sent && (
            <p className="form-success" role="status">
              <i className="bi bi-check-circle-fill" aria-hidden="true"></i>{' '}
              Thank you! Your message has been received — we will get back to you soon.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
