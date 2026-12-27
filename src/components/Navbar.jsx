import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'

const Navbar = () => {
  const { theme, toggleTheme } = useApp()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  const navItems = [
    { path: '/', label: 'About', hash: '#about' },
    { path: '/', label: 'Tech Stack', hash: '#techstack' },
    { path: '/', label: 'Projects', hash: '#projects' },
    { path: '/', label: 'Achievements', hash: '#achievements' },
    { path: '/', label: 'Contact', hash: '#contact' },
    { path: '/blog', label: 'Blog', hash: '' }
  ]

  const handleNavClick = (path, hash) => {
    if (path === '/blog') {
      navigate('/blog')
    } else if (hash) {
      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      navigate('/')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <button className="navbar-brand" onClick={() => handleNavClick('/', '')} aria-label="Go to home">
            <img src="/pic-adarsh.png" alt="Adarsh Kumar" className="brand-avatar" />
          </button>

          <div className="nav-links">
            {navItems.map((item) => (
              <button
                key={item.label}
                className="nav-item"
                onClick={() => handleNavClick(item.path, item.hash)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>
            <a className="nav-connect" href={import.meta.env.VITE_LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Connect on LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
              <span>Connect</span>
            </a>
            <button className="nav-schedule" onClick={() => handleNavClick('/', '#appointment')}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>
              <span>Schedule Call</span>
            </button>
            <button
              className="mobile-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-content">
          {navItems.map((item) => (
            <button
              key={item.label}
              className="drawer-item"
              onClick={() => handleNavClick(item.path, item.hash)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="drawer-cta-row">
          <a className="nav-connect" href={import.meta.env.VITE_LINKEDIN_URL} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
            Connect
          </a>
          <button className="nav-schedule" onClick={() => handleNavClick('/', '#appointment')}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>
            Schedule Call
          </button>
        </div>
      </div>

      {/* Backdrop */}
      {isMobileMenuOpen && (
        <div className="drawer-backdrop" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.4s ease;
        }

        .navbar.scrolled {
          padding: 0.85rem 0;
          background: var(--bg-nav);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
        }

        .navbar .container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }

        .navbar-brand {
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 0;
          border: 0;
          background: transparent;
          flex-shrink: 0;
          transition: var(--transition);
        }

        .brand-avatar { width: 44px; height: 44px; object-fit: cover; border-radius: 50%; border: 0; box-shadow: 0 0 20px var(--primary-glow), 0 5px 16px rgba(15, 23, 42, 0.2); }
        .nav-connect { display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.58rem 0.9rem; border: 1px solid #0a66c2; border-radius: 999px; background: linear-gradient(135deg, #0757a6, #0a66c2); color: #fff; font-size: 0.82rem; font-weight: 600; transition: var(--transition); box-shadow: 0 5px 16px rgba(10, 102, 194, 0.23); }
        .nav-connect svg { width: 16px; height: 16px; color: #fff; }
        .nav-connect:hover { border-color: #1684e0; background: linear-gradient(135deg, #0a66c2, #1684e0); transform: translateY(-1px); }
        .nav-schedule { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.62rem 1rem; border: 0; border-radius: 999px; background: linear-gradient(135deg, #047857, #059669); color: #fff; font-family: inherit; font-size: 0.85rem; font-weight: 600; cursor: pointer; white-space: nowrap; }
        .nav-schedule svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
        .nav-schedule:hover { background: linear-gradient(135deg, #059669, #10b981); }

        .navbar-brand:hover {
          transform: scale(1.04);
        }

        .brand-text {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .brand-dot {
          font-size: 2rem;
          color: var(--primary);
          font-weight: 800;
          line-height: 1;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .nav-item {
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 0.88rem;
          font-weight: 500;
          padding: 0.4rem 0.75rem;
          border-radius: 8px;
          cursor: pointer;
          transition: var(--transition);
          font-family: inherit;
        }

        .nav-item:hover {
          color: var(--text-main);
          background: var(--bg-card);
        }

        .theme-toggle {
          background: none;
          border: none;
          color: var(--text-muted);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
        }

        .theme-toggle:hover {
          color: var(--text-main);
          background: var(--bg-card);
          transform: scale(1.05) rotate(15deg);
        }

        .theme-icon {
          width: 18px;
          height: 18px;
          transition: transform 0.4s ease;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-shrink: 0;
        }

        .mobile-toggle {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.4rem;
        }

        .bar {
          display: block;
          width: 22px;
          height: 2px;
          background: var(--text-main);
          border-radius: 2px;
          transition: all 0.3s ease;
          transform-origin: center;
        }

        .bar.open:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .bar.open:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .bar.open:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* Mobile Drawer */
        .mobile-drawer {
          position: fixed;
          top: 5.25rem;
          right: 1rem;
          width: min(390px, calc(100vw - 2rem));
          max-height: calc(100dvh - 6.25rem);
          overflow-y: auto;
          background: var(--bg-main);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border);
          border-radius: 20px;
          z-index: 999;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          opacity: 0;
          visibility: hidden;
          transform: translateY(-8px) scale(0.98);
          transform-origin: top right;
          transition: opacity 0.22s ease, transform 0.22s ease, visibility 0.22s ease;
        }

        .mobile-drawer.open {
          opacity: 1;
          visibility: visible;
          transform: translateY(0) scale(1);
        }

        .drawer-content {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          padding: 0.75rem;
          gap: 0.4rem;
        }
        .drawer-cta-row { display: none; }

        .drawer-item {
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 0.95rem;
          font-weight: 500;
          padding: 0.85rem 0.7rem;
          text-align: center;
          border-radius: 12px;
          cursor: pointer;
          transition: var(--transition);
          font-family: inherit;
        }

        .drawer-item:hover {
          color: var(--text-main);
          background: var(--bg-card);
        }

        .drawer-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 998;
          backdrop-filter: blur(4px);
        }

        @media (max-width: 900px) {
          .nav-links {
            display: none;
          }

          .nav-schedule, .nav-connect { display: none; }
          .drawer-cta-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.55rem; padding: 0 0.75rem 0.75rem; }
          .drawer-cta-row .nav-connect, .drawer-cta-row .nav-schedule { display: inline-flex; }
          .drawer-cta-row .nav-connect, .drawer-cta-row .nav-schedule { width: 100%; min-width: 0; justify-content: center; padding: 0.7rem 0.45rem; font-size: 0.75rem; }

          .mobile-toggle {
            display: flex;
          }
        }
        @media (max-width: 900px) {
          .navbar { padding: 0.55rem 0; }
          .navbar .container {
            position: relative;
            isolation: isolate;
            width: calc(100% - 1.25rem);
            max-width: none;
            gap: 0.55rem;
            padding: 0.45rem 0.65rem 0.45rem 0.8rem;
            border: 1px solid transparent;
            border-radius: 999px;
            background: linear-gradient(var(--bg-nav), var(--bg-nav)) padding-box,
              linear-gradient(115deg, rgba(59, 130, 246, 0.68), rgba(255, 255, 255, 0.18) 48%, rgba(16, 185, 129, 0.62)) border-box;
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            box-shadow: 0 12px 34px rgba(0, 0, 0, 0.13), 0 0 24px var(--primary-glow);
          }
          .nav-actions { gap: 0.35rem; flex-wrap: nowrap; }
          .nav-connect, .nav-schedule { padding: 0.48rem 0.62rem; font-size: 0.7rem; gap: 0.3rem; white-space: nowrap; }
          .nav-connect { box-shadow: 0 5px 16px rgba(10, 102, 194, 0.24); }
          .nav-schedule { box-shadow: 0 4px 14px rgba(5, 150, 105, 0.22); }
          .theme-toggle { width: 32px; }
          .mobile-toggle { width: 38px; height: 38px; padding: 0; align-items: center; justify-content: center; border: 1px solid var(--border); border-radius: 50%; background: linear-gradient(145deg, var(--bg-card-hover), var(--bg-card)); box-shadow: 0 4px 12px rgba(15, 23, 42, 0.12); }
          .brand-avatar { width: 38px; height: 38px; }
          .mobile-drawer { top: 4.5rem; right: 0.625rem; }
        }
      `}</style>
    </>
  )
}

export default Navbar
