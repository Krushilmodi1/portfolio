import { useRef, useState } from "react";
import toast from "react-hot-toast";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  RotateCcw,
  Send,
} from "lucide-react";
import {
  PROFILE,
  RESUME_DOWNLOAD_URL,
  RESUME_FILENAME,
  RESUME_VIEW_URL,
} from "../data/portfolioData";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeHeaderText(val) {
  return String(val || "").replace(/[\r\n]+/g, " ").trim();
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    botcheck: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const lastSubmitTsRef = useRef(0);
  const lastPayloadHashRef = useRef("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (submitError) setSubmitError("");
  };

  const validateForm = () => {
    const errs = {};
    const name = sanitizeHeaderText(formData.name);
    const email = sanitizeHeaderText(formData.email);
    const message = formData.message.trim();

    if (name.length < 2 || name.length > 100) {
      errs.name = "Please enter your full name (2–100 characters).";
    }
    if (!EMAIL_RE.test(email) || email.length > 160) {
      errs.email = "Please enter a valid email address.";
    }
    if (message.length < 5 || message.length > 4000) {
      errs.message = "Please enter a brief message (at least 5 characters).";
    }
    return errs;
  };

  const submitForm = async () => {
    if (sending) return;

    // Silent honeypot discard for automated bots
    if (formData.botcheck) return;

    const errs = validateForm();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      toast.error("Please check the highlighted contact fields.");
      return;
    }

    const cleanName = sanitizeHeaderText(formData.name);
    const cleanEmail = sanitizeHeaderText(formData.email);
    const cleanCompany = sanitizeHeaderText(formData.company).slice(0, 120);
    const cleanSubject = sanitizeHeaderText(formData.subject).slice(0, 140) || "Portfolio Inquiry";
    const cleanMsg = formData.message.trim();

    // Prevent rapid duplicate submissions on double-clicks / retries
    const now = Date.now();
    const signature = `${cleanName}|${cleanEmail}|${cleanSubject}|${cleanMsg}`;
    if (now - lastSubmitTsRef.current < 8000 && signature === lastPayloadHashRef.current) {
      toast("Your previous submission is already being processed.");
      return;
    }

    setSending(true);
    setSubmitError("");

    try {
      const payload = new FormData();
      payload.append("access_key", "73e6f4ee-4874-4f03-9d4a-a78c0a5f0b2b");
      payload.append("from_name", `${cleanName}${cleanCompany ? ` (${cleanCompany})` : ""}`);
      payload.append("replyto", cleanEmail);
      payload.append("name", cleanName);
      payload.append("email", cleanEmail);
      if (cleanCompany) payload.append("company", cleanCompany);
      payload.append("subject", `${cleanSubject} — ${cleanName}`);
      payload.append("message", cleanCompany ? `Company: ${cleanCompany}\n\n${cleanMsg}` : cleanMsg);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
      });

      const result = await res.json().catch(() => null);
      if (!res.ok || result?.success !== true) {
        throw new Error(result?.message || "Form submission was not accepted.");
      }

      // Non-blocking mirror into Netlify Forms dashboard when available
      try {
        const netlifyBody = new URLSearchParams({
          "form-name": "portfolio-contact",
          name: cleanName,
          email: cleanEmail,
          company: cleanCompany,
          subject: cleanSubject,
          message: cleanMsg,
        });
        fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: netlifyBody.toString(),
        }).catch(() => {});
      } catch {
        // Optional secondary copy ignored safely
      }

      lastSubmitTsRef.current = now;
      lastPayloadHashRef.current = signature;
      setSent(true);
      setFormData({ name: "", email: "", company: "", subject: "", message: "", botcheck: "" });
      setFieldErrors({});
      toast.success("Thank you for reaching out! Your message has been submitted successfully.");
    } catch {
      const failureText =
        "Your message could not be sent. Please try again or contact me directly by email.";
      setSubmitError(failureText);
      toast.error(failureText);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitForm();
  };

  return (
    <section
      id="contact"
      className="reveal max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24"
    >
      <div className="glass-surface rounded-[28px] p-6 sm:p-10 lg:p-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details Left */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)] mb-2">
                Contact
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Let&apos;s Connect
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] mt-3">
                I&apos;m open to opportunities in Data Engineering, Data Analytics, Data Science, Artificial Intelligence and Machine Learning. Whether you have a job opportunity, a project idea or simply want to connect, I&apos;d love to hear from you.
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

            <div className="flex flex-wrap gap-2 pt-1">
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

          {/* Contact Form Right */}
          <div className="lg:col-span-7">
            <div className="editorial-panel rounded-3xl p-6 sm:p-7">
              {sent ? (
                <div className="py-12 text-center space-y-3" role="status" aria-live="polite">
                  <CheckCircle2
                    className="w-10 h-10 text-emerald-500 mx-auto"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    Message submitted
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                    Thank you for reaching out! Your message has been submitted successfully.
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
                        Full Name <span className="text-rose-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        aria-invalid={Boolean(fieldErrors.name)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition"
                      />
                      {fieldErrors.name && (
                        <p className="text-[11px] text-rose-500 mt-1">{fieldErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
                      >
                        Email Address <span className="text-rose-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        aria-invalid={Boolean(fieldErrors.email)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition"
                      />
                      {fieldErrors.email && (
                        <p className="text-[11px] text-rose-500 mt-1">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
                      >
                        Company Name <span className="text-[var(--text-muted)] font-normal">(optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Organization or team"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition"
                      />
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
                        placeholder="Role / Internship / Research inquiry"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
                    >
                      Message <span className="text-rose-500" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      aria-invalid={Boolean(fieldErrors.message)}
                      placeholder="Share details about a role, analytics project, or question..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] outline-none transition resize-y"
                    />
                    {fieldErrors.message && (
                      <p className="text-[11px] text-rose-500 mt-1">{fieldErrors.message}</p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-2xl p-3.5 bg-rose-500/10 border border-rose-500/30 flex flex-wrap items-center justify-between gap-2 text-xs text-rose-600 dark:text-rose-300"
                    >
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                      <button
                        type="button"
                        onClick={submitForm}
                        disabled={sending}
                        className="inline-flex items-center gap-1 font-semibold underline hover:opacity-80"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Retry</span>
                      </button>
                    </div>
                  )}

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
