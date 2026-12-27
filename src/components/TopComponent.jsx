export default function TopComponent() {
  return (
    <section id="home" className="hero">
      <img src="/images/hero-img.svg" alt="Rocket launch illustration" />
      <h1>Welcome to <span>HeroBiz</span></h1>
      <p>We design and build fast, modern websites and web apps that help businesses grow online.</p>
      <div className="hero-actions">
        <a href="#services" className="btn">Get Started</a>
        <a href="#about" className="watch">
          <i className="bi bi-play-circle" aria-hidden="true"></i> Watch Video
        </a>
      </div>
    </section>
  )
}
