import { useEffect, useRef, useState } from 'react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Team', href: '#team' },
  { label: 'Blog', href: '#blog' },
]

const exploreItems = [
  { icon: 'bi-tags', title: 'Pricing Plans', text: 'Compare Free, Business and Developer plans.', href: '#pricing' },
  { icon: 'bi-chat-quote', title: 'Testimonials', text: 'See what our clients say about working with us.', href: '#testimonials' },
  { icon: 'bi-patch-question', title: 'FAQ', text: 'Quick answers to the questions we hear most.', href: '#faq' },
  { icon: 'bi-people', title: 'Meet the Team', text: 'The people behind HeroBiz and what they do.', href: '#team' },
  { icon: 'bi-journal-text', title: 'Latest Articles', text: 'Ideas on growth, marketing and product.', href: '#blog' },
  { icon: 'bi-envelope-paper', title: 'Contact Us', text: 'Start a conversation about your next project.', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const dropdownRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['home', 'about', 'services', 'portfolio', 'team', 'blog', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id)
      }),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!dropdownOpen) return undefined
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [dropdownOpen])

  const closeAll = () => {
    setOpen(false)
    setDropdownOpen(false)
  }

  const canHover = () => window.matchMedia('(min-width: 769px)').matches

  return (
    <header className={scrolled ? 'navbar scrolled' : 'navbar'}>
      <a href="#home" className="logo" onClick={closeAll} aria-label="HeroBiz home">
        Hero<span>Biz</span>
      </a>

      <button
        className="menu-btn"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen(!open)}
      >
        <i className={open ? 'bi bi-x-lg' : 'bi bi-list'} aria-hidden="true"></i>
      </button>

      <nav id="primary-nav" className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={active === link.href.slice(1) ? 'active' : ''}
            aria-current={active === link.href.slice(1) ? 'true' : undefined}
            onClick={closeAll}
          >
            {link.label}
          </a>
        ))}

        <div
          className="dropdown"
          ref={dropdownRef}
          onMouseEnter={() => canHover() && setDropdownOpen(true)}
          onMouseLeave={() => canHover() && setDropdownOpen(false)}
        >
          <button
            ref={toggleRef}
            type="button"
            className={dropdownOpen ? 'dropdown-toggle open' : 'dropdown-toggle'}
            aria-haspopup="true"
            aria-expanded={dropdownOpen}
            aria-controls="explore-menu"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            Explore <i className="bi bi-chevron-down" aria-hidden="true"></i>
          </button>

          <div id="explore-menu" className={dropdownOpen ? 'mega-menu open' : 'mega-menu'} role="menu" aria-label="Explore HeroBiz">
            <p className="mega-menu-head">Explore HeroBiz</p>
            <div className="mega-menu-grid">
              {exploreItems.map((item) => (
                <a key={item.title} href={item.href} role="menuitem" className="mega-item" onClick={closeAll}>
                  <span className="mega-icon"><i className={`bi ${item.icon}`} aria-hidden="true"></i></span>
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.text}</small>
                  </span>
                  <i className="bi bi-arrow-right mega-arrow" aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        <a href="#contact" className={active === 'contact' ? 'active' : ''} onClick={closeAll}>
          Contact
        </a>
      </nav>

      <a href="#contact" className="btn nav-cta" onClick={closeAll}>Get Started</a>
    </header>
  )
}
