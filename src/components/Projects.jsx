import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const Projects = () => {
  const [currentProject, setCurrentProject] = useState(0)

  const projects = [
    {
      id: 1,
      title: "Farm-Flow",
      description: "A full-stack e-commerce solution for Vendors and consumers to buy and sell their produce with real-time inventory and payment processing.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Node.js", "MongoDB", "Cloudinary", "Bcrypt", "JWT", "Razorpay", "Google Auth", "Express", "Redux"],
      liveUrl: "https://farmflow.slogsolutions.com/",
      githubUrl: "https://github.com/adarshkumar7463/farm-flow",
      features: ["Real-time inventory management", "Secure payment processing", "Admin dashboard", "User authentication", "Order tracking"],
      status: "Completed"
    },
    {
      id: 2,
      title: "Evaluation-System",
      description: "A Centralized system for agniveers evaluations and selection process with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image: "/api/placeholder/600/400",
      technologies: ["Django", "SQLite3", "Django Rest Framework", "Bootstrap"],
      liveUrl: "#",
      githubUrl: "https://github.com/adarshkumar7463/army-evaluation-portal",
      features: ["Role Based Access Control", "Offline-support", "Real-time-updates", "Agniveer Evaluation", "Team Management", "User Authentication", "File Download", "Generate reports in PDF, DOCX, XLSX"],
      status: "Live"
    },
    {
      id: 3,
      title: "LLM-Vanguard-AI",
      description: "A cutting-edge AI-powered application that leverages large language models to provide intelligent and automated assessments for various use cases.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Node.js", "Express", "Ollama", "RAG", "Llama 3", "Chroma DB", "Vector DB", "PDF Generation"],
      liveUrl: "#",
      githubUrl: "https://github.com/Slog-Solutions/lms-vanguard-ai",
      features: ["Offline-support", "RAG", "AI-powered assessments", "Language Translation", "Documents summarization", "Generate reports in PDF, DOCX, XLSX"],
      status: "Completed"
    },
    {
      id: 4,
      title: "QR-Pass-gen",
      description: "A website for generating QR pass for visitors and have an admin side to manage the visitors and the passes.",
      image: "/api/placeholder/600/400",
      technologies: ["Django", "Bootstrap"],
      liveUrl: "https://pass-manager-56o0.onrender.com/admin-panel/",
      githubUrl: "https://github.com/Slog-Solutions/QR-Pass-Manager",
      features: ["QR Code Generation", "Pass Management", "Visitor Tracking", "User Authentication", "Passes Validation"],
      status: "Completed"
    }
  ]

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length)
  }

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title gradient-text">Featured Projects</h2>
          <p className="section-subtitle">A showcase of my recent work and technical expertise</p>
        </div>

        <div className="projects-container">
          <div className="projects-nav desktop-only">
            <button className="nav-arrow" onClick={prevProject}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18L9 12L15 6" />
              </svg>
            </button>
            <button className="nav-arrow" onClick={nextProject}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18L15 12L9 6" />
              </svg>
            </button>
          </div>

          <div className="project-display-window">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="project-main-card glass-card"
              >
                <div className="project-visual">
                  <div className="project-img-placeholder">
                    <span className="project-num">0{currentProject + 1}</span>
                    <div className="project-status-tag">{projects[currentProject].status}</div>
                  </div>
                  <div className="project-links-overlay">
                    <a href={projects[currentProject].liveUrl} className="btn-primary btn-sm">Live Demo</a>
                    <a href={projects[currentProject].githubUrl} className="btn-outline btn-sm">GitHub</a>
                  </div>
                </div>

                <div className="project-info">
                  <h3 className="project-name">{projects[currentProject].title}</h3>
                  <p className="project-desc">{projects[currentProject].description}</p>

                  <div className="project-details">
                    <div className="detail-group">
                      <h4>Key Features</h4>
                      <div className="tag-list">
                        {projects[currentProject].features.map((f, i) => (
                          <span key={i} className="tag-pill">{f}</span>
                        ))}
                      </div>
                    </div>

                    <div className="detail-group">
                      <h4>Stack</h4>
                      <div className="tag-list">
                        {projects[currentProject].technologies.map((t, i) => (
                          <span key={i} className="tag-pill tech">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="projects-pagination">
            {projects.map((_, i) => (
              <button
                key={i}
                className={`page-dot ${i === currentProject ? 'active' : ''}`}
                onClick={() => setCurrentProject(i)}
              />
            ))}
          </div>
        </div>

        <div className="projects-footer">
          <Link to="/projects" className="btn-outline">View All Projects</Link>
        </div>
      </div>

      <style jsx>{`
        .projects-section {
          position: relative;
        }

        .projects-container {
          position: relative;
          margin-bottom: 3rem;
        }

        .projects-nav {
          position: absolute;
          top: 50%;
          left: -60px;
          right: -60px;
          display: flex;
          justify-content: space-between;
          transform: translateY(-50%);
          z-index: 10;
        }

        .nav-arrow {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: var(--bg-card);
          border: 1px solid var(--border);
          color: var(--text-main);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }

        .nav-arrow:hover {
          background: var(--primary);
          border-color: var(--primary);
          transform: scale(1.1);
        }

        .project-main-card {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          padding: 1.5rem;
          min-height: 420px;
        }

        .project-visual {
          position: relative;
          border-radius: var(--radius-md);
          overflow: hidden;
          background: rgba(255,255,255,0.01);
          border: 1px solid var(--border);
          aspect-ratio: 1.4;
        }

        .project-img-placeholder {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(45, 212, 191, 0.05) 100%);
        }

        .project-num {
          font-size: clamp(5rem, 12vw, 8rem);
          font-weight: 800;
          opacity: 0.12;
          background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .project-status-tag {
          position: absolute;
          top: 1rem;
          right: 1rem;
          padding: 0.25rem 0.75rem;
          background: var(--primary);
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .project-links-overlay {
          position: absolute;
          inset: 0;
          background: rgba(10, 10, 12, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          opacity: 0;
          transition: var(--transition);
        }

        .project-visual:hover .project-links-overlay {
          opacity: 1;
        }

        .project-info {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .project-name {
          font-size: 1.8rem;
          margin-bottom: 0.5rem;
        }

        .project-desc {
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        .detail-group {
          margin-bottom: 1rem;
        }

        .detail-group h4 {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.5rem;
        }

        .tag-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tag-pill {
          padding: 0.4rem 0.8rem;
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border);
          border-radius: 50px;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .tag-pill.tech {
          border-color: rgba(99, 102, 241, 0.3);
          color: var(--primary-light);
        }

        .projects-pagination {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          margin-top: 2rem;
        }

        .page-dot {
          width: 40px;
          height: 4px;
          background: var(--border);
          border: none;
          border-radius: 2px;
          cursor: pointer;
          transition: var(--transition);
        }

        .page-dot.active {
          background: var(--primary);
          width: 60px;
        }

        .projects-footer {
          text-align: center;
        }

        .btn-sm {
          padding: 0.6rem 1.25rem;
          font-size: 0.9rem;
        }

        @media (max-width: 968px) {
          .projects-nav {
            display: none;
          }
          
          .project-main-card {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 1.5rem;
          }

          .project-visual {
            height: auto;
            aspect-ratio: 1.5;
            width: 100%;
          }

          .project-name {
            font-size: 1.75rem;
          }
        }
      `}</style>
    </section>
  )
}

export default Projects