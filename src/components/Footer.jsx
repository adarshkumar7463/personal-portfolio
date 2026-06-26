import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const navigate = useNavigate()

  const handleEmailClick = () => {
    window.location.href = `mailto:${import.meta.env.VITE_CONTACT_EMAIL}?subject=Portfolio Inquiry`
  }
  const handlePhoneClick = () => {
    const cleanPhone = import.meta.env.VITE_CONTACT_PHONE.replace(/\D/g, '')
    window.location.href = `tel:${cleanPhone}`
  }
  const handleWhatsAppClick = () => {
    const cleanPhone = import.meta.env.VITE_CONTACT_PHONE.replace(/\D/g, '')
    window.open(`https://wa.me/${cleanPhone}`, '_blank', 'noopener,noreferrer')
  }

  const navLinks = [
    { label: 'About', hash: '#about' },
    { label: 'Tech Stack', hash: '#techstack' },
    { label: 'Projects', hash: '#projects' },
    { label: 'Achievements', hash: '#achievements' },
    { label: 'Contact', hash: '#contact' },
  ]

  const handleScroll = (hash) => {
    const el = document.querySelector(hash)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top-row">
          <div className="brand-logo" onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <span className="gradient-text">Adarsh</span>
            <span className="brand-dot">.</span>
          </div>

          <nav className="footer-nav">
            {navLinks.map(({ label, hash }) => (
              <button key={label} className="footer-link" onClick={() => handleScroll(hash)}>
                {label}
              </button>
            ))}
          </nav>

          <div className="footer-social-row">
            <button className="footer-social-btn" onClick={handleEmailClick} title="Email Me">✉️</button>
            <button className="footer-social-btn" onClick={handlePhoneClick} title="Call Me">📱</button>
            <button className="footer-social-btn whatsapp" onClick={handleWhatsAppClick} title="WhatsApp">💬</button>
          </div>
        </div>

        <div className="footer-bottom-row">
          <p>© {currentYear} Adarsh Kumar. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--bg-card);
          backdrop-filter: var(--blur);
          -webkit-backdrop-filter: var(--blur);
          border-top: 1px solid var(--border);
          padding: 1.25rem 0;
          transition: background-color 0.5s ease, border-color 0.5s ease;
          width: 100%;
          scroll-snap-align: end;
        }

        .footer-top-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border);
          flex-wrap: wrap;
          gap: 1rem;
        }

        .brand-logo {
          display: flex;
          align-items: baseline;
          gap: 2px;
          cursor: pointer;
        }

        .brand-logo .gradient-text {
          font-size: 1.25rem;
          font-weight: 800;
        }

        .brand-dot {
          font-size: 1.6rem;
          color: var(--primary);
          font-weight: 800;
          line-height: 1;
        }

        .footer-nav {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .footer-link {
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 0.8rem;
          cursor: pointer;
          padding: 0;
          font-family: inherit;
          transition: var(--transition);
        }

        .footer-link:hover {
          color: var(--text-main);
          transform: translateY(-1px);
        }

        .footer-social-row {
          display: flex;
          gap: 0.5rem;
        }

        .footer-social-btn {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-main);
          border: 1px solid var(--border);
          color: var(--text-muted);
          border-radius: 50%;
          cursor: pointer;
          font-size: 0.85rem;
          transition: var(--transition);
        }

        .footer-social-btn:hover {
          color: white;
          background: var(--primary);
          border-color: var(--primary);
          transform: translateY(-2px);
        }

        .footer-social-btn.whatsapp:hover {
          background: #25D366;
          border-color: #25D366;
        }

        .footer-bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.75rem;
          color: var(--text-dim);
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .footer-legal {
          display: flex;
          gap: 1.25rem;
        }

        .footer-legal a {
          color: var(--text-dim);
          text-decoration: none;
          transition: color 0.2s;
        }

        .footer-legal a:hover { color: var(--text-muted); }

        @media (max-width: 768px) {
          .footer-top-row {
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            gap: 0.75rem;
          }
          
          .footer-nav {
            justify-content: center;
            flex-wrap: wrap;
            gap: 1rem;
          }

          .footer-bottom-row {
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            gap: 0.5rem;
          }
        }
      `}</style>
    </footer>
  )
}

export default Footer