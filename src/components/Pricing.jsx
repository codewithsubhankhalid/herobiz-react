import { useState } from 'react'

const features = [
  'Responsive business website',
  'Custom design & branding',
  'SEO setup and analytics',
  'Priority support & backups',
  'Advanced integrations',
]

const plans = [
  { name: 'Free Plan', monthly: 0, included: 3 },
  { name: 'Business Plan', monthly: 29, included: 5, featured: true },
  { name: 'Developer Plan', monthly: 49, included: 5 },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="section" data-reveal>
      <div className="section-title">
        <h2>Our Pricing</h2>
        <p>Simple plans that scale with your business. No hidden fees, cancel any time.</p>
      </div>

      <div className="billing-toggle" role="group" aria-label="Billing period">
        <button type="button" className={!yearly ? 'active' : ''} aria-pressed={!yearly} onClick={() => setYearly(false)}>
          Monthly
        </button>
        <button type="button" className={yearly ? 'active' : ''} aria-pressed={yearly} onClick={() => setYearly(true)}>
          Yearly <span className="save-badge">save 20%</span>
        </button>
      </div>

      <div className="price-grid">
        {plans.map((plan) => {
          const price = yearly ? Math.round(plan.monthly * 12 * 0.8) : plan.monthly
          return (
            <article className={plan.featured ? 'plan featured' : 'plan'} key={plan.name}>
              <div className="plan-head">
                <h3>{plan.name}</h3>
                <p>
                  <sup>$</sup><strong>{price}</strong> / {yearly ? 'year' : 'month'}
                </p>
              </div>

              <ul>
                {features.map((f, i) => (
                  <li key={f} className={i < plan.included ? '' : 'off'}>
                    <i className={i < plan.included ? 'bi bi-check-lg' : 'bi bi-x-lg'} aria-hidden="true"></i> {f}
                    <span className="sr-only">{i < plan.included ? '(included)' : '(not included)'}</span>
                  </li>
                ))}
              </ul>

              <a className="buy" href="#contact" aria-label={`Choose the ${plan.name}`}>
                {plan.monthly === 0 ? 'Start Free' : 'Buy Now'}
              </a>
            </article>
          )
        })}
      </div>
    </section>
  )
}
