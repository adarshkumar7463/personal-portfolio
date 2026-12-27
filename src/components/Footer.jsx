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
            <button className="footer-social-btn email" onClick={handleEmailClick} title="Email Me" aria-label="Email Adarsh">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
            </button>
            <button className="footer-social-btn phone" onClick={handlePhoneClick} title="Call Me" aria-label="Call Adarsh">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.19 2.45.56 3.57a1 1 0 0 1-.25 1.02z"/></svg>
            </button>
            <button className="footer-social-btn whatsapp" onClick={handleWhatsAppClick} title="WhatsApp" aria-label="Message Adarsh on WhatsApp">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.97L.05 24l6.26-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.18-3.49-8.42ZM12.08 21.8h-.01a9.87 9.87 0 0 1-5.03-1.37l-.36-.22-3.73.98 1-3.64-.24-.38a9.88 9.88 0 0 1-1.52-5.24c0-5.46 4.45-9.9 9.9-9.9a9.83 9.83 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.9-9.91 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/></svg>
            </button>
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
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-main);
          border: 1px solid var(--border);
          color: var(--social-color, var(--text-muted));
          border-radius: 50%;
          cursor: pointer;
          transition: var(--transition);
        }

        .footer-social-btn svg { width: 19px; height: 19px; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
        .footer-social-btn.email { --social-color: #6366f1; }
        .footer-social-btn.phone { --social-color: #10b981; }
        .footer-social-btn.whatsapp { --social-color: #25d366; }

        .footer-social-btn:hover {
          color: white;
          background: var(--social-color, var(--primary));
          border-color: var(--social-color, var(--primary));
          transform: translateY(-2px);
        }

        .footer-social-btn.whatsapp:hover {
          background: #25d366;
          border-color: #25d366;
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
