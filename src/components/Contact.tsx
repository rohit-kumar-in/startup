"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, MessageCircle, Mail, ArrowRight, CheckCircle2 } from "lucide-react";

const projectTypes = [
  "Web Development",
  "Mobile App",
  "Ecommerce",
  "UI/UX Design",
  "AI Automation",
  "SaaS Product",
  "Other",
];

const budgetRanges = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,000",
  "$7,000 – $15,000",
  "$15,000+",
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/10 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-violet-900/15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-violet-500/20 mb-5">
            <span className="text-xs font-semibold text-violet-400 uppercase tracking-widest">Get In Touch</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            Let&apos;s Build Something{" "}
            <span className="gradient-text">Powerful</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Tell us about your project and we&apos;ll get back to you within 24 hours with a free consultation and estimate.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-3">Start a Conversation</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                We respond to every inquiry within 24 hours. No sales pressure — just a genuine conversation about 
                how we can help you build something great.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-4">
              <a
                href="https://wa.me/91XXXXXXXXXX?text=Hi%20Fluxory%2C%20I%20want%20to%20discuss%20a%20project"
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp"
                className="flex items-center gap-4 p-4 glass-card glass-card-hover group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500/25 transition-colors">
                  <MessageCircle size={20} className="text-emerald-400" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">WhatsApp</div>
                  <div className="text-xs text-white/50">Chat with us directly</div>
                </div>
                <ArrowRight size={16} className="text-white/30 group-hover:text-white/60 group-hover:translate-x-1 transition-all" />
              </a>

              <a
                href="mailto:hello@fluxory.dev"
                id="contact-email"
                className="flex items-center gap-4 p-4 glass-card glass-card-hover group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/25 transition-colors">
                  <Mail size={20} className="text-blue-400" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">Email Us</div>
                  <div className="text-xs text-white/50">hello@fluxory.dev</div>
                </div>
                <ArrowRight size={16} className="text-white/30 group-hover:text-white/60 group-hover:translate-x-1 transition-all" />
              </a>
            </div>

            {/* Response time badge */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/8 border border-emerald-500/20">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 glow-pulse flex-shrink-0" />
              <span className="text-sm text-emerald-300 font-medium">We typically respond within 2–4 hours</span>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="glass-card p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={32} className="text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Message Sent! 🎉</h3>
                <p className="text-white/60 mb-6">
                  Thanks for reaching out! We&apos;ll review your project details and get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-secondary text-sm px-6 py-3"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Smith"
                      className="form-input"
                      id="contact-name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@company.com"
                      className="form-input"
                      id="contact-email-input"
                    />
                  </div>
                </div>

                {/* Project Type + Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                      Project Type *
                    </label>
                    <select
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      required
                      className="form-input"
                      id="contact-project-type"
                    >
                      <option value="">Select type...</option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t} className="bg-[#0a0f1e] text-white">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="form-input"
                      id="contact-budget"
                    >
                      <option value="">Select budget...</option>
                      {budgetRanges.map((b) => (
                        <option key={b} value={b} className="bg-[#0a0f1e] text-white">
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Describe your project, goals, timeline, and any specific requirements..."
                    className="form-input resize-none"
                    id="contact-message"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                  id="contact-submit"
                >
                  <span className="relative z-10">
                    {loading ? "Sending..." : "Send Message"}
                  </span>
                  {!loading && <Send size={16} className="relative z-10" />}
                  {loading && (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin relative z-10" />
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
