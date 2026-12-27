import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import emailjs from "emailjs-com";
import { useApp } from "../contexts/AppContext";

const Appointment = () => {
  const { theme } = useApp();
  const isDarkMode = theme === "dark";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const availableTimes = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
  ];

  const services = [
    "Web Development",
    "Mobile App Development",
    "UI/UX Design",
    "Technical Consultation",
    "Project Review",
    "Career Guidance",
  ];

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setFormData({
      ...formData,
      date: date ? date.toISOString().split("T")[0] : "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear validation error when user types
    if (formErrors[e.target.name]) {
      setFormErrors({
        ...formErrors,
        [e.target.name]: "",
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim() || !formData.email.includes("@")) errors.email = "Valid email is required";
    if (!formData.service) errors.service = "Please select a service";
    if (!formData.message.trim()) errors.message = "Details are required";
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    if (!formData.date || !formData.time) {
      alert("Please select a date and time slot.");
      return;
    }
    setIsSubmitting(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID_appoinment,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID_appoinment,
        {
          from_name: formData.name,
          from_email: formData.email,
          service: formData.service,
          date: formData.date,
          time: formData.time,
          message: formData.message,
          to_email: import.meta.env.VITE_ADMIN_EMAIL || import.meta.env.VITE_CONTACT_EMAIL,
        },
        import.meta.env.VITE_EMAILJS_API_KEY_appoinment
      );

      setShowSuccess(true);
      setFormData({
        name: "",
        email: "",
        service: "",
        date: "",
        time: "",
        message: "",
      });
      setFormErrors({});

      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error) {
      console.error("Error:", error);
      alert("Error submitting appointment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => setShowSuccess(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  return (
    <section id="appointment" className="appointment-section">
      {showSuccess && (
        <div className="success-popup">
          <div className="success-content">
            <div className="success-icon">✓</div>
            <div className="success-text">
              <h3>Appointment Booked!</h3>
              <p>Confirmation email sent.</p>
            </div>
            <button
              className="close-btn"
              onClick={() => setShowSuccess(false)}
            >
              ×
            </button>
          </div>
          <div className="progress-bar"></div>
        </div>
      )}

      <div className="container">
        <div className="section-header">
          <h2 className="section-title gradient-text">Book an Appointment</h2>
          <p className="section-subtitle">Schedule a consultation</p>
        </div>

        <div className="appointment-wrapper">
          {/* Main Form Wrapping Inputs and Calendar Side-by-side */}
          <form className="appointment-form glass-card" onSubmit={handleSubmit}>
            <div className="appointment-form-grid">
              {/* Left Column: Form Fields */}
              <div className="form-inputs-column">
                <div className="form-row">
                  <div className="form-group">
                    <label>Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      required
                      onChange={handleChange}
                      placeholder="Adarsh"
                      className={formErrors.name ? "input-error" : ""}
                    />
                    {formErrors.name && <span className="error-text">{formErrors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      required
                      onChange={handleChange}
                      placeholder="adarsh@example.com"
                      className={formErrors.email ? "input-error" : ""}
                    />
                    {formErrors.email && <span className="error-text">{formErrors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label>Service *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className={formErrors.service ? "input-error" : ""}
                  >
                    <option value="">Select Service</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {formErrors.service && <span className="error-text">{formErrors.service}</span>}
                </div>

                <div className="form-group">
                  <label>Details *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    required
                    onChange={handleChange}
                    rows="3"
                    placeholder="Tell me about your project..."
                    className={formErrors.message ? "input-error" : ""}
                  ></textarea>
                  {formErrors.message && <span className="error-text">{formErrors.message}</span>}
                </div>

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Scheduling...
                    </>
                  ) : "Book Appointment"}
                </button>
              </div>

              {/* Right Column: Calendar & Time Slots */}
              <div className="scheduling-column">
                <div className="calendar-group">
                  <label>Select Date *</label>
                  <div className="calendar-container">
                    <Calendar
                      onChange={handleDateChange}
                      value={selectedDate}
                      minDate={new Date()}
                      className="custom-calendar"
                    />
                  </div>
                </div>

                <div className="time-group">
                  <label>Select Time Slot *</label>
                  <div className="time-slots">
                    {availableTimes.map((time) => (
                      <button
                        key={time}
                        type="button"
                        className={`time-slot ${formData.time === time ? "selected" : ""}`}
                        onClick={() => setFormData({ ...formData, time })}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </form>

          {/* Compact Info Badges Row below the Form */}
          <div className="appointment-info-row">
            <div className="info-badge glass-card">
              <span className="badge-icon">⏰</span> 30 Min Free Call
            </div>
            <div className="info-badge glass-card">
              <span className="badge-icon">💬</span> Google Meet / Zoom
            </div>
            <div className="info-badge glass-card">
              <span className="badge-icon">📋</span> Project Plan Included
            </div>
            <div className="info-badge glass-card">
              <span className="badge-icon">⚡</span> Response in 2 Hours
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .appointment-section {
          background: var(--bg-main);
          transition: var(--transition);
        }

        /* Success Popup */
        .success-popup {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          max-width: 380px;
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          border-radius: 10px;
          padding: 0;
          box-shadow: 0 8px 25px rgba(16, 185, 129, 0.3);
          z-index: 1000;
          animation: slideDown 0.3s ease-out;
          overflow: hidden;
        }

        @keyframes slideDown {
          from {
            transform: translateX(-50%) translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
          }
        }

        .success-content {
          display: flex;
          align-items: center;
          padding: 0.8rem 1rem;
          gap: 0.6rem;
        }

        .success-icon {
          width: 28px;
          height: 28px;
          background: white;
          color: #059669;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 0.8rem;
          flex-shrink: 0;
        }

        .success-text h3 {
          margin: 0;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .success-text p {
          margin: 0.1rem 0 0 0;
          font-size: 0.7rem;
          opacity: 0.9;
        }

        .close-btn {
          background: transparent;
          border: none;
          color: white;
          font-size: 1rem;
          cursor: pointer;
          margin-left: auto;
          padding: 0;
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.7;
          transition: opacity 0.2s;
        }

        .close-btn:hover {
          opacity: 1;
        }

        .progress-bar {
          height: 2px;
          background: rgba(255, 255, 255, 0.3);
          width: 100%;
          position: relative;
          overflow: hidden;
        }

        .progress-bar::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 100%;
          background: white;
          animation: progress 5s linear forwards;
        }

        @keyframes progress {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }

        /* Layout - Wrapper & Form */
        .appointment-wrapper {
          max-width: 950px;
          margin: 0 auto;
          width: 100%;
        }

        .appointment-form {
          padding: 1.5rem;
          border-radius: 12px;
          width: 100%;
          margin-bottom: 1.5rem;
        }

        /* Grid layout for left form and right calendar */
        .appointment-form-grid {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: 2rem;
          align-items: start;
        }

        .form-inputs-column {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .scheduling-column {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 0.25rem;
        }

        .form-group {
          margin-bottom: 0.65rem;
          display: flex;
          flex-direction: column;
        }

        .form-group label,
        .calendar-group label,
        .time-group label {
          display: block;
          margin-bottom: 0.4rem;
          font-weight: 600;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--text-muted);
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          background: var(--bg-main) !important;
          border: 1.5px solid var(--border);
          color: var(--text-main) !important;
          padding: 0.6rem 0.8rem;
          border-radius: 8px;
          font-size: 0.85rem;
          transition: var(--transition);
          font-family: inherit;
        }

        .form-group select option {
          background: var(--bg-main) !important;
          color: var(--text-main) !important;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary);
          background: rgba(99, 102, 241, 0.04);
          box-shadow: 0 0 0 3px var(--primary-glow);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 80px;
          max-height: 120px;
        }

        .input-error {
          border-color: #ef4444 !important;
        }

        .error-text {
          color: #ef4444;
          font-size: 0.7rem;
          margin-top: 0.25rem;
          display: block;
        }

        /* Calendar Container wrapper */
        .calendar-container {
          border-radius: 10px;
          padding: 0.5rem;
          background: var(--bg-main);
          border: 1.5px solid var(--border);
          width: 100%;
        }

        /* Time Slots Grid */
        .time-slots {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.4rem;
        }

        .time-slot {
          padding: 0.5rem 0.35rem;
          border-radius: 6px;
          cursor: pointer;
          transition: var(--transition);
          font-size: 0.78rem;
          font-weight: 500;
          text-align: center;
          background: var(--bg-main);
          border: 1.5px solid var(--border);
          color: var(--text-main);
        }

        .time-slot:hover {
          background: var(--bg-card-hover);
          border-color: var(--border-hover);
          transform: translateY(-1px);
        }

        .time-slot.selected {
          background: var(--primary);
          border-color: var(--primary);
          color: white;
          box-shadow: 0 4px 12px var(--primary-glow);
        }

        /* Submit Button */
        .submit-btn {
          width: 100%;
          border: none;
          border-radius: 8px;
          color: white;
          font-weight: 600;
          font-size: 0.9rem;
          padding: 0.7rem 1.2rem;
          cursor: pointer;
          transition: all 0.2s ease;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          margin-top: 0.25rem;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px var(--primary-glow);
        }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .spinner {
          display: inline-block;
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 0.8s linear infinite;
          margin-right: 6px;
          vertical-align: middle;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Info badges row directly below form */
        .appointment-info-row {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1.25rem;
          margin-top: 1rem;
          flex-wrap: wrap;
          width: 100%;
        }

        .info-badge {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.8rem;
          border-radius: 30px;
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--text-muted);
        }

        .badge-icon {
          font-size: 0.85rem;
        }

        /* Responsive */
        @media (max-width: 968px) {
          .appointment-form-grid {
            gap: 1.5rem;
          }
          .appointment-info-row {
            gap: 0.75rem;
          }
        }

        @media (max-width: 768px) {
          .appointment-info-row { display: none; }
          .appointment-form-grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
          .appointment-form {
            padding: 1.25rem;
          }
        }

        @media (max-width: 480px) {
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
          .time-slots {
            grid-template-columns: repeat(2, 1fr);
          }
          .appointment-info-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.4rem;
            padding-left: 0.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Appointment;
