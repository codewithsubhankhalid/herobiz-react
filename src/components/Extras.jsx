import { useEffect, useRef, useState } from 'react'

/* ---------- Animated counters ---------- */
const stats = [
  { icon: 'bi-emoji-smile', value: 232, label: 'Happy Clients' },
  { icon: 'bi-journal-richtext', value: 521, label: 'Projects Completed' },
  { icon: 'bi-headset', value: 1463, label: 'Hours of Support' },
  { icon: 'bi-people', value: 15, label: 'Team Members' },
]

function Counter({ value }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    let frame
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const duration = 1600
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return <span ref={ref}>{display.toLocaleString()}</span>
}

export function Stats() {
  return (
    <section className="stats" aria-label="HeroBiz in numbers" data-reveal>
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <i className={`bi ${s.icon}`} aria-hidden="true"></i>
          <strong><Counter value={s.value} /></strong>
          <p>{s.label}</p>
        </div>
      ))}
    </section>
  )
}

/* ---------- Team (fixes the previously dead "Team" nav link) ---------- */
const team = [
  { name: 'Walter White', role: 'Chief Executive Officer', img: 'p-5.jpeg' },
  { name: 'Sarah Jhonson', role: 'Product Manager', img: 'p-6.jpeg' },
  { name: 'William Anderson', role: 'Chief Technology Officer', img: 'p-7.jpeg' },
  { name: 'Amanda Jepson', role: 'Accountant', img: 'p-8.jpeg' },
]

export function Team() {
  return (
    <section id="team" className="section" data-reveal>
      <div className="section-title">
        <h2>Our Team</h2>
        <p>A small, senior team that plans, builds and supports every project end to end.</p>
      </div>
      <div className="team-grid">
        {team.map((member) => (
          <article className="team-card" key={member.name}>
            <img src={`/images/${member.img}`} alt={`Portrait of ${member.name}`} loading="lazy" />
            <div className="team-body">
              <h3>{member.name}</h3>
              <p>{member.role}</p>
              <div className="team-socials">
                <a href="#team" aria-label={`${member.name} on X`}><i className="bi bi-twitter-x" aria-hidden="true"></i></a>
                <a href="#team" aria-label={`${member.name} on Facebook`}><i className="bi bi-facebook" aria-hidden="true"></i></a>
                <a href="#team" aria-label={`${member.name} on Instagram`}><i className="bi bi-instagram" aria-hidden="true"></i></a>
                <a href="#team" aria-label={`${member.name} on LinkedIn`}><i className="bi bi-linkedin" aria-hidden="true"></i></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- Testimonials slider ---------- */
const testimonials = [
  {
    quote: 'HeroBiz rebuilt our website and the enquiries doubled within a month. Communication was clear at every step and nothing was left to guesswork.',
    name: 'Saul Goodman',
    role: 'CEO, Goodman Group',
    img: 'p-9.jpeg',
  },
  {
    quote: 'The team understood our product faster than agencies we had worked with for years. The new dashboard is fast, clean and our users love it.',
    name: 'Sara Wilsson',
    role: 'Designer, Wilsson Studio',
    img: 'p-10.jpeg',
  },
  {
    quote: 'From branding to launch, everything was handled professionally. Support replies within hours, not days. Highly recommended.',
    name: 'Jena Karlis',
    role: 'Store Owner, Karlis Retail',
    img: 'p-11.jpeg',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(timer)
  }, [paused])

  const current = testimonials[index]
  const go = (dir) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length)

  return (
    <section
      id="testimonials"
      className="section testimonials"
      data-reveal
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="section-title">
        <h2>Testimonials</h2>
        <p>What clients say after launching with HeroBiz.</p>
      </div>

      <figure className="testimonial-card" key={current.name}>
        <i className="bi bi-quote" aria-hidden="true"></i>
        <blockquote>{current.quote}</blockquote>
        <figcaption>
          <img src={`/images/${current.img}`} alt={`Portrait of ${current.name}`} loading="lazy" />
          <span>
            <strong>{current.name}</strong>
            <small>{current.role}</small>
          </span>
        </figcaption>
      </figure>

      <div className="slider-controls">
        <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial">
          <i className="bi bi-arrow-left" aria-hidden="true"></i>
        </button>
        <div className="slider-dots" role="tablist" aria-label="Choose testimonial">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show testimonial from ${t.name}`}
              className={i === index ? 'dot active' : 'dot'}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next testimonial">
          <i className="bi bi-arrow-right" aria-hidden="true"></i>
        </button>
      </div>
    </section>
  )
}

/* ---------- FAQ accordion ---------- */
const faqs = [
  {
    q: 'How long does a typical HeroBiz project take?',
    a: 'A business website usually ships in 2–4 weeks. Larger web apps are planned in milestones, so you see working progress every week instead of waiting for one big launch.',
  },
  {
    q: 'Can you redesign our existing website?',
    a: 'Yes. We start with a free audit of your current site, keep what already works for your customers, and rebuild the rest with a modern, mobile-first design.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Every plan includes post-launch support. The Business and Developer plans add priority response times, backups and monthly performance reports.',
  },
  {
    q: 'What do you need from us to get started?',
    a: 'Just a short call about your goals. We handle design, development and deployment, and we will tell you exactly which content or access we need from you.',
  },
  {
    q: 'Can I upgrade my plan later?',
    a: 'Any time. Upgrades apply immediately and you only pay the difference for the remaining period — no restart, no lost work.',
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="section" data-reveal>
      <div className="section-title">
        <h2>Frequently Asked Questions</h2>
        <p>Everything you might want to know before starting a project with us.</p>
      </div>
      <div className="faq-list">
        {faqs.map((item, i) => {
          const isOpen = openIndex === i
          return (
            <div className={isOpen ? 'faq-item open' : 'faq-item'} key={item.q}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                >
                  {item.q}
                  <i className="bi bi-chevron-down" aria-hidden="true"></i>
                </button>
              </h3>
              <div id={`faq-panel-${i}`} className="faq-panel" hidden={!isOpen}>
                <p>{item.a}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/* ---------- Back to top ---------- */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null
  return (
    <button
      type="button"
      className="back-to-top"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <i className="bi bi-arrow-up-short" aria-hidden="true"></i>
    </button>
  )
}
