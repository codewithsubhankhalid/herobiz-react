import { useEffect, useState } from 'react'

const tabs = [
  {
    name: 'Discovery', icon: 'bi-binoculars', color: '#0dcaf0',
    heading: 'We start by understanding your goals',
    text: 'Every project begins with research: your customers, your competitors and what success looks like. That insight shapes every design and development decision that follows.',
  },
  {
    name: 'Design', icon: 'bi-box-seam', color: '#6f42c1',
    heading: 'Designs your customers will love',
    text: 'We prototype the full experience before writing production code, so you can click through your future website and give feedback early — when changes are cheap.',
  },
  {
    name: 'Development', icon: 'bi-brightness-high', color: '#20c997',
    heading: 'Clean code, fast pages',
    text: 'Modern React development with performance budgets, accessibility checks and responsive layouts baked in from the first component, not bolted on at the end.',
  },
  {
    name: 'Launch', icon: 'bi-command', color: '#df1529',
    heading: 'A launch without surprises',
    text: 'Staging reviews, content checks and a rollback plan mean go-live day is calm. We monitor the site closely through its first weeks in the wild.',
  },
  {
    name: 'Growth', icon: 'bi-easel', color: '#0d6efd',
    heading: 'Measure, learn, improve',
    text: 'Analytics and A/B tests show what visitors actually do. We turn that data into steady improvements to conversion, speed and search ranking.',
  },
  {
    name: 'Support', icon: 'bi-map', color: '#fd7e14',
    heading: 'Support that answers fast',
    text: 'Real humans, clear timelines and monthly reports. Updates, backups and security patches are handled for you, so you can focus on your business.',
  },
]

const features = [
  { icon: 'bi-activity', title: 'Performance First', text: 'Pages that load in under two seconds keep visitors engaged and improve your search ranking.' },
  { icon: 'bi-bounding-box-circles', title: 'Mobile-First Design', text: 'Every layout is designed for phones first, then scaled up beautifully for tablets and desktops.' },
  { icon: 'bi-calendar4-week', title: 'On-Time Delivery', text: 'Weekly milestones and transparent progress reports — you always know what ships next.' },
  { icon: 'bi-broadcast', title: 'SEO Built In', text: 'Semantic markup, meta tags and fast Core Web Vitals help customers find you on Google.' },
]

export default function Detail() {
  const [tab, setTab] = useState(tabs[0])
  const [videoOpen, setVideoOpen] = useState(false)

  useEffect(() => {
    if (!videoOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setVideoOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [videoOpen])

  return (
    <section id="about">
      <div className="features" data-reveal>
        {features.map((item) => (
          <div className="feature" key={item.title}>
            <i className={`bi ${item.icon}`} aria-hidden="true"></i>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <div className="cta" data-reveal>
        <div>
          <h2>Ready to grow your business <u>online</u>?</h2>
          <p>Tell us where you want to be in twelve months. We will map the website, content and campaigns that get you there — with honest timelines and pricing.</p>
          <a href="#contact" className="btn">Call To Action</a>
        </div>
        <img src="/images/img-5.jpg" alt="Woman writing notes while on a phone call" loading="lazy" />
      </div>

      <div className="video-block" data-reveal>
        <div className="video-img">
          <button className="play" aria-label="Play the HeroBiz introduction video" onClick={() => setVideoOpen(true)}>
            <i className="bi bi-play-fill" aria-hidden="true"></i>
          </button>
        </div>

        <div className="video-text">
          <h2>Built for businesses that want to move fast</h2>
          <p><em>HeroBiz combines strategy, design and development in one senior team.</em></p>
          <ul>
            <li><i className="bi bi-check-circle" aria-hidden="true"></i> One team for design, development and marketing.</li>
            <li><i className="bi bi-check-circle" aria-hidden="true"></i> Transparent pricing with plans for every stage.</li>
            <li><i className="bi bi-check-circle" aria-hidden="true"></i> Support that keeps your site fast and secure.</li>
          </ul>
          <a href="#services" className="btn">Read More <i className="bi bi-arrow-right" aria-hidden="true"></i></a>
        </div>
      </div>

      <div className="tabs-area" data-reveal>
        <div className="tab-list" role="tablist" aria-label="How we work">
          {tabs.map((t) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={tab.name === t.name}
              className={tab.name === t.name ? 'tab active' : 'tab'}
              onClick={() => setTab(t)}
            >
              <i className={`bi ${t.icon}`} style={{ color: t.color }} aria-hidden="true"></i>
              <span>{t.name}</span>
            </button>
          ))}
        </div>

        <div role="tabpanel" aria-label={tab.name}>
          <h2>{tab.heading}</h2>
          <p>{tab.text}</p>
        </div>
      </div>

      {videoOpen && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="HeroBiz introduction" onClick={() => setVideoOpen(false)}>
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>
            <img src="/images/hero-img.svg" alt="" />
            <h3>Welcome to HeroBiz</h3>
            <p>We design and build fast, modern websites and web apps that help businesses grow online — from first sketch to launch and beyond.</p>
            <a href="#services" className="btn" onClick={() => setVideoOpen(false)}>Explore our services</a>
            <button type="button" className="lightbox-close" aria-label="Close video" onClick={() => setVideoOpen(false)} autoFocus>
              <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
