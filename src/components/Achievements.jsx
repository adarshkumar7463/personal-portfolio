import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Achievements = () => {
  const [activeTab, setActiveTab] = useState('all')

  const achievements = [
    { id: 1, title: "Full Stack Web Development Certification", organization: "Apna College", date: "2024", description: "Mastered MERN stack development including React, Node.js, MongoDB, Express.js with hands-on projects.", icon: "💻", category: "Certification", verified: true },
    { id: 2, title: "Best Web Project Award", organization: "Slog Solutions", date: "2025", description: "Recognized for developing innovative web solutions with excellent performance and user experience.", icon: "🏆", category: "Award", verified: true },
    { id: 3, title: "Frontend Development Internship", organization: "CodSoft", date: "2023", description: "Completed intensive internship focusing on modern JavaScript, React, and responsive web design.", icon: "🎓", category: "Internship", verified: true },
    { id: 4, title: "Web Development Internship", organization: "InternPe", date: "2024", description: "Developed multiple client websites with focus on performance, SEO, and responsive design.", icon: "⚡", category: "Internship", verified: true },
    { id: 5, title: "JavaScript Mastery Certification", organization: "Online Platform", date: "2024", description: "Advanced JavaScript concepts including ES6+, async/await, and modern frameworks.", icon: "📜", category: "Certification", verified: true },
    { id: 6, title: "Git & GitHub Expertise", organization: "GitHub", date: "2024", description: "Version control mastery with collaborative workflows and best practices for team development.", icon: "🔗", category: "Skill", verified: true }
  ]

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'Certification', label: 'Certs' },
    { id: 'Award', label: 'Awards' },
    { id: 'Internship', label: 'Internships' },
    { id: 'Skill', label: 'Skills' },
  ]

  const stats = [
    { label: "Certifications", value: "5+", icon: "📜", color: "#6366f1" },
    { label: "Projects", value: "10+", icon: "🚀", color: "#10b981" },
    { label: "Satisfaction", value: "100%", icon: "⭐", color: "#f59e0b" },
    { label: "Years Exp", value: "1+", icon: "⏳", color: "#8b5cf6" }
  ]

  const filtered = activeTab === 'all' ? achievements : achievements.filter(a => a.category === activeTab)

  const categoryStyles = {
    Certification: { bg: 'rgba(99,102,241,.1)', color: '#818cf8' },
    Award: { bg: 'rgba(245,158,11,.1)', color: '#fbbf24' },
    Internship: { bg: 'rgba(16,185,129,.1)', color: '#34d399' },
    Skill: { bg: 'rgba(139,92,246,.1)', color: '#a78bfa' },
  }

  return (
    <section id="achievements" className="achievements-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title gradient-text">Achievements & Certifications</h2>
          <p className="section-subtitle">Professional recognition and verified accomplishments</p>
        </div>

        {/* Stats Row */}
        <div className="stats-row">
          {stats.map((s) => (
            <div key={s.label} className="stat-pill glass-card">
              <span className="stat-icon">{s.icon}</span>
              <strong style={{ color: s.color }}>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="filter-bar">
          <div className="filter-tabs glass-card">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`filter-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                <span className="tab-count">
                  {tab.id === 'all' ? achievements.length : achievements.filter(a => a.category === tab.id).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="achievements-grid">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="grid-inner"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {filtered.map((item) => {
                const style = categoryStyles[item.category] || categoryStyles.Certification
                return (
                  <div key={item.id} className="achievement-card glass-card">
                    <div className="card-top">
                      <div className="ach-icon">{item.icon}</div>
                      <div className="card-meta">
                        <span className="cat-badge" style={{ background: style.bg, color: style.color }}>
                          {item.category}
                        </span>
                        {item.verified && <span className="verified-badge">✓ Verified</span>}
                      </div>
                    </div>
                    <h3 className="ach-title">{item.title}</h3>
                    <div className="ach-org">
                      <span>🏢 {item.organization}</span>
                      <span>📅 {item.date}</span>
                    </div>
                    <p className="ach-desc">{item.description}</p>
                  </div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <style jsx>{`
        .achievements-section { }

        /* Stats Row */
        .stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .stat-pill {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: .3rem;
          padding: 0.85rem 0.75rem;
          text-align: center;
        }
        .stat-icon { font-size: 1.3rem; }
        .stat-pill strong { font-size: 1.5rem; font-weight: 800; line-height: 1; }
        .stat-pill span { font-size: .75rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: .05em; }
 
        /* Filters */
        .filter-bar {
          display: flex;
          justify-content: center;
          margin-bottom: 1.5rem;
        }
        .filter-tabs {
          display: flex;
          padding: .3rem;
          gap: .3rem;
          border-radius: 50px;
        }
        .filter-tab {
          display: flex;
          align-items: center;
          gap: .4rem;
          padding: .45rem 1rem;
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-weight: 500;
          cursor: pointer;
          border-radius: 50px;
          transition: var(--transition);
          font-family: inherit;
          font-size: .82rem;
        }
        .filter-tab:hover { color: var(--text-main); }
        .filter-tab.active {
          background: var(--primary);
          color: white;
          box-shadow: 0 4px 15px var(--primary-glow);
        }
        .tab-count {
          font-size: .68rem;
          background: rgba(255,255,255,.08);
          padding: .05rem .4rem;
          border-radius: 10px;
        }
        .filter-tab.active .tab-count { background: rgba(255,255,255,.2); }
 
        /* Grid */
        .achievements-grid { min-height: 180px; }
        .grid-inner {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }
 
        /* Card */
        .achievement-card { padding: 1.25rem; display: flex; flex-direction: column; gap: .6rem; }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }
        .ach-icon { font-size: 2rem; line-height: 1; }
        .card-meta { display: flex; gap: .5rem; align-items: center; flex-wrap: wrap; justify-content: flex-end; }

        .cat-badge {
          font-size: .7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: .04em;
          padding: .2rem .65rem;
          border-radius: 6px;
        }
        .verified-badge {
          font-size: .7rem;
          color: #10b981;
          background: rgba(16,185,129,.1);
          padding: .2rem .65rem;
          border-radius: 6px;
          font-weight: 600;
        }

        .ach-title { font-size: 1.05rem; line-height: 1.4; margin: 0; }
        .ach-org {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          font-size: .82rem;
          color: var(--text-dim);
        }
        .ach-desc {
          font-size: .88rem;
          line-height: 1.6;
          margin: 0;
          margin-top: auto;
        }

        @media (max-width: 900px) {
          .stats-row {
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            overflow-x: auto !important;
            gap: 0.4rem !important;
            margin-bottom: 1.25rem !important;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }
          .stats-row::-webkit-scrollbar {
            display: none;
          }
          .stat-pill {
            flex: 1 1 0% !important;
            min-width: 68px !important;
            padding: 0.5rem 0.25rem !important;
            gap: 0.15rem !important;
          }
          .stat-icon {
            font-size: 1rem !important;
          }
          .stat-pill strong {
            font-size: 1.15rem !important;
          }
          .stat-pill span {
            font-size: 0.56rem !important;
            letter-spacing: 0.02em !important;
            white-space: nowrap !important;
          }

          .filter-bar {
            justify-content: flex-start;
            overflow-x: auto;
            width: 100%;
            padding: 0.5rem 0.25rem;
            margin-bottom: 1.5rem;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .filter-bar::-webkit-scrollbar {
            display: none;
          }
          .filter-tabs {
            flex-wrap: nowrap !important;
            border-radius: 50px !important;
            width: max-content;
          }
          .filter-tab {
            flex-shrink: 0;
          }
        }
        @media (max-width: 600px) {
          .grid-inner { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}

export default Achievements