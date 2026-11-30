import { useState } from "react"
import { SectionHeader, SectionContainer, GlassCard } from "@/components/ui"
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

  return (
    <SectionContainer id="contact">
      <SectionHeader
        title="Get in Touch"
        subtitle={contactMessage}
      />

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-8">
          <div className="space-y-6">
            {[
              {
                icon: Mail,
                label: "Email",
                value: "mahadevan.g.tp@gmail.com",
                href: "mailto:mahadevan.g.tp@gmail.com",
              },
              {
                icon: Linkedin,
                label: "LinkedIn",
                value: "linkedin.com/in/mahadevan-g288a4b258",
                href: "https://linkedin.com/in/mahadevan-g288a4b258",
              },
              {
                icon: Github,
                label: "GitHub",
                value: "github.com/Mahadevan-g",
                href: "https://github.com/Mahadevan-g",
              },
            ].map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 px-6 py-4 rounded-xl border border-gray-100 bg-white transition-all duration-300 hover:border-accent hover:text-accent hover:shadow-[0_0_20px_rgba(37,99,235,0.1)] cursor-interact"
              >
                <div className="w-11 h-11 rounded-lg bg-gray-50 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                    {label}
                  </p>
                  <p className="font-medium text-gray-900 truncate">{value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <GlassCard className="p-8 md:p-10">
            <h3 className="text-lg font-heading font-bold text-gray-900 mb-6">
              Send a message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-mono font-bold text-gray-400 mb-2 uppercase tracking-wider">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full px-5 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500 font-mono">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-gray-400 mb-2 uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-5 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="mt-1 text-xs text-red-500 font-mono">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-xs font-mono font-bold text-gray-400 mb-2 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  rows="5"
                  className="w-full px-5 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  aria-invalid={!!errors.message}
                />
                {errors.message && <p className="mt-1 text-xs text-red-500 font-mono">{errors.message}</p>}
              </div>
              <button
                type="submit"
                disabled={status === "success"}
                className="w-full py-4 rounded-xl bg-accent text-white font-semibold text-base tracking-tight transition-all duration-300 hover:bg-accent-hover hover:shadow-[0_0_25px_rgba(37,99,235,0.4)] disabled:opacity-60 disabled:cursor-not-allowed cursor-interact"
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
          </GlassCard>
        </div>
      </div>
    </SectionContainer>
  )
}
