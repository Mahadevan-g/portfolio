import { useState } from "react"
import { SectionHeader, SectionContainer } from "@/components/ui"
import { Mail, Linkedin, Github, Send, CheckCircle } from "lucide-react"
import { contactMessage, socialLinks } from "@/data/content"

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const validate = () => {
    const e = {}
    if (!formData.name.trim()) e.name = "Name is required"
    if (!formData.email.trim()) e.email = "Email is required"
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) e.email = "Invalid email"
    if (!formData.message.trim()) e.message = "Message is required"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setStatus("success")
    setTimeout(() => setStatus(null), 5000)
  }

  const ICON_MAP = {
    Github,
    Linkedin,
    Mail,
  }

  return (
    <section id="contact" className="contact-section">
      <SectionHeader
        title="Get in Touch"
        subtitle={contactMessage}
      />

      <div className="contact-container">
        <div className="contact-links">
          {socialLinks.map(({ href, label, icon }) => {
            const Comp = ICON_MAP[icon]
            return (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="contact-link cursor-interact"
              >
                <div className="contact-link-icon">
                  <Comp className="w-5 h-5" />
                </div>
                <div>
                  <p className="contact-link-label">{label}</p>
                  <p className="contact-link-value" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {label === "Email" ? "mahadevan.g.tp@gmail.com" : label === "LinkedIn" ? "linkedin.com/in/mahadevan-g288a4b258" : "github.com/Mahadevan-g"}
                  </p>
                </div>
              </a>
            )
          })}
        </div>

        <div className="contact-form-card">
          <h3>Send a message</h3>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form-field">
              <label className="contact-form-label">Name</label>
              <input
                type="text"
                className="contact-form-input"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                aria-invalid={!!errors.name}
              />
              {errors.name && <p className="contact-form-error">{errors.name}</p>}
            </div>
            <div className="contact-form-field">
              <label className="contact-form-label">Email</label>
              <input
                type="email"
                className="contact-form-input"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="contact-form-error">{errors.email}</p>}
            </div>
            <div className="contact-form-field">
              <label className="contact-form-label">Message</label>
              <textarea
                rows="5"
                className="contact-form-input contact-form-textarea"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                aria-invalid={!!errors.message}
              />
              {errors.message && <p className="contact-form-error">{errors.message}</p>}
            </div>
            <button
              type="submit"
              disabled={status === "success"}
              className="contact-form-btn cursor-interact"
            >
              {status === "success" ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Message sent!
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
