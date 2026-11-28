import { useState } from "react";
import toast from "react-hot-toast";
import { CheckCircle2, Download, FileText, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import {
  PROFILE,
  RESUME_DOWNLOAD_URL,
  RESUME_FILENAME,
  RESUME_VIEW_URL,
} from "../data/portfolioData";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending || formData.botcheck) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim() || "Portfolio Contact Inquiry";
    const trimmedMsg = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    setSending(true);
    try {
      const payload = new FormData();
      payload.append("access_key", "73e6f4ee-4874-4f03-9d4a-a78c0a5f0b2b");
      payload.append("name", trimmedName);
      payload.append("email", trimmedEmail);
      payload.append("subject", `${trimmedSubject} — ${trimmedName}`);
      payload.append("message", trimmedMsg);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      });
      const result = await res.json();

      if (res.ok && result.success) {
        setSent(true);
        setFormData({ name: "", email: "", subject: "", message: "", botcheck: "" });
        toast.success("Message sent. I will reply soon.");
      } else {
        toast.error(result?.message || "Could not send message. Please email directly.");
      }
    } catch {
      toast.error("Network error while sending. Please email krushilmodi1234@gmail.com.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24"
    >
      <div className="glass-surface rounded-3xl p-6 sm:p-10 lg:p-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Meta Left (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)] mb-2">
                Contact
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Let&apos;s work together.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] mt-3">
                Open to Data Engineering, Data Analytics, Artificial Intelligence / Machine Learning, and Software Engineering roles or research collaborations.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition"
              >
                <Mail className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <span className="font-medium text-[var(--text-primary)] break-all">
                  {PROFILE.email}
                </span>
              </a>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)]">
                <MapPin className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <span className="text-[var(--text-secondary)]">{PROFILE.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass text-xs py-2 px-4"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass text-xs py-2 px-4"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={RESUME_VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass text-xs py-2 px-4"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Resume</span>
              </a>
              <a
                href={RESUME_DOWNLOAD_URL}
                download={RESUME_FILENAME}
                className="btn-glass text-xs py-2 px-4"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Contact Form Right (7 cols) */}
          <div className="lg:col-span-7">
            <div className="editorial-panel rounded-3xl p-6 sm:p-7">
              {sent ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2
                    className="w-10 h-10 text-emerald-500 mx-auto"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    Message received
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-sm mx-auto">
                    Thank you for reaching out. I typically respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="btn-glass text-xs py-2 px-4 mt-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Honeypot anti-bot field */}
                  <input
                    type="text"
                    name="botcheck"
                    value={formData.botcheck}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Internship / Collaboration / Research inquiry"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell me about the opportunity, project, or research idea..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary w-full py-3 disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{sending ? "Sending message..." : "Send Message"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
