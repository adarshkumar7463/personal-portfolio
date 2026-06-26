import React, { useState, useEffect } from 'react'
import emailjs from 'emailjs-com'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  // Preserve all original functionality
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID_contact,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID_contact,
        { from_name: formData.name, from_email: formData.email, subject: formData.subject, message: formData.message },
        import.meta.env.VITE_EMAILJS_API_KEY_contact
      )
      setShowSuccess(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      console.error('Error sending message:', error)
      alert('There was an error sending your message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => setShowSuccess(false), 5000)
      return () => clearTimeout(timer)
    }
  }, [showSuccess])

  const handleEmailClick = () => window.location.href = `mailto:${import.meta.env.VITE_CONTACT_EMAIL}?subject=Portfolio Inquiry`
  const handlePhoneClick = () => window.location.href = `tel:${import.meta.env.VITE_CONTACT_PHONE.replace(/\D/g, '')}`
  const handleWhatsAppClick = () => window.open(`https://wa.me/${import.meta.env.VITE_CONTACT_PHONE.replace(/\D/g, '')}`, '_blank', 'noopener,noreferrer')

  return (
    <section id="contact" className="contact-section">
      {/* Success Popup */}
      {showSuccess && (
        <div className="success-toast">
          <span className="toast-check">✓</span>
          <div>
            <strong>Message Sent!</strong>
            <p>I'll get back to you within 24 hours.</p>
          </div>
          <button onClick={() => setShowSuccess(false)}>✕</button>
          <div className="toast-progress" />
        </div>
      )}

      <div className="container">
        <div className="section-header">
          <h2 className="section-title gradient-text">Get In Touch</h2>
          <p className="section-subtitle">Have a project in mind? Let's discuss how I can help.</p>
        </div>

        <div className="contact-wrapper">
          {/* Form on top */}
          <form className="contact-form glass-card" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Your Name *</label>
                <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Full name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email Address *</label>
                <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="name@example.com" />
              </div>
            </div>

            <div className="field">
              <label htmlFor="subject">Subject *</label>
              <input id="subject" type="text" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Project Inquiry" />
            </div>

            <div className="field">
              <label htmlFor="message">Message *</label>
              <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows="4" required placeholder="Tell me about your project..." />
            </div>

            <button type="submit" className="submit-btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? <><span className="spinner" />Sending...</> : 'Send Message →'}
            </button>
          </form>

          {/* Simple Contact options row below the form (Send Email, Call Now, Message Now) */}
          <div className="contact-options-row">
            <button className="contact-option-btn glass-card" onClick={handleEmailClick} style={{ '--btn-color': '#6366f1' }}>
              <span className="btn-icon">✉️</span> Send Email
            </button>
            <button className="contact-option-btn glass-card" onClick={handlePhoneClick} style={{ '--btn-color': '#10b981' }}>
              <span className="btn-icon">📱</span> Call Now
            </button>
            <button className="contact-option-btn glass-card" onClick={handleWhatsAppClick} style={{ '--btn-color': '#25D366' }}>
              <span className="btn-icon">💬</span> Message Now
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-section { }

        /* Toast */
        .success-toast {
          position: fixed;
          top: 1.5rem;
          left: 50%;
          transform: translateX(-50%);
          background: #10b981;
          color: white;
          padding: 1rem 1.25rem;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          z-index: 2000;
          box-shadow: 0 10px 40px rgba(16,185,129,.35);
          animation: slideDown .3s ease;
          max-width: 420px;
          width: 90%;
          overflow: hidden;
        }
        .toast-check {
          font-size: 1.25rem;
          font-weight: 700;
          background: white;
          color: #059669;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .success-toast strong { display: block; font-size: .95rem; }
        .success-toast p { margin: 0; font-size: .8rem; opacity: .9; }
        .success-toast button {
          margin-left: auto;
          background: none;
          border: none;
          color: white;
          font-size: 1rem;
          cursor: pointer;
          opacity: .7;
          flex-shrink: 0;
        }
        .success-toast button:hover { opacity: 1; }
        .toast-progress {
          position: absolute;
          bottom: 0; left: 0;
          height: 3px;
          background: rgba(255,255,255,.4);
          width: 100%;
          animation: progress 5s linear forwards;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateX(-50%) translateY(-12px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @keyframes progress {
          from { transform: scaleX(1); transform-origin: left; }
          to   { transform: scaleX(0); transform-origin: left; }
        }

        /* Contact Layout */
        .contact-wrapper {
          max-width: 850px;
          margin: 0 auto;
          width: 100%;
        }

        .contact-form {
          padding: 1.5rem;
          border-radius: 12px;
          width: 100%;
          margin-bottom: 1.5rem;
        }

        /* Form styling */
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .field { margin-bottom: 0.75rem; }
        .field label {
          display: block;
          font-size: .75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: .05em;
          color: var(--text-muted);
          margin-bottom: .35rem;
        }
        .field input,
        .field textarea {
          width: 100%;
          background: rgba(255,255,255,.02);
          border: 1.5px solid var(--border);
          border-radius: 8px;
          color: var(--text-main);
          font-family: inherit;
          font-size: .85rem;
          padding: .6rem .8rem;
          transition: var(--transition);
          resize: vertical;
        }
        .field input:focus,
        .field textarea:focus {
          outline: none;
          border-color: var(--primary);
          background: rgba(99,102,241,.04);
          box-shadow: 0 0 0 3px var(--primary-glow);
        }
        .field input::placeholder,
        .field textarea::placeholder { color: var(--text-dim); }

        .submit-btn {
          width: 100%;
          margin-top: .25rem;
          border-radius: 8px;
          font-size: 0.9rem;
          padding: 0.7rem;
          font-weight: 600;
        }
        .spinner {
          display: inline-block;
          width: 14px; height: 14px;
          border: 2px solid rgba(255,255,255,.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin .8s linear infinite;
          margin-right: 6px;
          vertical-align: middle;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* Contact options row below the form */
        .contact-options-row {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1.5rem;
          margin-top: 1rem;
          flex-wrap: wrap;
          width: 100%;
        }

        .contact-option-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: 30px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          color: var(--text-main);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
          font-family: inherit;
        }

        .contact-option-btn:hover {
          border-color: var(--btn-color);
          background: var(--bg-card-hover);
          transform: translateY(-2px);
          box-shadow: var(--shadow-hover);
        }

        .btn-icon {
          font-size: 0.95rem;
        }

        @media (max-width: 600px) {
          .contact-form { padding: 1.25rem; }
          .contact-options-row {
            flex-direction: row;
            flex-wrap: nowrap;
            overflow-x: auto;
            justify-content: flex-start;
            gap: 0.5rem;
            padding: 0.5rem 0.25rem;
            width: 100%;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .contact-options-row::-webkit-scrollbar {
            display: none;
          }
          .contact-option-btn {
            flex-shrink: 0;
            font-size: 0.75rem;
            padding: 0.45rem 0.85rem;
          }
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>
    </section>
  )
}

export default Contact