import React, { useState } from "react";
import {
  Mail,
  Linkedin,
  Github,
  Send,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
  CheckCircle,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

// ==================== CONTACT DETAILS ====================

const EMAIL = "chaurasiaavneesh1@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/avneesh-chaurasia/";
const GITHUB = "https://github.com/AvneeshChaurasia";
const FORMSPREE_URL = "https://formspree.io/f/xkgvypkn";

// ==================== CONTACT COMPONENT ====================
const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus("idle");
  };

  const [errorMessage, setErrorMessage] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === "sending") return;

    setErrorMessage("");

    if (FORMSPREE_URL.includes("YOUR_FORM_ID")) {
      setErrorMessage("Formspree endpoint is not configured.");
      setStatus("error");
      return;
    }

    const formData = new FormData(e.currentTarget);

    setStatus("sending");

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        const message =
          data.errors?.map((err) => err.message).join(", ") ||
          `Submission failed: HTTP ${response.status}`;

        throw new Error(message);
      }

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setStatus("success");
    } catch (error) {
      console.error("Contact form error:", error);

      setErrorMessage(
        error.message || "Unable to send your message."
      );

      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        {/* ==================== SECTION HEADING ==================== */}

        <div className="contact-heading">
          <div className="contact-eyebrow">
            <Sparkles size={16} />
            CONTACT
          </div>

          <h2>
            Let's <span>Connect</span>
          </h2>

          <p>
            Have an opportunity, project idea or collaboration
            in mind? I'd love to hear from you.
          </p>
        </div>

        <div className="contact-layout">

          {/* ==================== CONTACT INFORMATION ==================== */}

          <div className="contact-info">
            <div className="contact-main-icon">
              <MessageCircle size={30} />
            </div>

            <h3>Get in Touch</h3>

            <p>
              I'm interested in AI/ML internships, innovative
              projects, research and technology collaborations.
            </p>

            <div className="contact-availability">
              <span className="contact-pulse" />
              Open to opportunities
            </div>

            <div className="contact-links">

              {/* Email */}

              <a href={`mailto:${EMAIL}`}>
                <span className="contact-link-icon">
                  <Mail size={21} />
                </span>

                <span>
                  <small>Email</small>
                  <strong>Send me an email</strong>
                </span>

                <ArrowUpRight size={17} />
              </a>

              {/* LinkedIn */}

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-link-icon">
                  <Linkedin size={21} />
                </span>

                <span>
                  <small>LinkedIn</small>
                  <strong>Connect professionally</strong>
                </span>

                <ArrowUpRight size={17} />
              </a>

              {/* GitHub */}

              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-link-icon">
                  <Github size={21} />
                </span>

                <span>
                  <small>GitHub</small>
                  <strong>Explore my repositories</strong>
                </span>

                <ArrowUpRight size={17} />
              </a>

            </div>
          </div>

          {/* ==================== CONTACT FORM ==================== */}

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >
            <h3>Send a Message</h3>

            <div className="contact-input-row">

              {/* Full Name */}

              <label>
                Full Name

                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  disabled={status === "sending"}
                  required
                />
              </label>

              {/* Email Address */}

              <label>
                Email Address

                <input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  disabled={status === "sending"}
                  required
                />
              </label>

            </div>

            {/* Subject */}

            <label>
              Subject

              <input
                type="text"
                name="subject"
                placeholder="Internship, collaboration, etc."
                value={form.subject}
                onChange={handleChange}
                disabled={status === "sending"}
                required
              />
            </label>

            {/* Message */}

            <label>
              Message

              <textarea
                name="message"
                rows={6}
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                disabled={status === "sending"}
                required
              />
            </label>

            {/* Submit Button */}

            <button
              type="submit"
              className="contact-submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? (
                <>
                  Sending...
                  <LoaderCircle
                    size={18}
                    className="contact-spinner"
                  />
                </>
              ) : (
                <>
                  Send Message
                  <Send size={18} />
                </>
              )}
            </button>

            {/* Success Message */}

            {status === "success" && (
              <div
                className="contact-feedback success"
                role="status"
              >
                <CheckCircle size={20} />

                <span>
                  Message sent successfully! I'll get back
                  to you soon.
                </span>
              </div>
            )}

            {/* Error Message */}
            {status === "error" && (
              <div className="contact-feedback error" role="alert">
                <AlertCircle size={20} />
                <span>
                  Unable to send your message. Please try
                  again or contact me directly by email.
                </span>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* ==================== CONTACT CSS ==================== */}

      <style>{`
        .contact-section {
          padding: 100px 24px;
          background:
            radial-gradient(
              circle at 10% 20%,
              rgba(147, 197, 253, .3),
              transparent 35%
            ),
            linear-gradient(135deg, #f8fbff, #eaf3ff);
          scroll-margin-top: 80px;
        }

        .contact-container {
          max-width: 1150px;
          margin: 0 auto;
        }

        /* Section Heading */

        .contact-heading {
          text-align: center;
          max-width: 650px;
          margin: 0 auto 50px;
        }

        .contact-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 18px;
          border: 1px solid #bfdbfe;
          border-radius: 50px;
          background: #e8f1ff;
          color: #2563eb;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .contact-heading h2 {
          font-size: clamp(36px, 5vw, 58px);
          color: #102a56;
          font-weight: 800;
          letter-spacing: -2px;
          margin: 18px 0;
          line-height: 1.15;
        }

        .contact-heading h2 span {
          color: #2563eb;
        }

        .contact-heading p {
          color: #526582;
          font-size: 16px;
          line-height: 1.8;
        }

        /* Main Layout */

        .contact-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
          gap: 26px;
          align-items: stretch;
        }

        .contact-info,
        .contact-form {
          border-radius: 24px;
          padding: 32px;
          box-sizing: border-box;
        }

        /* Contact Information Card */

        .contact-info {
          background: linear-gradient(
            145deg,
            #102a56,
            #1d4ed8
          );
          color: white;
          box-shadow: 0 12px 30px rgba(37, 99, 235, .15);
        }

        .contact-main-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          border-radius: 18px;
          background: rgba(255, 255, 255, .15);
          margin-bottom: 22px;
        }

        .contact-info h3,
        .contact-form h3 {
          font-size: 26px;
          font-weight: 700;
          margin: 0 0 14px;
        }

        .contact-info p {
          color: #dbeafe;
          line-height: 1.75;
          font-size: 15px;
        }

        /* Availability */

        .contact-availability {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 14px;
          border-radius: 50px;
          background: rgba(255, 255, 255, .12);
          font-size: 13px;
          margin: 10px 0 22px;
        }

        .contact-pulse {
          width: 9px;
          height: 9px;
          background: #86efac;
          border-radius: 50%;
          box-shadow: 0 0 0 4px rgba(134, 239, 172, .18);
          animation: contactPulse 2s infinite;
        }

        @keyframes contactPulse {
          0%, 100% {
            box-shadow: 0 0 0 4px rgba(134, 239, 172, .18);
          }

          50% {
            box-shadow: 0 0 0 7px rgba(134, 239, 172, .08);
          }
        }

        /* Social Links */

        .contact-links {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .contact-links a {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 14px;
          background: rgba(255, 255, 255, .09);
          border: 1px solid rgba(255, 255, 255, .15);
          border-radius: 14px;
          color: white;
          text-decoration: none;
          transition: background .25s, transform .25s;
        }

        .contact-links a:hover {
          background: rgba(255, 255, 255, .18);
          transform: translateX(4px);
        }

        .contact-link-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          background: rgba(255, 255, 255, .12);
          border-radius: 12px;
        }

        .contact-links small,
        .contact-links strong {
          display: block;
        }

        .contact-links small {
          color: #bfdbfe;
          font-size: 12px;
          margin-bottom: 3px;
        }

        .contact-links strong {
          font-size: 14px;
          font-weight: 600;
        }

        .contact-links a > svg:last-child {
          margin-left: auto;
          flex-shrink: 0;
        }

        /* Contact Form */

        .contact-form {
          background: rgba(255, 255, 255, .95);
          border: 1px solid #d5e4fa;
          box-shadow: 0 8px 26px rgba(37, 99, 235, .06);
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .contact-form h3 {
          color: #102a56;
          margin-bottom: 4px;
        }

        .contact-input-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .contact-form label {
          display: flex;
          flex-direction: column;
          gap: 8px;
          color: #102a56;
          font-size: 14px;
          font-weight: 600;
          min-width: 0;
        }

        .contact-form input,
        .contact-form textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 13px 15px;
          border: 1px solid #cbdcf5;
          border-radius: 12px;
          background: #f8fbff;
          color: #102a56;
          font: inherit;
          font-weight: 400;
          outline: none;
          transition:
            border-color .2s,
            box-shadow .2s;
        }

        .contact-form input::placeholder,
        .contact-form textarea::placeholder {
          color: #8192aa;
        }

        .contact-form textarea {
          resize: vertical;
          min-height: 130px;
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, .12);
        }

        .contact-form input:disabled,
        .contact-form textarea:disabled {
          opacity: .7;
          cursor: not-allowed;
        }

        /* Submit Button */

        .contact-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 15px 22px;
          border: none;
          border-radius: 12px;
          background: #2563eb;
          color: white;
          font: inherit;
          font-weight: 600;
          cursor: pointer;
          transition:
            background .25s,
            transform .25s,
            box-shadow .25s;
        }

        .contact-submit:hover:not(:disabled) {
          background: #1d4ed8;
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(37, 99, 235, .25);
        }

        .contact-submit:disabled {
          opacity: .7;
          cursor: not-allowed;
        }

        .contact-spinner {
          animation: contactSpin 1s linear infinite;
        }

        @keyframes contactSpin {
          to {
            transform: rotate(360deg);
          }
        }

        /* Success and Error Feedback */

        .contact-feedback {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px 15px;
          border-radius: 12px;
          font-size: 14px;
          line-height: 1.5;
        }

        .contact-feedback svg {
          flex-shrink: 0;
        }

        .contact-feedback.success {
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          color: #047857;
        }

        .contact-feedback.error {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
        }

        /* Tablet Responsive */

        @media (max-width: 850px) {
          .contact-layout {
            grid-template-columns: 1fr;
          }
        }

        /* Mobile Responsive */

        @media (max-width: 550px) {
          .contact-section {
            padding: 75px 16px;
          }

          .contact-info,
          .contact-form {
            padding: 22px;
          }

          .contact-input-row {
            grid-template-columns: 1fr;
          }

          .contact-heading {
            margin-bottom: 32px;
          }

          .contact-layout {
            gap: 20px;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .contact-links a,
          .contact-submit {
            transition: none;
          }

          .contact-pulse,
          .contact-spinner {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;