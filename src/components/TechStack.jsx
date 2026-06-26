import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { motion, AnimatePresence } from 'framer-motion'

const TechStack = () => {
  const { activeTech, setActiveTech } = useApp()
  const [selectedCategory, setSelectedCategory] = useState('frontend')

  const techStackData = {
    frontend: [
      {
        name: 'React',
        level: 'Expert',
        description: 'Advanced React with Hooks, Context API, and Performance Optimization',
        projects: ['E-commerce Platform', 'Task Management App', 'Weather Dashboard'],
        notes: 'Specialized in React 18 features, custom hooks, and state management'
      },
      {
        name: 'JavaScript',
        level: 'Expert',
        description: 'ES6+, Modern JavaScript, Async/Await, Functional Programming',
        projects: ['All Projects'],
        notes: 'Strong foundation in modern JavaScript patterns and best practices'
      },
      {
        name: 'TypeScript',
        level: 'Advanced',
        description: 'TypeScript for type-safe applications and better developer experience',
        projects: ['Enterprise Applications'],
        notes: 'Implementing TypeScript in large-scale applications'
      }
    ],
    backend: [
      {
        name: 'Node.js',
        level: 'Advanced',
        description: 'Server-side JavaScript, Express.js, REST APIs, Microservices',
        projects: ['E-commerce Backend', 'API Services'],
        notes: 'Building scalable backend systems with Node.js'
      },
      {
        name: 'Python',
        level: 'Intermediate',
        description: 'Django, Flask, Data Analysis, Automation Scripts',
        projects: ['Data Processing Tools'],
        notes: 'Python for backend and data-related tasks'
      }
    ],
    database: [
      {
        name: 'MySQL',
        level: 'Advanced',
        description: 'Relational Database, SQL Queries, Optimization',
        projects: ['User Management Systems'],
        notes: 'Proficient in database design and aggregation'
      },
      {
        name: 'MongoDB',
        level: 'Intermediate',
        description: 'NoSQL Database, Mongoose ODM, Database Design',
        projects: ['Full Stack Projects'],
        notes: 'Experience with document-oriented storage'
      }
    ],
    tools: [
      {
        name: 'Git',
        level: 'Expert',
        description: 'Version Control, GitHub, GitLab, CI/CD Pipelines',
        projects: ['All Projects'],
        notes: 'Proficient in Git workflows and team collaboration'
      },
      {
        name: 'Docker',
        level: 'Intermediate',
        description: 'Containerization, Docker Compose, Deployment',
        projects: ['Production Applications'],
        notes: 'Containerizing applications for deployment'
      },
      {
        name: 'AWS',
        level: 'Intermediate',
        description: 'EC2, S3, Lambda, CloudFront, Deployment',
        projects: ['Web Applications'],
        notes: 'Deploying and managing applications on AWS'
      }
    ],
    analytics: [
      {
        name: 'Power BI',
        level: 'Expert',
        description: 'Graphs, Charts, Data Visualization, Dashboards',
        projects: ['IPL Dashboard'],
        notes: 'Creating interactive dashboards and reports'
      },
      {
        name: 'Tableau',
        level: 'Intermediate',
        description: 'Data Visualization, Dashboards',
        projects: ['Analytics Projects'],
        notes: 'Creating visual insights from raw data'
      }
    ]
  }

  const categories = [
    { id: 'frontend', name: 'Frontend', icon: '🎨' },
    { id: 'backend', name: 'Backend', icon: '⚙️' },
    { id: 'database', name: 'Database', icon: '🗄️' },
    { id: 'tools', name: 'Tools', icon: '🛠️' },
    { id: 'analytics', name: 'Analytics', icon: '📊' }
  ]

  return (
    <section id="techstack" className="tech-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title gradient-text">My Tech Stack</h2>
          <p className="section-subtitle">A comprehensive toolkit of technologies I use to bring ideas to life</p>
        </div>

        <div className="tech-tabs-wrapper">
          <div className="tech-tabs glass-card">
            {categories.map(category => (
              <button
                key={category.id}
                className={`tech-tab ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="tab-icon">{category.icon}</span>
                <span className="tab-name">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="tech-grid">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="tech-items-grid"
            >
              {techStackData[selectedCategory].map((tech) => (
                <div
                  key={tech.name}
                  className={`tech-item glass-card ${activeTech === tech.name ? 'active' : ''}`}
                  onClick={() => setActiveTech(tech.name === activeTech ? null : tech.name)}
                >
                  <div className="tech-header">
                    <h3>{tech.name}</h3>
                    <span className={`tech-level-tag ${tech.level.toLowerCase()}`}>
                      {tech.level}
                    </span>
                  </div>

                  <p className="tech-desc">{tech.description}</p>

                  <div className="tech-progress-bar">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: tech.level === 'Expert' ? '90%' :
                          tech.level === 'Advanced' ? '75%' : '60%'
                      }}
                      className="progress-fill"
                    ></motion.div>
                  </div>

                  <AnimatePresence>
                    {activeTech === tech.name && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="tech-expanded-content"
                      >
                        <div className="tech-detail-section">
                          <h4>Projects</h4>
                          <div className="mini-tag-list">
                            {tech.projects.map(p => <span key={p} className="mini-tag">{p}</span>)}
                          </div>
                        </div>
                        <div className="tech-detail-section">
                          <h4>Notes</h4>
                          <p>{tech.notes}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <style jsx>{`
        .tech-section {
        }

        .tech-tabs-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .tech-tabs {
          display: flex;
          padding: 0.35rem;
          gap: 0.35rem;
          border-radius: 50px;
        }

        .tech-tab {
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

        .tech-tab:hover {
          color: var(--text-main);
          background: rgba(255,255,255,0.03);
          transform: translateY(-1px);
        }

        .tech-tab.active {
          background: var(--primary);
          color: white;
          box-shadow: 0 4px 15px var(--primary-glow);
        }

        .tech-items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }

        .tech-item {
          padding: 1.25rem;
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }

        .tech-item.active {
          border-color: var(--primary);
          background: var(--bg-card-hover);
        }

        .tech-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }

        .tech-header h3 {
          font-size: 1.15rem;
          margin: 0;
        }

        .tech-level-tag {
          font-size: 0.65rem;
          padding: 0.2rem 0.6rem;
          border-radius: 50px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .tech-level-tag.expert { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .tech-level-tag.advanced { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
        .tech-level-tag.intermediate { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }

        .tech-desc {
          font-size: 0.9rem;
          margin-bottom: 1rem;
          flex-grow: 1;
        }

        .tech-progress-bar {
          height: 6px;
          background: rgba(255,255,255,0.05);
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          border-radius: 10px;
        }

        .tech-expanded-content {
          overflow: hidden;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border);
          margin-top: 1rem;
        }

        .tech-detail-section {
          margin-bottom: 1rem;
        }

        .tech-detail-section h4 {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }

        .mini-tag-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .mini-tag {
          font-size: 0.75rem;
          padding: 0.2rem 0.6rem;
          background: rgba(255,255,255,0.05);
          border-radius: 4px;
          color: var(--text-muted);
          transition: var(--transition);
        }

        .mini-tag:hover {
          background: var(--primary-glow);
          color: var(--primary-light);
          transform: translateY(-1px);
        }

        @media (max-width: 968px) {
          .tech-tabs {
            flex-wrap: wrap;
            justify-content: center;
            border-radius: 16px;
          }
          
          .tech-tab {
            padding: 0.5rem 1rem;
            font-size: 0.9rem;
          }
        }
      `}</style>
    </section>
  )
}

export default TechStack