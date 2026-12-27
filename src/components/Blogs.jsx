import { useState } from 'react'

const posts = [
  {
    category: 'Business',
    title: '5 signs your website is costing you customers',
    author: 'Maria Doe',
    date: 'Jan 1, 2026',
    img: 'blog-1.jpg',
    excerpt: 'Slow pages, unclear calls to action and a design that breaks on mobile quietly send buyers to your competitors. Here is how to spot — and fix — each one.',
  },
  {
    category: 'Marketing',
    title: 'How small brands win with consistent content',
    author: 'Allisa Mayer',
    date: 'Jun 5, 2026',
    img: 'blog-2.jpg',
    excerpt: 'You do not need a big budget to be remembered. A simple weekly rhythm, one clear message and honest stories beat occasional expensive campaigns.',
  },
  {
    category: 'Product',
    title: 'From idea to launch: our product playbook',
    author: 'Mark Dower',
    date: 'Jun 22, 2026',
    img: 'blog-3.jpg',
    excerpt: 'Research, prototype, test, ship, learn. The exact five-step process we use to take client products from a rough idea to a confident public launch.',
  },
]

export default function Blogs() {
  const [expanded, setExpanded] = useState(null)

  return (
    <section id="blog" className="section" data-reveal>
      <div className="section-title">
        <h2>Recent Blog Posts</h2>
        <p>Practical ideas on websites, marketing and growing a business online.</p>
      </div>

      <div className="blog-grid">
        {posts.map((post) => {
          const isOpen = expanded === post.title
          return (
            <article className="blog" key={post.title}>
              <img className="blog-img" src={`/images/${post.img}`} alt="" loading="lazy" />
              <div className="blog-body">
                <p className="blog-category">{post.category}</p>
                <h3>{post.title}</h3>
                {isOpen && <p className="blog-excerpt">{post.excerpt}</p>}
                <button
                  type="button"
                  className="read-more"
                  aria-expanded={isOpen}
                  onClick={() => setExpanded(isOpen ? null : post.title)}
                >
                  {isOpen ? 'Show less' : 'Read more'}{' '}
                  <i className={isOpen ? 'bi bi-chevron-up' : 'bi bi-chevron-down'} aria-hidden="true"></i>
                </button>
                <div className="author">
                  <i className="bi bi-person-circle" style={{ fontSize: 42 }} aria-hidden="true"></i>
                  <div>
                    <strong>{post.author}</strong>
                    <small>{post.date}</small>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
