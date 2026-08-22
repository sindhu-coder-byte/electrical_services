import { useState, type ReactElement } from 'react'
import './App.css'

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.6 4.78 5.98V21h-4v-5.4c0-1.3-.02-2.98-1.83-2.98-1.83 0-2.1 1.4-2.1 2.88V21h-4V9Z" />
  </svg>
)
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" />
  </svg>
)
const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.6c0-.93.26-1.56 1.6-1.56H16.8V3.14C16.53 3.1 15.6 3 14.5 3c-2.3 0-3.9 1.4-3.9 4v2.8H8v3.2h2.6v8h2.9Z" />
  </svg>
)
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1L6.6 10.8Z" />
  </svg>
)
const PinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.4" />
  </svg>
)
const LogoMark = () => (
  <svg width="31" height="31" viewBox="0 0 31 31" aria-hidden="true">
    <rect width="31" height="31" fill="#1e3a8a" />
    <path d="M9 6h6.4c3.6 0 5.7 2 5.2 5.2-.4 2.6-2.5 4.1-5.3 4.1h-2.6V25H9V6Zm3.7 6.5h2.3c1.6 0 2.5-.7 2.5-2.1 0-1.4-.9-2-2.5-2h-2.3v4.1Z" fill="#fff" />
    <path d="M22.5 6 19 15.5h2.3L19.5 21l5-8.3h-2.4L24.5 6h-2Z" fill="#f59e0b" />
  </svg>
)
const HeroIllustration = () => (
  <svg viewBox="0 0 420 340" role="img" aria-labelledby="heroIllTitle" className="hero-illustration">
    <title id="heroIllTitle">Electrician servicing a home switchboard panel</title>
    <rect x="0" y="280" width="420" height="6" fill="#dbe3ec" />
    <rect x="120" y="60" width="150" height="220" rx="10" fill="#0f172a" />
    <rect x="136" y="78" width="118" height="60" rx="4" fill="#1e3a8a" />
    <circle cx="165" cy="108" r="12" fill="#f59e0b" />
    <circle cx="205" cy="108" r="12" fill="#fff" opacity=".85" />
    <rect x="136" y="150" width="30" height="40" rx="3" fill="#f59e0b" />
    <rect x="172" y="150" width="30" height="40" rx="3" fill="#334155" />
    <rect x="208" y="150" width="30" height="40" rx="3" fill="#f59e0b" />
    <rect x="136" y="200" width="118" height="10" rx="3" fill="#334155" />
    <rect x="136" y="218" width="80" height="10" rx="3" fill="#334155" />
    <path d="M245 20 232 55h12l-9 30 26-40h-13l9-25Z" fill="#f59e0b" />
    <circle cx="80" cy="230" r="46" fill="#fff7e6" />
    <path d="M63 250c4-22 10-34 17-34s13 12 17 34" stroke="#b45309" strokeWidth="4" strokeLinecap="round" fill="none" />
    <circle cx="80" cy="205" r="9" fill="#b45309" />
    <rect x="60" y="252" width="40" height="10" rx="4" fill="#1e3a8a" />
    <g stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 5">
      <path d="M120 130H86" />
      <path d="M120 190H92" />
    </g>
    <circle cx="340" cy="70" r="30" fill="#e2f3f1" />
    <path d="M330 70l7 7 14-16" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <rect x="24" y="20" width="70" height="18" rx="9" fill="#fff" stroke="#f3d49a" />
    <circle cx="36" cy="29" r="4" fill="#f59e0b" />
  </svg>
)

const PanelBoxIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <rect x="7" y="7" width="3" height="5" rx="1" />
    <rect x="10.5" y="7" width="3" height="5" rx="1" />
    <rect x="14" y="7" width="3" height="5" rx="1" />
    <line x1="7" y1="16" x2="17" y2="16" />
  </svg>
)
const EVPlugIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="6" y="9" width="12" height="9" rx="2" />
    <path d="M9 9V5M15 9V5" />
    <path d="M9 18v1a3 3 0 0 0 6 0v-1" />
  </svg>
)
const BulbIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 18h6" />
    <path d="M10 21h4" />
    <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" />
  </svg>
)
const HouseWireIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 11 12 4l8 7" />
    <path d="M6 10v10h12V10" />
    <path d="M10 14l1.5 2-1.5 2 1.5 2" />
  </svg>
)
const BoltIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
  </svg>
)
const InspectionIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="10" cy="10" r="6" />
    <path d="m15 15 5 5" />
    <path d="m7.5 10 1.8 1.8L13 8.2" />
  </svg>
)

type Service = {
  title: string
  icon: () => ReactElement
  tone: 'navy' | 'amber' | 'teal'
  price: string
  desc: string
  includes: string[]
  jobKey?: string
  tel?: boolean
  tag?: string
}

const services: Service[] = [
  {
    title: 'Panel Upgrades',
    icon: PanelBoxIcon,
    tone: 'navy',
    tag: 'Most requested',
    price: 'From ₹18,999',
    desc: 'Safely increase capacity for modern appliances, EVs, and smart-home devices.',
    includes: ['Load calculation & code check', 'New breaker panel, labeled'],
    jobKey: 'Panel upgrade',
  },
  {
    title: 'EV Charger Installation',
    icon: EVPlugIcon,
    tone: 'amber',
    price: 'From ₹14,499',
    desc: 'Level 2 wallbox installs, permit-ready and fully inspected.',
    includes: ['Dedicated circuit & permit filed', 'Works with all major EV brands'],
    jobKey: 'EV wallbox',
  },
  {
    title: 'Smart Lighting & Automation',
    icon: BulbIcon,
    tone: 'teal',
    price: 'From ₹8,999',
    desc: 'Switches, dimmers, and app control, wired in properly.',
    includes: ['Dimmers, switches & app setup', 'Uses your existing fixtures'],
    jobKey: 'Smart lighting',
  },
  {
    title: 'Full Home Rewiring',
    icon: HouseWireIcon,
    tone: 'navy',
    price: 'From ₹65,000',
    desc: 'Replace outdated or unsafe wiring to meet current electrical code.',
    includes: ['Room-by-room replacement plan', 'Drywall-safe, minimal mess'],
    jobKey: 'Full rewiring',
  },
  {
    title: 'Emergency Repairs',
    icon: BoltIcon,
    tone: 'amber',
    tag: '24/7',
    price: '24/7 dispatch',
    desc: 'Outages, sparks, or a tripped breaker — a technician reaches you fast.',
    includes: ['Tripped breakers & outages', 'Sparking outlets, burning smell'],
    tel: true,
  },
  {
    title: 'Safety Inspections',
    icon: InspectionIcon,
    tone: 'teal',
    price: 'From ₹2,499',
    desc: 'Full panel and wiring audit with a written report.',
    includes: ['40-point panel & wiring check', 'Written report with photos'],
  },
]

function App() {
  const [property, setProperty] = useState('Residential')
  const [job, setJob] = useState('Panel upgrade')
  const [urgency, setUrgency] = useState('This week')
  const [bookingOpen, setBookingOpen] = useState(false)

  const prices: Record<string, number> = { Residential: 0, Commercial: 6000, Industrial: 15000 }
  const jobPrices: Record<string, number> = { 'Panel upgrade': 18999, 'EV wallbox': 14499, 'Smart lighting': 8999, 'Full rewiring': 65000 }
  const urgencyAdd = urgency === 'Emergency now' ? 3500 : urgency === 'Tomorrow' ? 1200 : 0
  const estimate = prices[property] + jobPrices[job] + urgencyAdd
  const upperEstimate = Math.round(estimate * 1.35 / 100) * 100

  const goToEstimator = (jobKey?: string) => {
    if (jobKey && jobKey in jobPrices) setJob(jobKey)
    document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main>
      <div className="topline">
        <span className="pulse"></span> 3 technicians available in your area
        <span className="topline-divider">|</span>
        Average arrival <strong>22 min</strong>
      </div>

      <header className="nav shell">
        <a className="brand" href="#top"><span className="brand-mark"><LogoMark /></span><span>VOLTCRAFT<small>ENGINEERING</small></span></a>
        <nav>
          <a href="#services">Services</a>
          <a href="#estimator">Get a price</a>
          <a href="#standards">Why us</a>
        </nav>
        <div className="nav-actions">
          <a className="phone" href="tel:18002124321">24/7 emergency: <strong>1800-212-4321</strong></a>
          <button className="primary compact" onClick={() => setBookingOpen(true)}>Book a technician <span>→</span></button>
        </div>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="amber-line"></span> LICENSED & INSURED ELECTRICIANS</p>
          <h1>Electrical work, <em>done right</em> the first time.</h1>
          <p className="hero-text">Panel upgrades, EV chargers, rewiring, and emergency repairs — book a licensed technician near Bengaluru and get an upfront price before we show up.</p>
          <div className="hero-actions">
            <button className="primary" onClick={() => setBookingOpen(true)}>Book a technician <span>→</span></button>
            <a className="text-link" href="#estimator">See pricing <span>↘</span></a>
          </div>
        </div>

        <div className="hero-visual">
          <HeroIllustration />
        </div>
      </section>

      <section className="journey shell">
        <div className="journey-step">
          <span className="journey-num">1</span>
          <div><strong>Tell us what's wrong</strong><small>Pick a service below or describe the issue</small></div>
        </div>
        <span className="journey-connector">→</span>
        <div className="journey-step">
          <span className="journey-num">2</span>
          <div><strong>Get an instant price range</strong><small>No obligation, takes 2 minutes</small></div>
        </div>
        <span className="journey-connector">→</span>
        <div className="journey-step">
          <span className="journey-num">3</span>
          <div><strong>A licensed electrician arrives</strong><small>Upfront price, no hidden fees</small></div>
        </div>
      </section>

      <section className="issue-bar">
        <div className="shell issue-inner">
          <div>
            <span className="issue-icon">⌕</span>
            <strong>What's the issue?</strong>
            <small>Tell us what you're seeing and we'll point you to the right service.</small>
          </div>
          <div className="issue-search">
            <input placeholder="e.g. EV charger, tripped breaker..." />
            <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>Find my fix <span>→</span></button>
          </div>
        </div>
      </section>

      <section className="services-section shell" id="services">
        <div className="section-intro">
          <p className="eyebrow"><span className="amber-line"></span> WHAT WE FIX</p>
          <h2>Services built around <em>your problem.</em></h2>
          <p>Tell us what's wrong, or what you're planning, and a licensed electrician who's handled it before takes it from there.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <div className={`service-card tone-${service.tone}`} key={service.title}>
              {service.tag && <span className="service-tag">{service.tag}</span>}
              <span className="service-icon"><service.icon /></span>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <ul className="service-includes">
                {service.includes.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="service-foot">
                <span className="service-price">{service.price}</span>
                {service.tel ? (
                  <a className="service-cta" href="tel:18002124321">Call now <span>→</span></a>
                ) : (
                  <button className="service-cta" onClick={() => goToEstimator(service.jobKey)}>Get a quote <span>→</span></button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section shell" id="estimator">
        <div className="section-intro">
          <p className="eyebrow"><span className="amber-line"></span> TRANSPARENT BY DESIGN</p>
          <h2>Know the scope. <em>Know the range.</em></h2>
          <p>Build a quick brief in under a minute. Every estimate includes materials, labor, and a clear timeline.</p>
        </div>
        <div className="estimator">
          <div className="step-tabs"><span className="active"><b>01</b> Property</span><span><b>02</b> Scope</span><span><b>03</b> Urgency</span></div>
          <label>Property type</label>
          <div className="choices">
            {['Residential', 'Commercial', 'Industrial'].map((item) => (
              <button key={item} className={property === item ? 'choice selected' : 'choice'} onClick={() => setProperty(item)}>{item}<span>{property === item ? '✓' : '○'}</span></button>
            ))}
          </div>
          <label>What do you need?</label>
          <div className="choices job-choices">
            {Object.keys(jobPrices).map((item) => (
              <button key={item} className={job === item ? 'choice selected' : 'choice'} onClick={() => setJob(item)}>{item}<span>{job === item ? '✓' : '○'}</span></button>
            ))}
          </div>
          <label>When do you need it?</label>
          <div className="choices">
            <button className={urgency === 'This week' ? 'choice selected' : 'choice'} onClick={() => setUrgency('This week')}>This week<span>{urgency === 'This week' ? '✓' : '○'}</span></button>
            <button className={urgency === 'Tomorrow' ? 'choice selected' : 'choice'} onClick={() => setUrgency('Tomorrow')}>Tomorrow<span>{urgency === 'Tomorrow' ? '✓' : '○'}</span></button>
            <button className={urgency === 'Emergency now' ? 'choice selected' : 'choice'} onClick={() => setUrgency('Emergency now')}>Emergency now<span>{urgency === 'Emergency now' ? '✓' : '○'}</span></button>
          </div>
        </div>
        <aside className="estimate-card">
          <span className="estimate-tag">Your estimate</span>
          <div className="estimate-price">₹{estimate.toLocaleString('en-IN')} <span>– ₹{upperEstimate.toLocaleString('en-IN')}</span></div>
          <p>Typical range for a {property.toLowerCase()} {job.toLowerCase()}. Final quote follows an on-site diagnostic.</p>
          <div className="estimate-meta"><span><b>◷</b> 1–2 days</span><span><b>⌁</b> Licensed crew</span></div>
          <button className="primary full" onClick={() => setBookingOpen(true)}>Reserve a diagnostic <span>→</span></button>
          <small>No card required · No hidden fees</small>
        </aside>
      </section>

      <section className="standards shell" id="standards">
        <div className="standards-heading">
          <p className="eyebrow"><span className="amber-line"></span> THE VOLTCRAFT STANDARD</p>
          <h2>Power with <em>peace of mind.</em></h2>
        </div>
        <div className="badges">
          <div className="badge"><span>✦</span><strong>Master electricians</strong><small>Certified & background checked</small></div>
          <div className="badge"><span>⌁</span><strong>Local grid compliant</strong><small>Up to current code, always</small></div>
          <div className="badge"><span>₹</span><strong>₹2 Cr liability coverage</strong><small>Protection for your property</small></div>
          <div className="badge"><span>✓</span><strong>Upfront pricing</strong><small>Zero hidden fees, ever</small></div>
        </div>
      </section>

      <section className="location-highlight shell">
        <a className="location-card" href="https://maps.google.com/?q=204+5th+Cross+Indiranagar+Bengaluru+560038" target="_blank" rel="noreferrer">
          <span className="location-icon"><PinIcon /></span>
          <span className="location-text">
            <strong>204, 5th Cross, Indiranagar, Bengaluru 560038</strong>
            <small>· Free callout within 30 km</small>
          </span>
          <span className="location-arrow">→</span>
        </a>
      </section>

      <footer className="footer">
        <div className="footer-main shell">
          <div className="footer-brand">
            <a className="brand" href="#top"><span className="brand-mark"><LogoMark /></span><span>VOLTCRAFT<small>ENGINEERING</small></span></a>
            <p>Engineered for the way you live.<br />Power systems built for what comes next.</p>
            <a className="footer-email" href="mailto:hello@voltcraft.in">hello@voltcraft.in</a>
          </div>
          <div className="footer-column">
            <strong>Explore</strong>
            <a href="#services">Services</a>
            <a href="#estimator">Get a price</a>
            <a href="#standards">Why us</a>
            <a href="#top">About VoltCraft</a>
          </div>
          <div className="footer-column">
            <strong>Services</strong>
            <a href="#services">Panel upgrades</a>
            <a href="#services">EV charging</a>
            <a href="#services">Smart lighting</a>
            <a href="#services">Emergency repair</a>
          </div>
          <div className="footer-connect">
            <strong>Stay connected</strong>
            <p>Follow the team and see what we are building.</p>
            <div className="social-links">
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
              <a href="tel:18002124321" aria-label="Call VoltCraft"><PhoneIcon /></a>
            </div>
            <a className="footer-phone" href="tel:18002124321">1800-212-4321 <span>24/7 dispatch</span></a>
          </div>
        </div>
        <div className="footer-bottom shell">
          <span>LIC. #KA-EC-28419 · Bonded & insured</span>
          <span>Serving Bengaluru within 30 km</span>
          <span>© {new Date().getFullYear()} VoltCraft Engineering</span>
        </div>
      </footer>

      <div className="rapid-dock">
        <span className="dock-live"><i></i> Dispatch hub</span>
        <a href="https://wa.me/919876543210" aria-label="WhatsApp dispatch">◉</a>
        <a href="tel:18002124321" aria-label="Call emergency hotline">⌕</a>
        <button onClick={() => setBookingOpen(true)} aria-label="Book appointment">+</button>
      </div>

      {bookingOpen && (
        <div className="modal-backdrop" onClick={() => setBookingOpen(false)}>
          <div className="booking-modal" onClick={(event) => event.stopPropagation()}>
            <button className="close" onClick={() => setBookingOpen(false)}>×</button>
            <p className="eyebrow"><span className="amber-line"></span> FAST TRACK</p>
            <h2>Book your <em>diagnostic.</em></h2>
            <p>Tell us where to send the crew. We will confirm a 30-minute arrival window by text.</p>
            <input placeholder="Your name" />
            <input placeholder="Mobile number" />
            <input placeholder="Service address" />
            <button className="primary full" onClick={() => setBookingOpen(false)}>Request my slot <span>→</span></button>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
