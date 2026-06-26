import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0)
  const [showFixedSchedule, setShowFixedSchedule] = useState(false)

  const roles = [
    "Software Developer (SDE 1)",
    "Full Stack Developer",
    "Database Administrator",
    "Data Analyst",
    "IT Trainer"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const appointmentEl = document.getElementById('appointment')
      let inAppointmentSection = false

      if (appointmentEl) {
        const rect = appointmentEl.getBoundingClientRect()
        // Hide when the top of the appointment section is visible in the viewport
        if (rect.top < window.innerHeight) {
          inAppointmentSection = true
        }
      }

      if (window.scrollY > 300 && !inAppointmentSection) {
        setShowFixedSchedule(true)
      } else {
        setShowFixedSchedule(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check
    return () => window.removeEventListener('scroll', handleScroll)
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
      color: '#ffffff'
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

  const handleDownloadResume = () => {
    const link = document.createElement('a')
    link.href = '/Resume_Adarsh.pdf'
    link.download = 'Adarsh_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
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
            <span className="hero-greeting">
              <span className="greeting-badge">Hi</span>, I'm
            </span>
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
              Building modern, scalable, and user-centric digital experiences
              with the AI- Integrated Softwares using MERN Stack, Django, and Data Analytics.
            </p>

            <div className="hero-actions">
              <Link to="/projects" className="btn-primary">View My Work</Link>
              <button onClick={() => handleScrollTo('#appointment')} className="btn-outline">Let's Talk</button>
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
                  style={{ '--icon-color': social.color }}
                >
                  {social.icon}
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
                    src="/profile.jpg"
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

      {/* Small row for Resume & Appointment at bottom right corner */}
      <div className="hero-inline-actions">
        <button className="inline-action-btn resume" onClick={handleDownloadResume}>
          <span className="inline-btn-icon">📄</span>
          <span className="inline-btn-text">Download Resume</span>
        </button>
        <button className="inline-action-btn appointment" onClick={() => handleScrollTo('#appointment')}>
          <span className="inline-btn-icon">📅</span>
          <span className="inline-btn-text">Schedule Call</span>
        </button>
      </div>

      {/* Bottom Right Fixed Schedule Appointment Button (Only visible on scroll past hero) */}
      <AnimatePresence>
        {showFixedSchedule && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.25 }}
            className="fixed-schedule-btn"
            onClick={() => handleScrollTo('#appointment')}
          >
            <span className="fixed-btn-icon">📅</span>
            <span className="fixed-btn-text">Schedule Appointment</span>
          </motion.button>
        )}
      </AnimatePresence>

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

        .social-links {
          display: flex;
          gap: 1.25rem;
        }

        .social-icon-btn {
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 12px;
          transition: var(--transition);
        }

        .social-icon-btn svg {
          width: 20px;
          height: 20px;
        }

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
          max-width: 250px;
          margin: 0 auto;
          transform-style: preserve-3d;
        }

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
          animation: pulseGlow 8s infinite alternate ease-in-out;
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
          background: var(--bg-card);
          box-shadow: 0 0 25px var(--primary-glow);
        }

        .spinning-border {
          position: absolute;
          inset: -50%;
          background: conic-gradient(
            from 0deg,
            var(--primary-light) 0%,
            var(--secondary) 25%,
            var(--accent) 50%,
            var(--primary-light) 75%,
            var(--secondary) 100%
          );
          animation: spinBorder 4s linear infinite;
          z-index: 0;
        }

        .profile-img-inner {
          position: absolute;
          inset: 3px; /* Thin border effect */
          border-radius: 50%;
          background: var(--bg-main);
          overflow: hidden;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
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

        /* Inline Actions Row positioned at bottom right corner of Hero section */
        .hero-inline-actions {
          position: absolute;
          bottom: 2rem;
          right: 2rem;
          display: flex;
          gap: 0.5rem;
          z-index: 50;
        }

        .inline-action-btn {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.28rem 0.65rem;
          border-radius: 50px; /* Modern pill shape */
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          cursor: pointer;
          transition: var(--transition);
          font-size: 0.65rem;
          font-weight: 500;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .inline-action-btn.resume {
          background: linear-gradient(135deg, #040550ff, #161092ff);
        }

        .inline-action-btn.resume:hover {
          background: linear-gradient(135deg, #0a1bb6ff, #2225e3ff);
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(24, 27, 226, 0.35);
        }

        .inline-action-btn.appointment {
          background: linear-gradient(135deg, #046228ff, #08ac47ff);
        }

        .inline-action-btn.appointment:hover {
          background: linear-gradient(135deg, #05a834ff, #0b9c39ff);
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(16, 237, 45, 0.35);
        }

        .inline-btn-icon {
          font-size: 0.95rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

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
            gap: 1.25rem;
          }

          .social-icon-btn {
            width: 44px;
            height: 44px;
            border-radius: 10px;
          }

          .social-icon-btn svg {
            width: 18px;
            height: 18px;
          }

          .profile-wrapper {
            max-width: 160px;
            margin: 0 auto;
          }

          .hero-inline-actions {
            position: absolute !important;
            bottom: 1.25rem !important;
            right: 1.25rem !important;
            margin-top: 0 !important;
            gap: 0.6rem;
            z-index: 50;
          }

          .inline-action-btn {
            padding: 0.25rem 0.55rem;
            font-size: 0.62rem;
          }

          .inline-btn-icon {
            font-size: 0.85rem;
          }

          .scroll-down-indicator {
            position: absolute !important;
            bottom: 1rem !important;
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

          .fixed-schedule-btn {
            bottom: 1.25rem;
            right: 1.25rem;
            padding: 0.38rem 0.85rem;
            font-size: 0.68rem;
          }
        }

        @media (max-width: 480px) {
          .hero-actions {
            flex-direction: column;
            gap: 0.6rem;
            margin-bottom: 1.5rem;
            width: 100%;
            max-width: 300px;
            margin-left: auto;
            margin-right: auto;
          }
          
          .btn-primary, .btn-outline {
            width: 100%;
            padding: 0.75rem 1.5rem;
            font-size: 0.9rem;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            text-align: center !important;
          }

          .fixed-schedule-btn {
            bottom: 1rem;
            right: 1rem;
            padding: 0.35rem 0.8rem;
            font-size: 0.65rem;
          }
        }
      `}</style>
    </section>
  )
}

export default Hero