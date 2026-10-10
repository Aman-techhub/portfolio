"use client";
import { useRef, useState } from "react";
import type { ComponentType } from "react";
import { motion, useInView } from "framer-motion";
import { Send, MapPin, Clock, Copy, Check } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/ui/SocialIcons";
import { SITE_CONFIG } from "@/lib/constants";

function SocialLink({ href, icon: Icon, label, handle }: {
  href: string; icon: ComponentType<{ size?: number }>; label: string; handle: string;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 p-4 card group"
      whileHover={{ x: 6 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
        style={{ background: "var(--accent-subtle)", color: "var(--accent)" }}
      >
        <Icon size={18} />
      </div>
      <div>
        <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{label}</div>
        <div className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{handle}</div>
      </div>
      <motion.div
        className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ color: "var(--accent)" }}
      >
        →
      </motion.div>
    </motion.a>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "opening" | "error">("idle");

  const copyEmail = () => {
    navigator.clipboard.writeText(SITE_CONFIG.email)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => setCopied(false));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    if (!formData.name.trim() || !emailIsValid || !formData.message.trim()) {
      setFormStatus("error");
      return;
    }

    setIsSubmitting(true);
    setFormStatus("opening");
    const subject = encodeURIComponent(formData.subject.trim() || `Portfolio message from ${formData.name.trim()}`);
    const body = encodeURIComponent(`From: ${formData.name.trim()} <${formData.email.trim()}>\n\n${formData.message.trim()}`);
    window.setTimeout(() => {
      window.location.assign(`mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`);
      setIsSubmitting(false);
    }, 250);
  };

  const socials = [
    { href: SITE_CONFIG.github,   icon: Github,   label: "GitHub",   handle: "@Aman-techhub" },
    { href: SITE_CONFIG.linkedin, icon: Linkedin,  label: "LinkedIn", handle: "in/aman-kumar-chauhan" },
    { href: SITE_CONFIG.twitter,  icon: Twitter,   label: "X (Twitter)", handle: "@aman_chauhan05" },
  ];

  return (
    <section id="contact" className="section-pad relative overflow-hidden" style={{ background: "var(--bg-surface)" }}>
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(123,92,250,0.10) 0%, transparent 70%)" }} />

      <div className="container" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="contact-header text-center mb-16"
        >
          <div className="section-label justify-center mb-4">Contact</div>
          <h2 className="font-bold text-gradient" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Let&apos;s Build Something Meaningful
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-center" style={{ color: "var(--text-secondary)" }}>
            I&apos;m open to software engineering internships, full-stack development opportunities,
            and collaborations on useful AI-powered products. If you think my work could be a fit,
            I&apos;d be glad to connect.
          </p>
        </motion.div>

        {/* Big email */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="flex flex-col items-center mb-16"
        >
          <motion.div
            className="contact-email relative group cursor-pointer flex items-center justify-center gap-4"
            onClick={copyEmail}
            whileHover={{ scale: 1.02 }}
          >
            <span
              className="font-bold text-gradient"
              style={{ fontSize: "clamp(1.2rem, 4vw, 2.5rem)", letterSpacing: "-0.02em" }}
            >
              {SITE_CONFIG.email}
            </span>
            <motion.div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "var(--accent-subtle)", color: copied ? "var(--success)" : "var(--accent)" }}
              whileHover={{ scale: 1.1 }}
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </motion.div>
          </motion.div>
          <p className="mt-2 text-xs font-mono" style={{ color: "var(--text-muted)" }}>
            {copied ? "Copied to clipboard! ✓" : "Click to copy"}
          </p>
        </motion.div>

        <div className="contact-grid grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto items-stretch">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <form onSubmit={handleSubmit}             className="card p-6 flex h-full flex-col gap-4" noValidate>
                <h3 className="font-semibold text-lg mb-2" style={{ color: "var(--text-primary)" }}>
                  Send a message
                </h3>

                {[
                  { id: "name",    label: "Your Name",    type: "text",  placeholder: "Rahul Sharma" },
                  { id: "email",   label: "Your Email",   type: "email", placeholder: "you@example.com" },
                ].map(({ id, label, type, placeholder }) => (
                  <div key={id}>
                    <label htmlFor={id} className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                      {label}
                    </label>
                    <input
                      id={id}
                      type={type}
                      required
                      placeholder={placeholder}
                      value={formData[id as keyof typeof formData]}
                      onChange={(e) => setFormData({ ...formData, [id]: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none"
                      style={{
                        background: "rgba(123,92,250,0.05)",
                        border: "1px solid var(--border-base)",
                        color: "var(--text-primary)",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border-base)")}
                      aria-invalid={formStatus === "error" && id === "email"}
                    />
                  </div>
                ))}

                <div>
                  <label htmlFor="subject" className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Subject <span style={{ color: "var(--text-muted)" }}>(optional)</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Internship opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none"
                    style={{
                      background: "rgba(123,92,250,0.05)",
                      border: "1px solid var(--border-base)",
                      color: "var(--text-primary)",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border-base)")}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Message
                  </label>
                  <textarea
                    required
                    id="message"
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none resize-none"
                    style={{
                      background: "rgba(123,92,250,0.05)",
                      border: "1px solid var(--border-base)",
                      color: "var(--text-primary)",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border-base)")}
                  />
                </div>

                <p
                  role="status"
                  aria-live="polite"
                  className="text-xs leading-relaxed"
                  style={{ color: formStatus === "error" ? "var(--error, #f87171)" : "var(--text-muted)" }}
                >
                  {formStatus === "error"
                    ? "Please enter your name, a valid email address, and a message."
                    : formStatus === "opening"
                      ? "Opening your email app with this message. It has not been sent yet."
                      : "This opens a pre-filled email draft in your email application."}
                </p>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary flex items-center justify-center gap-2 mt-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send size={16} />
                  {isSubmitting ? "Opening Email App..." : "Open Email Draft"}
                </motion.button>
              </form>
          </motion.div>

          {/* Right side — socials + info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="contact-side flex flex-col gap-4"
          >
            {/* Status */}
            <div className="card p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(16,185,129,0.1)", color: "var(--success)" }}>
                <Clock size={18} />
              </div>
              <div>
                <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                  Currently Available
                </div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Response time: within 24 hours
                </div>
              </div>
              <div className="ml-auto badge-available text-xs">Open</div>
            </div>

            {/* Location */}
            <div className="card p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "var(--accent-subtle)", color: "var(--accent)" }}>
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                  {SITE_CONFIG.location}
                </div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                  Open to remote globally
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="flex flex-col gap-3">
              {socials.map((s) => (
                <SocialLink key={s.label} {...s} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
