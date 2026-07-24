"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Mail, MapPin, Clock, Copy, Check } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/ui/SocialIcons";
import { SITE_CONFIG } from "@/lib/constants";
import MagneticButton from "@/components/ui/MagneticButton";

function SocialLink({ href, icon: Icon, label, handle }: {
  href: string; icon: any; label: string; handle: string;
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
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1500);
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
          className="text-center mb-16"
        >
          <div className="section-label justify-center mb-4">Contact</div>
          <h2 className="font-bold text-gradient" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Let's Build Something
          </h2>
          <p className="mt-4 max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>
            Open for internships, full-time roles, freelance projects, and technical collabs.
            Let's make something memorable.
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
            className="relative group cursor-pointer flex items-center gap-4"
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

        <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {sent ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="card p-8 text-center h-full flex flex-col items-center justify-center gap-4"
              >
                <div className="text-5xl">🚀</div>
                <h3 className="text-xl font-bold text-gradient">Message sent!</h3>
                <p style={{ color: "var(--text-secondary)" }}>
                  I'll get back to you within 24 hours.
                </p>
                <button
                  className="btn-ghost text-sm px-5 py-2 mt-2"
                  onClick={() => { setSent(false); setFormData({ name: "", email: "", message: "" }); }}
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="card p-6 flex flex-col gap-4">
                <h3 className="font-semibold text-lg mb-2" style={{ color: "var(--text-primary)" }}>
                  Send a message
                </h3>

                {[
                  { id: "name",    label: "Your Name",    type: "text",  placeholder: "Rahul Sharma" },
                  { id: "email",   label: "Your Email",   type: "email", placeholder: "you@example.com" },
                ].map(({ id, label, type, placeholder }) => (
                  <div key={id}>
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                      {label}
                    </label>
                    <input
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
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Message
                  </label>
                  <textarea
                    required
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

                <motion.button
                  type="submit"
                  className="btn-primary flex items-center justify-center gap-2 mt-2"
                  disabled={sending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {sending ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Right side — socials + info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4"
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
