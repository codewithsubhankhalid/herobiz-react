import { useEffect, useState } from 'react'

const filters = ['All', 'App', 'Product', 'Branding', 'Books']

const items = [
  { category: 'App', img: 'app-1.jpg', title: 'Fitness Tracking App' },
  { category: 'Product', img: 'product-1.jpg', title: 'Smart Watch Launch' },
  { category: 'Branding', img: 'branding-2.jpg', title: 'Coffee Brand Identity' },
  { category: 'Books', img: 'books-1.jpg', title: 'Editorial Book Series' },
  { category: 'App', img: 'app-2.jpg', title: 'Food Delivery App' },
  { category: 'Product', img: 'product-3.jpg', title: 'Wireless Headphones' },
  { category: 'Branding', img: 'branding-3.jpg', title: 'Startup Logo Suite' },
  { category: 'Books', img: 'books-2.jpg', title: 'Cookbook Collection' },
  { category: 'App', img: 'app-3.jpg', title: 'Banking Dashboard' },
  { category: 'Books', img: 'books-3.jpg', title: 'Travel Guide Covers' },
]

export default function Portfolio() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const visible = filter === 'All' ? items : items.filter((item) => item.category === filter)

  useEffect(() => {
    if (!selected) return undefined
    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selected])

  return (
    <section id="portfolio" className="portfolio" data-reveal>
      <div className="section-title">
        <h2>Portfolio</h2>
        <p>A selection of recent apps, products, branding and editorial work.</p>
      </div>

      <div className="filters" role="group" aria-label="Filter portfolio by category">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className={filter === f ? 'active' : ''}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {visible.map((item) => (
          <button
            key={item.img}
            type="button"
            className="portfolio-item"
            onClick={() => setSelected(item)}
            aria-label={`View ${item.title} (${item.category}) larger`}
          >
            <img src={`/images/${item.img}`} alt={`${item.title} — ${item.category} project`} loading="lazy" />
            <span className="portfolio-overlay">
              <strong>{item.title}</strong>
              <small>{item.category}</small>
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}>
          <figure className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <img src={`/images/${selected.img}`} alt={`${selected.title} — ${selected.category} project`} />
            <figcaption>
              <strong>{selected.title}</strong>
              <span>{selected.category} project by HeroBiz</span>
            </figcaption>
            <button type="button" className="lightbox-close" aria-label="Close preview" onClick={() => setSelected(null)} autoFocus>
              <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>
          </figure>
        </div>
      )}
    </section>
  )
}
