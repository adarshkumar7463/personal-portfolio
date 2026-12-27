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
              <span className="btn-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg></span> Send Email
            </button>
            <button className="contact-option-btn glass-card" onClick={handlePhoneClick} style={{ '--btn-color': '#10b981' }}>
              <span className="btn-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.19 2.45.56 3.57a1 1 0 0 1-.25 1.02z"/></svg></span> Call Now
            </button>
            <button className="contact-option-btn glass-card" onClick={handleWhatsAppClick} style={{ '--btn-color': '#25D366' }}>
              <span className="btn-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.97L.05 24l6.26-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.18-3.49-8.42ZM12.08 21.8h-.01a9.87 9.87 0 0 1-5.03-1.37l-.36-.22-3.73.98 1-3.64-.24-.38a9.88 9.88 0 0 1-1.52-5.24c0-5.46 4.45-9.9 9.9-9.9a9.83 9.83 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.9-9.91 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/></svg></span> Message Now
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

        @media (max-width: 767px) { .contact-options-row { display: none; } }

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
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--btn-color);
        }
        .btn-icon svg { display: block; width: 18px; height: 18px; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

        @media (max-width: 600px) {
          .contact-form { padding: 1.25rem; }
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
