const columns = [
  {
    title: 'Useful Links',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About us', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Our Services',
    links: [
      { label: 'Web Development', href: '#services' },
      { label: 'Digital Marketing', href: '#services' },
      { label: 'UI / UX Design', href: '#services' },
      { label: 'Brand Identity', href: '#services' },
      { label: 'SEO & Content', href: '#services' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Pricing Plans', href: '#pricing' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'Meet the Team', href: '#team' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Blog', href: '#blog' },
    ],
  },
]

const socials = [
  { icon: 'bi-github', label: 'GitHub', href: 'https://github.com/codewithsubhankhalid' },
  { icon: 'bi-linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/subhan-khalid-379592443/' },
  { icon: 'bi-instagram', label: 'Instagram', href: 'https://www.instagram.com/codewithsubhankhalid/' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <h3>HeroBiz</h3>
          <p>A108 Adam Street<br />New York, NY 535022</p>
          <p>
            Phone: <a href="tel:+155895548855">+1 5589 55488 55</a><br />
            Email: <a href="mailto:info@example.com">info@example.com</a>
          </p>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h4>{col.title}</h4>
            {col.links.map((link) => (
              <a href={link.href} key={link.label}>{link.label}</a>
            ))}
          </nav>
        ))}
      </div>

      <div className="footer-bottom">
        <p>
          © 2026 <strong>HeroBiz</strong>. All Rights Reserved<br />
          Built with React by{' '}
          <a href="https://github.com/codewithsubhankhalid" target="_blank" rel="noreferrer">Subhan Khalid</a>
        </p>
        <div className="socials">
          {socials.map((s) => (
            <a href={s.href} key={s.label} aria-label={`${s.label} (opens in a new tab)`} target="_blank" rel="noreferrer">
              <i className={`bi ${s.icon}`} aria-hidden="true"></i>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
