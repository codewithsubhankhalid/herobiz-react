const services = [
  { title: 'Web Development', icon: 'bi-activity', img: 'services-1.jpg', text: 'Fast, secure websites and web apps built with modern tools and clean, maintainable code.' },
  { title: 'Digital Marketing', icon: 'bi-broadcast', img: 'services-2.jpg', text: 'Campaigns that reach the right audience and turn visitors into loyal customers.' },
  { title: 'UI / UX Design', icon: 'bi-easel', img: 'services-3.jpg', text: 'Interfaces that feel effortless — researched, prototyped and tested with real users.' },
  { title: 'Brand Identity', icon: 'bi-bounding-box-circles', img: 'services-4.jpg', text: 'Logos, colours and guidelines that make your business instantly recognisable.' },
  { title: 'SEO & Content', icon: 'bi-calendar4-week', img: 'services-5.jpg', text: 'Content and technical SEO that help customers find you first on search engines.' },
  { title: 'Support & Maintenance', icon: 'bi-chat-square-text', img: 'services-6.jpg', text: 'Updates, backups and monitoring so your site stays fast, safe and online.' },
]

export default function Services() {
  return (
    <section id="services" className="section" data-reveal>
      <div className="section-title">
        <h2>Our Services</h2>
        <p>Everything your business needs to launch, grow and stay ahead online.</p>
      </div>

      <div className="service-grid">
        {services.map((s) => (
          <article className="service" key={s.title}>
            <img src={`/images/${s.img}`} alt={`${s.title} illustration`} loading="lazy" />
            <div className="service-body">
              <div className="service-icon">
                <i className={`bi ${s.icon}`} aria-hidden="true"></i>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <a href="#contact" className="service-link">
                Learn more <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
