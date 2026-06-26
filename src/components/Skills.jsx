import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  const skills = [
    { name: 'React / Next.js', level: 95, category: 'Frontend' },
    { name: 'JavaScript / TypeScript', level: 90, category: 'Frontend' },
    { name: 'CSS / SCSS / Tailwind', level: 92, category: 'Frontend' },
    { name: 'Node.js / Express', level: 85, category: 'Backend' },
    { name: 'Python / Django', level: 75, category: 'Backend' },
    { name: 'MongoDB / PostgreSQL', level: 80, category: 'Backend' },
    { name: 'AWS / Deployment', level: 70, category: 'DevOps' },
    { name: 'Git / GitHub', level: 88, category: 'DevOps' },
    { name: 'Docker', level: 65, category: 'DevOps' },
    { name: 'UI/UX Design', level: 78, category: 'Design' }
  ]

  const categories = [...new Set(skills.map(s => s.category))]

  const categoryColors = {
    Frontend: { from: '#6366f1', to: '#818cf8' },
    Backend: { from: '#10b981', to: '#34d399' },
    DevOps: { from: '#f59e0b', to: '#fbbf24' },
    Design: { from: '#ec4899', to: '#f472b6' }
  }

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title gradient-text">Skills & Expertise</h2>
          <p className="section-subtitle">My technical proficiency across different domains</p>
        </div>

        <div className="skills-layout">
          {categories.map((category) => {
            const colors = categoryColors[category] || { from: '#6366f1', to: '#818cf8' }
            const catSkills = skills.filter(s => s.category === category)
            return (
              <div key={category} className="skill-group glass-card">
                <h3 className="group-title" style={{ color: colors.from }}>{category}</h3>
                <div className="skill-list">
                  {catSkills.map((skill) => (
                    <div key={skill.name} className="skill-row">
                      <div className="skill-label">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-pct" style={{ color: colors.from }}>{skill.level}%</span>
                      </div>
                      <div className="skill-track">
                        <motion.div
                          className="skill-fill"
                          style={{ background: `linear-gradient(90deg, ${colors.from}, ${colors.to})` }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <style jsx>{`
        .skills-section {
        }
        @media (max-width: 968px) {
          .skills-section {
            display: none !important;
          }
        }

        .skills-layout {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 1.25rem;
        }

        .skill-group {
          padding: 1.25rem 1.75rem;
        }

        .group-title {
          font-size: 0.9rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--border);
        }

        .skill-list {
          display: flex;
          flex-direction: column;
          gap: 0.95rem;
        }

        .skill-row {}

        .skill-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.35rem;
        }

        .skill-name {
          font-size: 0.9rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .skill-pct {
          font-size: 0.8rem;
          font-weight: 700;
        }

        .skill-track {
          height: 6px;
          background: var(--border);
          border-radius: 10px;
          overflow: hidden;
        }

        .skill-fill {
          height: 100%;
          border-radius: 10px;
        }

        @media (max-width: 768px) {
          .skills-layout {
            grid-template-columns: 1fr;
          }

          .skill-group {
            padding: 1.25rem 1.5rem;
          }
        }
      `}</style>
    </section>
  )
}

export default Skills