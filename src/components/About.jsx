import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const About = () => {
  const [activeTab, setActiveTab] = useState('journey')

  const tabs = [
    { id: 'journey', label: 'My Journey', icon: '🚀' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'resume', label: 'Overview', icon: '📋' },
  ]

  const journeyCards = [
    {
      title: "The Beginning",
      description: "Started my coding journey with HTML, CSS, and JavaScript. Built my first website and fell in love with web development.",
      year: "2024",
      level: "BEGINNER",
      color: "var(--primary)"
    },
    {
      title: "Full Stack Discovery",
      description: "Dived into React, Node.js, and databases. Built full-stack applications and learned about APIs, authentication, and deployment.",
      year: "2025",
      level: "INTERMEDIATE",
      color: "var(--secondary)"
    },
    {
      title: "Professional Growth",
      description: "Started working on real-world projects, collaborated with teams, and learned agile methodologies and best practices.",
      year: "2025-Present",
      level: "ADVANCED",
      color: "var(--accent)"
    }
  ]

  const educationCards = [
    {
      title: "Bachelor of Technology",
      subtitle: "Computer Science & Engineering",
      institution: "Uttarakhand Technical University",
      period: "2021 - 2025",
      details: "Specialized in software development, algorithms, and web technologies.",
      level: "Degree"
    },
    {
      title: "Full Stack Development",
      subtitle: "MERN Stack Certification",
      institution: "Apna College",
      period: "2024",
      details: "Comprehensive training in modern web development including React, Node.js, and MongoDB.",
      level: "Certification"
    }
  ]

  const experienceCards = [
    {
      title: "Software Developer",
      company: "Slog Solutions Pvt. Ltd.",
      period: "May 2025 - Present",
      details: "Developing web applications using React, Node.js, and Django. Collaborating with cross-functional teams to deliver high-quality software.",
      technologies: ["MERN Stack", "Django", "Vercel"],
      level: "Full-Time"
    },
    {
      title: "Frontend Developer Intern",
      company: "CodSoft",
      period: "2023",
      details: "Built responsive web applications and participated in code reviews. Gained experience with modern development workflows.",
      technologies: ["JavaScript", "CSS", "Git"],
      level: "Internship"
    }
  ]

  const renderContent = () => {
    const variants = {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -10 }
    }

    switch (activeTab) {
      case 'journey':
        return (
          <motion.div variants={variants} initial="initial" animate="animate" exit="exit" className="about-grid">
            {journeyCards.map((card, i) => (
              <div key={i} className="about-card glass-card">
                <div className="card-top">
                  <span className="card-year">{card.year}</span>
                  <span className="card-tag" style={{ background: `${card.color}20`, color: card.color }}>{card.level}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </motion.div>
        )
      case 'education':
        return (
          <motion.div variants={variants} initial="initial" animate="animate" exit="exit" className="about-grid">
            {educationCards.map((card, i) => (
              <div key={i} className="about-card glass-card">
                <div className="card-top">
                  <span className="card-year">{card.period}</span>
                  <span className="card-tag secondary">{card.level}</span>
                </div>
                <h3>{card.title}</h3>
                <h4 className="institution">{card.institution}</h4>
                <p>{card.details}</p>
              </div>
            ))}
          </motion.div>
        )
      case 'experience':
        return (
          <motion.div variants={variants} initial="initial" animate="animate" exit="exit" className="about-grid">
            {experienceCards.map((card, i) => (
              <div key={i} className="about-card glass-card">
                <div className="card-top">
                  <span className="card-year">{card.period}</span>
                  <span className="card-tag accent">{card.level}</span>
                </div>
                <h3>{card.title}</h3>
                <h4 className="company">{card.company}</h4>
                <p>{card.details}</p>
                <div className="card-footer-tags">
                  {card.technologies.map(t => <span key={t} className="mini-pill">{t}</span>)}
                </div>
              </div>
            ))}
          </motion.div>
        )
      case 'resume':
        return (
          <motion.div variants={variants} initial="initial" animate="animate" exit="exit" className="resume-overview glass-card">
            <div className="overview-header">
              <h2>Adarsh Kumar</h2>
              <p>Software Developer specializing in MERN & Django</p>
            </div>
            <div className="overview-stats">
              <div className="stat-box">
                <strong>5+</strong>
                <span>Projects</span>
              </div>
              <div className="stat-box">
                <strong>1+</strong>
                <span>Year Exp</span>
              </div>
              <div className="stat-box">
                <strong>10+</strong>
                <span>Tools</span>
              </div>
            </div>
            <div className="overview-actions">
              <a href="/adarsh_resume.pdf" download className="btn-primary">Download Full Resume</a>
            </div>
          </motion.div>
        )
      default: return null
    }
  }

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title gradient-text">About Me</h2>
          <p className="section-subtitle">My professional journey, education, and experience</p>
        </div>

        <div className="about-tabs-wrapper">
          <div className="about-tabs glass-card">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`about-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="about-content-area">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>
      </div>

      <style jsx>{`
        .about-section {
        }

        .about-tabs-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .about-tabs {
          display: flex;
          padding: 0.35rem;
          gap: 0.35rem;
          border-radius: 50px;
        }

        .about-tab {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.45rem 1.1rem;
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-weight: 500;
          font-size: 0.85rem;
          cursor: pointer;
          border-radius: 50px;
          transition: var(--transition);
        }

        .about-tab:hover { color: var(--text-main); }

        .about-tab.active {
          background: var(--primary);
          color: white;
          box-shadow: 0 4px 15px var(--primary-glow);
        }

        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.25rem;
        }

        .about-card {
          padding: 1.25rem 1.5rem;
          display: flex;
          flex-direction: column;
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }

        .card-year {
          font-size: 0.8rem;
          color: var(--text-dim);
          font-weight: 600;
        }

        .card-tag {
          font-size: 0.65rem;
          padding: 0.15rem 0.5rem;
          border-radius: 4px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .card-tag.secondary { background: rgba(45, 212, 191, 0.1); color: var(--secondary); }
        .card-tag.accent { background: rgba(244, 63, 94, 0.1); color: var(--accent); }

        .about-card h3 {
          font-size: 1.15rem;
          margin-bottom: 0.35rem;
        }

        .institution, .company {
          font-size: 0.9rem;
          color: var(--primary-light);
          margin-bottom: 0.75rem;
        }

        .about-card p {
          font-size: 0.85rem;
          line-height: 1.55;
          margin-bottom: 1.25rem;
        }

        .card-footer-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-top: auto;
        }

        .mini-pill {
          font-size: 0.72rem;
          padding: 0.15rem 0.5rem;
          background: rgba(255,255,255,0.05);
          border-radius: 50px;
          color: var(--text-muted);
        }

        .resume-overview {
          max-width: 750px;
          margin: 0 auto;
          padding: 2rem;
          text-align: center;
        }

        .overview-header h2 {
          font-size: 2.2rem;
          margin-bottom: 0.4rem;
        }

        .overview-header p {
          font-size: 1rem;
          margin-bottom: 1.75rem;
        }

        .overview-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-box {
          display: flex;
          flex-direction: column;
        }

        .stat-box strong {
          font-size: 2.2rem;
          color: var(--primary);
        }

        .stat-box span {
          font-size: 0.8rem;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        @media (max-width: 968px) {
          .about-tabs {
            flex-wrap: wrap;
            justify-content: center;
          }
          
          .about-tab {
            padding: 0.5rem 1rem;
            font-size: 0.85rem;
          }

          .overview-stats {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
      `}</style>
    </section>
  )
}

export default About