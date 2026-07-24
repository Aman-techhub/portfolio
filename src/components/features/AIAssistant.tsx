"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, Minimize2 } from "lucide-react";
import { SITE_CONFIG, PROJECTS, ACHIEVEMENTS } from "@/lib/constants";

type Message = { role: "user" | "bot"; text: string };

const RESPONSES: Record<string, string> = {
  hello: "Hey! 👋 I'm Aman's portfolio assistant. Ask me about his projects, skills, or how to hire him!",
  hi: "Hi there! I can help you learn about Aman, his work, or how to get in touch. What would you like to know?",
  skills: "Aman is proficient in React, Next.js, TypeScript, Three.js, Python, Node.js, and more! He specializes in building immersive UIs and full-stack apps.",
  projects: `Aman has built ${PROJECTS.length} featured projects including NeuralDash (AI analytics), AetherUI (component library), and Orbitron (Awwwards SOTD). Check the Projects section for details!`,
  hackathon: `Aman has won ${ACHIEVEMENTS.filter(a => a.id.includes("sih") || a.id.includes("hack")).length > 0 ? "multiple" : "several"} hackathons including Smart India Hackathon (national winner) and HackMIT (runner-up). He has 6 podium finishes!`,
  experience: "Aman has interned at tech companies, working on React frontends and Node.js backends. He reduced API latency by 40% at one of his internships!",
  contact: `You can reach Aman at ${SITE_CONFIG.email} or through the contact form below. He typically responds within 24 hours!`,
  hire: `Aman is open to SDE internships, full-time roles, freelance projects, and hackathon collaborations. Email him at ${SITE_CONFIG.email}!`,
  resume: "You can download Aman's resume using the Download CV button in the hero section, or press ⌘K and type 'resume'!",
  github: `Check out Aman's GitHub at ${SITE_CONFIG.github} — he has 2.3k+ stars and 1.2k+ commits!`,
  threejs: "Aman loves Three.js and WebGL! His project Orbitron (a 3D solar system explorer) won Awwwards Site of the Day using React Three Fiber and custom GLSL shaders.",
  default: "That's a great question! I'd suggest reaching out to Aman directly at " + SITE_CONFIG.email + " for a detailed conversation. Is there something specific about his skills or projects I can help with?",
};

function getResponse(message: string): string {
  const lower = message.toLowerCase();
  for (const [key, response] of Object.entries(RESPONSES)) {
    if (key !== "default" && lower.includes(key)) return response;
  }
  return RESPONSES.default;
}

const SUGGESTIONS = [
  "What skills does Aman have?",
  "Tell me about his projects",
  "Has he won hackathons?",
  "How can I hire him?",
];

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hey! 👋 I'm Aman's AI assistant. Ask me anything about his work, skills, or how to collaborate!" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { role: "bot", text: getResponse(text) }]);
    }, 800 + Math.random() * 600);
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-[300] w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
        style={{
          background: "linear-gradient(135deg, var(--accent), var(--blue))",
          boxShadow: "0 0 30px var(--accent-glow)",
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        animate={{ boxShadow: open ? "0 0 50px var(--accent-glow)" : "0 0 30px var(--accent-glow)" }}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={22} color="white" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle size={22} color="white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        {!open && (
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{ border: "2px solid var(--accent)" }}
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-6 z-[300] w-80 sm:w-96 glass-heavy rounded-2xl overflow-hidden flex flex-col"
            style={{ maxHeight: "480px", boxShadow: "0 0 50px var(--accent-glow)" }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 px-4 py-3.5 border-b"
              style={{ borderColor: "var(--border-base)", background: "rgba(123,92,250,0.08)" }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-sm"
                style={{ background: "linear-gradient(135deg, var(--accent), var(--blue))" }}
              >
                <Bot size={16} color="white" />
              </div>
              <div>
                <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Portfolio Assistant</div>
                <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--success)" }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                  Online
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="ml-auto" style={{ color: "var(--text-muted)" }}>
                <Minimize2 size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className="max-w-[80%] px-3 py-2.5 rounded-2xl text-sm leading-relaxed"
                    style={{
                      background: msg.role === "user"
                        ? "linear-gradient(135deg, var(--accent), var(--blue))"
                        : "var(--bg-raised)",
                      color: "var(--text-primary)",
                      borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                      border: msg.role === "bot" ? "1px solid var(--border-base)" : "none",
                    }}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5 items-center"
                    style={{ background: "var(--bg-raised)", border: "1px solid var(--border-base)" }}>
                    {[0, 1, 2].map((i) => (
                      <motion.div key={i} className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "var(--accent)" }}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Suggestions */}
              {messages.length === 1 && (
                <div className="flex flex-col gap-1.5 mt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="text-left text-xs px-3 py-2 rounded-xl border transition-all"
                      style={{
                        color: "var(--text-secondary)",
                        borderColor: "var(--border-faint)",
                        background: "var(--accent-subtle)",
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t flex gap-2" style={{ borderColor: "var(--border-base)" }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Ask me anything..."
                className="flex-1 px-3 py-2 rounded-xl text-sm outline-none"
                style={{
                  background: "var(--bg-raised)",
                  border: "1px solid var(--border-base)",
                  color: "var(--text-primary)",
                }}
              />
              <motion.button
                onClick={() => sendMessage(input)}
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "var(--accent)" }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Send size={15} color="white" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
