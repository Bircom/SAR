import { useEffect, useState } from 'react'
import {
  BIRCOM_IN_DISCLAIMER_URL,
  BIRCOM_IN_URL,
  CIN,
  DONATE_URL,
  SUPPORT_EMAIL,
  bankSummary,
  contact,
  disclaimerSections,
  howSteps,
  involveCards,
  missionText,
  pages,
  services,
  statusCard,
  trustHighlights,
} from './content/siteContent'

function getInitialPage() {
  const hash = window.location.hash.replace('#', '')
  return pages.some((page) => page.id === hash) ? hash : 'home'
}

function App() {
  const [activePage, setActivePage] = useState(getInitialPage)
  const [menuOpen, setMenuOpen] = useState(false)
  const page = pages.find((item) => item.id === activePage) ?? pages[0]

  useEffect(() => {
    window.location.hash = activePage
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activePage])

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  function choosePage(pageId) {
    setActivePage(pageId)
    setMenuOpen(false)
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <button
          aria-controls="site-menu"
          aria-expanded={menuOpen}
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
          Menu
        </button>

        <a className="brand" href="#home" onClick={() => choosePage('home')}>
          <img src="/Bircom_SAR_F_Logo.png" alt="Bircom Search and Rescue Foundation" />
          <span>
            <strong>BIRCOM</strong>
            <small>Search and Rescue Foundation</small>
          </span>
        </a>
      </header>

      <div
        className={menuOpen ? 'menu-scrim open' : 'menu-scrim'}
        onClick={() => setMenuOpen(false)}
        role="presentation"
      ></div>

      <aside
        aria-hidden={!menuOpen}
        className={menuOpen ? 'menu-drawer open' : 'menu-drawer'}
        id="site-menu"
      >
        <div className="drawer-heading">
          <p>Site menu</p>
          <button onClick={() => setMenuOpen(false)} type="button">
            Close
          </button>
        </div>

        <nav aria-label="Primary navigation">
          {pages.map((item) => (
            <button
              className={activePage === item.id ? 'active' : ''}
              key={item.id}
              onClick={() => choosePage(item.id)}
              type="button"
            >
              <span>{item.label}</span>
              <small>{item.eyebrow}</small>
            </button>
          ))}
          <a href={DONATE_URL} rel="noopener noreferrer">
            Donate
            <small>donate.bircom.in</small>
          </a>
        </nav>
      </aside>

      <main>
        <OperationsNotice onReadDisclaimer={() => choosePage('disclaimer')} />

        <section className="hero-card">
          <div className="hero-copy">
            <p className="eyebrow">{page.eyebrow}</p>
            <h1>{page.title}</h1>
            <p>{page.summary}</p>
          </div>
        </section>

        {activePage === 'home' && <HomeContent onNavigate={choosePage} />}
        {activePage === 'mission' && <MissionContent />}
        {activePage === 'services' && <ServicesContent />}
        {activePage === 'how' && <HowContent />}
        {activePage === 'involve' && <InvolveContent onNavigate={choosePage} />}
        {activePage === 'disclaimer' && <DisclaimerContent />}
        {activePage === 'contact' && <ContactContent />}
        {activePage === 'home' && <SupportContent />}
      </main>

      <section className="bottom-logos" aria-label="Related sites">
        <a className="bottom-logo-link" href={BIRCOM_IN_URL} rel="noopener noreferrer">
          <span className="community-badge">Bircom.in — paragliding community</span>
        </a>
        <img src="/Bircom_SAR_F_Logo.png" alt="" aria-hidden="true" />
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Bircom Search and Rescue Foundation</p>
        <p>CIN {CIN}</p>
        <p className="footer-note">
          Operational search and rescue services have not commenced. This site describes our
          preparation and intentions.
        </p>
      </footer>
    </div>
  )
}

function OperationsNotice({ onReadDisclaimer }) {
  return (
    <article className="info-card warning wide-card operations-notice" role="alert">
      <h2>Important: we have not started operations yet</h2>
      <p>
        <strong>Bircom Search and Rescue Foundation has not commenced operational services.</strong>{' '}
        We are still setting ourselves up — organising governance, permissions, funding,
        equipment, volunteers, and systems.
      </p>
      <p>
        Content on this site describes our <strong>intentions and plans for the future</strong>, not
        services you can use today. Do not rely on this site or the Foundation for emergency help.
        In an emergency, contact <strong>official emergency services and local authorities</strong>{' '}
        immediately.
      </p>
      <p>
        By continuing, you agree to our{' '}
        <button className="text-action" onClick={onReadDisclaimer} type="button">
          full disclaimer
        </button>{' '}
        (aligned with the{' '}
        <a href={BIRCOM_IN_DISCLAIMER_URL} rel="noopener noreferrer">
          Bircom.in safety disclaimer
        </a>
        ) and understand that we are <strong>not</strong> an emergency or rescue service.
      </p>
    </article>
  )
}

function HomeContent({ onNavigate }) {
  return (
    <section className="content-stack">
      <p className="intention-banner">
        <strong>Planned direction only:</strong> capabilities below are intentions we are working
        toward; operational services have not started.
      </p>

      <section className="quick-grid" aria-label="Planned capabilities">
        {trustHighlights.map((item) => (
          <article key={item}>
            <span></span>
            <p>{item}</p>
          </article>
        ))}
      </section>

      <article className="info-card status-card">
        <h2>{statusCard.title}</h2>
        <p className="status-lead">{statusCard.body}</p>
        <p>{statusCard.muted}</p>
        <div className="pill-row">
          {statusCard.pills.map((pill) => (
            <span className="pill" key={pill}>
              {pill}
            </span>
          ))}
        </div>
      </article>

      <article className="info-card info-card-link">
        <button className="card-button" onClick={() => onNavigate('mission')} type="button">
          <h2>Our mission</h2>
          <p>{missionText}</p>
          <span className="text-action-inline">Read mission</span>
        </button>
      </article>

      <a className="info-card info-card-link" href={BIRCOM_IN_URL} rel="noopener noreferrer">
        <h2>Community learning at Bircom.in</h2>
        <p>
          Practical field learning from the paragliding community in Bir — Meshtastic, LoRa, and
          coordination in the Dhauladhar Range. The Foundation supports this independent community
          work.
        </p>
      </a>
    </section>
  )
}

function MissionContent() {
  return (
    <section className="content-stack">
      <article className="info-card">
        <p className="intention-label">Future intention — not an active service today</p>
        <p>{missionText}</p>
      </article>
    </section>
  )
}

function ServicesContent() {
  return (
    <section className="content-stack card-grid">
      {services.map((service) => (
        <article className="info-card" key={service.title}>
          <p className="intention-label">Planned</p>
          <h2>{service.title}</h2>
          <p>{service.text}</p>
        </article>
      ))}
    </section>
  )
}

function HowContent() {
  return (
    <section className="content-stack">
      <p className="intention-banner">
        This process describes our intended model when operations begin — it is not available today.
      </p>
      <ol className="step-list">
        {howSteps.map((step, index) => (
          <li className="step-card" key={step.title}>
            <span className="step-number">{index + 1}</span>
            <div>
              <strong>{step.title}</strong>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function InvolveContent({ onNavigate }) {
  return (
    <section className="content-stack card-grid">
      {involveCards.map((card) => (
        <article className="info-card" key={card.title}>
          <h2>{card.title}</h2>
          <p>{card.text}</p>
          <button className="secondary-action" onClick={() => onNavigate('contact')} type="button">
            {card.cta}
          </button>
        </article>
      ))}
    </section>
  )
}

function DisclaimerContent() {
  return (
    <section className="content-stack">
      <p className="muted center-note">
        Wording aligned with the{' '}
        <a href={BIRCOM_IN_DISCLAIMER_URL} rel="noopener noreferrer">
          Bircom.in safety disclaimer
        </a>
        . Last updated: 15 May 2026.
      </p>
      {disclaimerSections.map((section) => (
        <article
          className={section.warning ? 'info-card warning' : 'info-card'}
          key={section.title}
        >
          <h2>{section.title}</h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
          {section.list && (
            <ul>
              {section.list.map((item) => (
                <li key={item.slice(0, 40)}>{item}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </section>
  )
}

function ContactContent() {
  return (
    <section className="content-stack">
      <article className="info-card">
        <h2>Head office</h2>
        <address>
          {contact.officeLines.map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </address>
        <p>
          Email:{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
        <p>Phone: {contact.phone}</p>
        <p className="muted">
          For emergencies, contact official emergency services — not this office as a rescue line.
        </p>
      </article>
    </section>
  )
}

function SupportContent() {
  return (
    <section className="content-stack">
      <article className="info-card">
        <h2>Support our preparation</h2>
        <p>
          Donations help us prepare — equipment, volunteer training, and organisational setup — as
          we work toward commencing services. We have not yet begun operational rescue or evacuation.
        </p>
        <a className="primary-action" href={DONATE_URL} rel="noopener noreferrer">
          Donate on donate.bircom.in
        </a>
        <p className="muted">
          Bank details, 80G tax information, and India / foreign donation instructions are on our
          separate donation site (for banks and compliance agencies).
        </p>
      </article>

      <article className="info-card">
        <h2>Bank account (summary)</h2>
        <p>
          <strong>Account name:</strong> {bankSummary.accountName}
        </p>
        <p>
          <strong>Account number:</strong> {bankSummary.accountNumber}
        </p>
        <p>
          <strong>IFSC:</strong> {bankSummary.ifsc}
        </p>
        <p>
          <strong>Bank:</strong> {bankSummary.bank}
        </p>
        <p>
          <strong>Branch:</strong> {bankSummary.branch}
        </p>
        <a className="text-action" href={DONATE_URL} rel="noopener noreferrer">
          Full donation and tax details
        </a>
      </article>
    </section>
  )
}

export default App
