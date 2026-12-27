import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../contexts/AppContext'

const Hero = () => {
  const { theme } = useApp()
  const [currentRole, setCurrentRole] = useState(0)
  const [documentPreview, setDocumentPreview] = useState(null)
  const [hideDocumentActions, setHideDocumentActions] = useState(false)

  const roles = [
    "Full Stack Developer",
    "Backend & AI Engineer",
    "Data Analyst",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const sections = ['#appointment', '#contact', 'footer'].map((selector) => document.querySelector(selector)).filter(Boolean)
    if (!sections.length || !('IntersectionObserver' in window)) return undefined
    const visible = new Map(sections.map((section) => [section, false]))
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visible.set(entry.target, entry.isIntersecting))
      setHideDocumentActions([...visible.values()].some(Boolean))
    }, { threshold: 0.01 })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: import.meta.env.VITE_LINKEDIN_URL,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      color: '#0077B5'
    },
    {
      name: 'GitHub',
      url: import.meta.env.VITE_GITHUB_URL,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 013.003-.404c1.018.005 2.045.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23 .653 1.653 .242 2.874 .118 3.176 .77 .84 1.235 1.91 1.235 3.221 0 4.609 -2.807 5.624 -5.479 5.921 .43 .372 .823 1.102 .823 2.222v3.293c0 .319 .218 .694 .825 .576C20.565 21.796 24 17.3 24 12c0 -6.627 -5.373 -12 -12 -12z" />
        </svg>
      ),
      color: '#181717'
    },
    {
      name: 'WhatsApp',
      url: import.meta.env.VITE_WHATSAPP_URL,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893-.001-3.189-1.262-6.209-3.553-8.5z" />
        </svg>
      ),
      color: '#25D366'
    }
  ]

  const handleScrollTo = (id) => {
    const section = document.querySelector(id)
    if (section) section.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <div className="hero-eyebrow">Software Developer <span>• 1.5+ YRS EXP</span></div>
            <h1 className="hero-name gradient-text">Adarsh Kumar</h1>
            <div className="role-container">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentRole}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="hero-role"
                >
                  {roles[currentRole]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="hero-desc">
              I build reliable, user-focused web applications with the MERN stack and Django,
              and apply data analytics and AI where they add practical value.
            </p>

            <div className="hero-actions">
              <Link to="/projects" className="btn-primary">View My Work</Link>
              <button onClick={() => handleScrollTo('#appointment')} className="hero-schedule-btn">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>
                Let's Talk
              </button>
            </div>

            <div className="social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title={social.name}
                  style={{ '--icon-color': social.name === 'GitHub' && theme === 'dark' ? '#ffffff' : social.color }}
                >
                  {social.icon}<span>{social.name}</span><span className="social-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hero-visual"
          >
            <motion.div
              className="profile-wrapper"
              whileHover={{
                scale: 1.02,
                rotateY: 6,
                rotateX: -6,
                transition: { duration: 0.3 }
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="profile-glow"></div>
              <div className="profile-img-container" style={{ transform: "translateZ(30px)" }}>
                <div className="spinning-border"></div>
                <div className="profile-img-inner">
                  <img
                    src="/pic-adarsh.png"
                    alt="Adarsh Kumar"
                    className="profile-img"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextSibling.style.display = 'flex'
                    }}
                  />
                  <div className="profile-fallback">AD</div>
                  <div className="profile-shine"></div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {!hideDocumentActions && <div className="hero-document-actions" aria-label="Career documents">
        <button className="document-action" onClick={() => setDocumentPreview('resume')}>Resume</button>
        <button className="document-action" onClick={() => setDocumentPreview('cover-letter')}>Cover Letter</button>
      </div>}

      {documentPreview && (
        <div className="document-modal-backdrop" onClick={() => setDocumentPreview(null)}>
          <section className="document-modal" role="dialog" aria-modal="true" aria-labelledby="document-title" onClick={(event) => event.stopPropagation()}>
            <header className="document-modal-header">
              <h2 id="document-title">{documentPreview === 'resume' ? 'Resume' : 'Cover Letter'}</h2>
              <button className="document-close" onClick={() => setDocumentPreview(null)} aria-label="Close preview">×</button>
            </header>
            {documentPreview === 'resume' ? (
              <div className="resume-preview-stage">
                <img className="resume-preview-image" src="/resume-adarsh-preview.png" alt="Full page preview of Adarsh Kumar's resume" />
              </div>
            ) : (
              <iframe className="cover-letter-preview-frame" src="/coverletter-adarsh-preview.html" title="Adarsh Kumar cover letter preview" />
            )}
            <footer className="document-modal-footer">
              <a className="btn-primary" href={documentPreview === 'resume' ? '/resume-adarsh.pdf' : '/coverletter-adarsh.docx'} download={documentPreview === 'resume' ? 'Adarsh_Kumar_Resume.pdf' : 'Adarsh_Kumar_Cover_Letter.docx'}>Download {documentPreview === 'resume' ? 'resume' : 'cover letter'}</a>
            </footer>
          </section>
        </div>
      )}

      {/* Scroll Down Indicator */}
      <div className="scroll-down-indicator" onClick={() => handleScrollTo('#about')}>
        <div className="scroll-line"></div>
        <span className="scroll-text">Scroll Down</span>
      </div>

      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 100px;
          position: relative;
          overflow: hidden;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          margin-bottom: 0.85rem;
          padding: 0.4rem 0.8rem;
          border: 1px solid rgba(59, 130, 246, 0.24);
          border-radius: 999px;
          background: rgba(59, 130, 246, 0.08);
          color: var(--primary);
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-weight: 700;
        }
        .hero-eyebrow span { color: var(--text-muted); }
        .hero-greeting {
          font-size: 1.25rem;
          color: var(--text-muted);
          font-weight: 500;
          display: block;
          margin-bottom: 0.5rem;
        }

        .greeting-badge {
          background: var(--primary);
          color: white;
          padding: 0.15rem 0.5rem;
          border-radius: 4px;
          font-weight: 700;
          display: inline-block;
        }

        .hero-name {
          font-size: clamp(3rem, 8vw, 4.5rem);
          margin-bottom: 0.5rem;
          line-height: 1.1;
          letter-spacing: -0.015em;
        }

        .btn-outline {
          border: 1.5px solid var(--primary) !important;
          color: var(--text-main) !important;
          background: rgba(59, 130, 246, 0.03) !important;
          transition: var(--transition) !important;
        }

        .btn-outline:hover {
          background: var(--primary) !important;
          color: white !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 8px 20px var(--primary-glow) !important;
        }

        .role-container {
          height: 2.5rem;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          width: 100%;
        }

        :global(.hero-role) {
          font-size: 1.5rem;
          color: var(--text-muted);
          font-weight: 500;
          display: inline-block;
          text-align: left;
        }

        .hero-desc {
          font-size: 1.1rem;
          max-width: 500px;
          margin-bottom: 2.5rem;
          line-height: 1.7;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
        }
        .hero-schedule-btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.55rem; padding: 0.8rem 2rem; border: 1px solid #059669; border-radius: 50px; background: transparent; color: var(--text-main); font-size: 0.95rem; font-weight: 600; cursor: pointer; transition: var(--transition); }
        .hero-schedule-btn svg { width: 18px; height: 18px; fill: none; stroke: #059669; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
        .hero-schedule-btn:hover { background: #059669; color: #fff; transform: translateY(-2px); }
        .hero-schedule-btn:hover svg { stroke: #fff; }

        .social-links {
          display: flex;
          gap: 0.6rem;
          flex-wrap: wrap;
        }

        .social-icon-btn {
          min-height: 42px;
          padding: 0.55rem 0.8rem;
          gap: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 999px;
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-main);
          transition: var(--transition);
        }

        .social-icon-btn svg {
          width: 16px;
          height: 16px;
          color: var(--icon-color);
        }
        :global([data-theme="dark"]) .social-icon-btn[title="GitHub"] svg { color: #fff; }
        .social-arrow { color: var(--text-muted); font-size: 0.8rem; }

        .social-icon-btn:hover {
          color: white;
          background: var(--icon-color);
          border-color: var(--icon-color);
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }

        .hero-visual {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          perspective: 1000px;
        }

        .profile-wrapper {
          position: relative;
          width: 100%;
          max-width: 330px;
          margin: 0 auto;
          transform-style: preserve-3d;
        }
        .profile-stack-badge { position: absolute; z-index: 3; left: -1rem; bottom: 1.25rem; padding: 0.65rem 0.9rem; border: 1px solid var(--border); border-radius: 12px; background: var(--primary); color: #fff; box-shadow: 0 8px 24px rgba(0,0,0,.14); font-size: 0.82rem; font-weight: 600; white-space: nowrap; }

        .profile-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 120%;
          height: 120%;
          background: radial-gradient(circle, var(--primary-glow) 0%, transparent 70%);
          filter: blur(40px);
          z-index: 0;
          opacity: 0.75;
        }

        @keyframes pulseGlow {
          0% { opacity: 0.8; transform: translate(-50%, -50%) scale(0.95); }
          100% { opacity: 1.2; transform: translate(-50%, -50%) scale(1.05); }
        }

        .profile-img-container {
          width: 100%;
          aspect-ratio: 1;
          border-radius: 50%;
          position: relative;
          z-index: 1;
          overflow: hidden;
          padding: 5px;
          background: linear-gradient(145deg, rgba(148, 163, 184, 0.7), rgba(51, 65, 85, 0.2));
          box-shadow: 0 0 0 1px var(--border), 0 18px 45px rgba(15, 23, 42, 0.18), 0 0 25px var(--primary-glow);
        }

        .spinning-border {
          display: none;
        }

        .profile-img-inner {
          position: absolute;
          inset: 5px;
          border-radius: 50%;
          background: transparent;
          overflow: hidden;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 18px 45px rgba(30, 41, 59, 0.2), 0 0 30px var(--primary-glow);
        }

        @keyframes spinBorder {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
        }

        .profile-shine {
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            to right,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.25) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: skewX(-25deg);
          transition: 0.75s;
          pointer-events: none;
          z-index: 5;
        }

        .profile-wrapper:hover .profile-shine {
          left: 125%;
          transition: 0.75s ease-in-out;
        }

        .profile-fallback {
          position: absolute;
          inset: 0;
          display: none;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          font-weight: 700;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          border-radius: 50%;
        }

        .hero-document-actions { position: fixed; right: 1.5rem; bottom: 1.5rem; display: flex; gap: 0.6rem; z-index: 1000; }
        .document-action {
          display: flex;
          align-items: center;
          padding: 0.75rem 1.1rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          color: white;
          cursor: pointer;
          transition: var(--transition);
          font-size: 0.86rem;
          font-weight: 600;
          background: var(--primary);
          box-shadow: 0 8px 22px var(--primary-glow);
        }
        .document-action:hover { background: var(--primary-light); transform: translateY(-2px); }
        .document-modal-backdrop { position: fixed; inset: 0; z-index: 1100; display: grid; place-items: center; padding: 1rem; background: rgba(7, 10, 20, 0.72); backdrop-filter: blur(8px); }
        .document-modal { display: flex; flex-direction: column; width: min(900px, 100%); height: min(88vh, 900px); overflow: hidden; border: 1px solid var(--border); border-radius: 20px; background: var(--bg-main); color: var(--text-main); box-shadow: 0 24px 80px rgba(0,0,0,.35); }
        .document-modal-header, .document-modal-footer { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem 1.25rem; background: var(--bg-card); }
        .document-modal-header h2 { margin: 0; font-size: 1.2rem; }
        .document-close { width: 38px; height: 38px; border: 1px solid var(--border); border-radius: 50%; background: transparent; color: var(--text-main); font-size: 1.5rem; cursor: pointer; }
        .resume-preview-stage { flex: 1; min-height: 0; display: grid; place-items: center; overflow: auto; padding: 0.5rem; background: #292929; }
        .resume-preview-image { display: block; width: auto; height: auto; max-width: 100%; max-height: 100%; object-fit: contain; box-shadow: 0 4px 18px rgba(0,0,0,.35); }
        .cover-letter-preview-frame { flex: 1; width: 100%; min-height: 0; border: 0; background: #fff; }
        .document-modal-footer { justify-content: flex-end; }
        .document-modal-footer .btn-primary { width: auto; }
        @media (max-width: 480px) { .hero-document-actions { right: 1rem; bottom: max(1rem, env(safe-area-inset-bottom)); } .document-action { padding: 0.7rem 1rem; font-size: 0.8rem; } .document-modal-backdrop { padding: 0; } .document-modal { width: 100vw; height: 100dvh; max-height: 100dvh; border-radius: 0; border: 0; } .document-modal-header { padding-top: max(1rem, env(safe-area-inset-top)); } .document-modal-footer { padding-bottom: max(1rem, env(safe-area-inset-bottom)); } .document-modal-footer .btn-primary { width: 100%; } }

        /* Fixed Schedule Call Button */
        .fixed-schedule-btn {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 1rem;
          border-radius: 50px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: white;
          cursor: pointer;
          z-index: 1000;
          background: linear-gradient(135deg, #044f0bff, #059669);
          box-shadow: 0 8px 25px rgba(16, 185, 129, 0.35);
          font-weight: 600;
          font-size: 0.74rem;
          transition: var(--transition);
          white-space: nowrap;
        }

        .fixed-schedule-btn:hover {
          background: linear-gradient(135deg, #34d399, #10b981);
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(16, 185, 129, 0.5);
        }

        /* Scroll Down Indicator */
        .scroll-down-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          z-index: 10;
          transition: var(--transition);
        }

        .scroll-down-indicator:hover {
          transform: translateX(-50%) translateY(3px);
          opacity: 0.8;
        }

        .scroll-line {
          width: 2px;
          height: 36px;
          background: linear-gradient(to bottom, var(--primary), transparent);
          animation: scrollLineAnim 2s infinite ease-in-out;
        }

        .scroll-text {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 500;
        }

        @keyframes scrollLineAnim {
          0% { transform: scaleY(0.3); transform-origin: top; opacity: 0.3; }
          50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
          100% { transform: scaleY(0.3); transform-origin: bottom; opacity: 0.3; }
        }

        @media (max-width: 968px) {
          .hero-eyebrow { font-size: 0.72rem; padding: 0.38rem 0.72rem; gap: 0.35rem; letter-spacing: 0.055em; }
          .hero {
            padding: 50px 0 80px;
            min-height: 100vh;
            min-height: 100dvh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            box-sizing: border-box;
          }
          
          .hero-grid {
            display: flex;
            flex-direction: column-reverse;
            text-align: center;
            gap: 2rem;
            width: 100%;
          }

          .hero-greeting {
            font-size: 1.1rem;
            margin-bottom: 0.5rem;
            display: block;
            text-align: center;
          }

          .hero-name {
            font-size: clamp(2rem, 6vw, 2.6rem);
            margin-bottom: 0.4rem;
          }

          .role-container {
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            text-align: center !important;
            width: 100%;
            height: 2rem;
            margin-bottom: 1.25rem;
          }

          :global(.hero-role) {
            display: block !important;
            width: 100% !important;
            text-align: center !important;
            font-size: 1.25rem;
          }

          .hero-desc {
            font-size: 0.9rem;
            margin-bottom: 1.75rem;
            line-height: 1.55;
            max-width: 440px;
            margin-left: auto;
            margin-right: auto;
          }

          .hero-actions {
            justify-content: center;
            margin-bottom: 1.75rem;
            gap: 0.75rem;
          }

          .social-links {
            justify-content: center;
            margin-bottom: 0;
            gap: 0.35rem;
            flex-wrap: nowrap;
            width: 100%;
          }

          .social-icon-btn {
            min-height: 40px;
            width: auto;
            height: auto;
            flex: 0 1 auto;
            padding: 0.5rem 0.58rem;
            gap: 0.32rem;
            font-size: 0.72rem;
            white-space: nowrap;
          }

          .social-icon-btn svg {
            width: 14px;
            height: 14px;
          }
          .social-arrow { display: none; }

          .hero-visual { display: flex; width: 100%; min-height: 180px; overflow: visible; }
          .profile-wrapper {
            width: 170px;
            max-width: 170px;
            margin: 0 auto;
          }
          .profile-stack-badge { display: none; }
          .profile-img-container { aspect-ratio: 1; border-radius: 50%; }
          .profile-img-inner, .profile-fallback { border-radius: 50%; }

          .scroll-down-indicator {
            position: absolute !important;
            bottom: 5.25rem !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            margin: 0 !important;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .scroll-down-indicator:hover {
            transform: translateX(-50%) translateY(3px) !important;
          }

          .scroll-line {
            height: 20px;
          }

          .scroll-text {
            font-size: 0.65rem;
          }

        }

        @media (max-width: 767px) {
          .scroll-down-indicator { display: none !important; }
        }

        @media (max-width: 480px) {
          .hero-eyebrow { font-size: 0.64rem; padding: 0.34rem 0.62rem; letter-spacing: 0.045em; }
          .hero-actions {
            flex-direction: column;
            gap: 0.6rem;
            margin-bottom: 1.5rem;
            width: 100%;
            max-width: 300px;
            margin-left: auto;
            margin-right: auto;
          }
          
          .btn-primary, .hero-schedule-btn {
            width: 100%;
            padding: 0.75rem 1.5rem;
            font-size: 0.9rem;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            text-align: center !important;
          }

        }
      `}</style>
    </section>
  )
}

export default Hero
