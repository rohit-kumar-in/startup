"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, PenTool, Code2, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discovery",
    description:
      "We start with a deep-dive into your goals, target audience, and competitive landscape. No assumptions — only clarity.",
    color: "from-violet-600 to-purple-700",
    glow: "rgba(124, 58, 237, 0.4)",
  },
  {
    icon: PenTool,
    number: "02",
    title: "Design",
    description:
      "Pixel-perfect wireframes and interactive Figma prototypes. We design with user behavior in mind, then refine until it's perfect.",
    color: "from-blue-600 to-cyan-600",
    glow: "rgba(59, 130, 246, 0.4)",
  },
  {
    icon: Code2,
    number: "03",
    title: "Development",
    description:
      "Clean, scalable code written by senior engineers. Performance-optimized, accessible, and built to last. Every commit matters.",
    color: "from-emerald-600 to-teal-600",
    glow: "rgba(16, 185, 129, 0.4)",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Deployment",
    description:
      "Seamless launch with CI/CD pipelines, monitoring, and zero-downtime deployments. We handle the infrastructure so you don't have to.",
    color: "from-orange-500 to-rose-500",
    glow: "rgba(249, 115, 22, 0.4)",
  },
  {
    icon: TrendingUp,
    number: "05",
    title: "Scaling",
    description:
      "Post-launch optimization, A/B testing, SEO improvements, and feature development. We grow with you as your business scales.",
    color: "from-pink-600 to-fuchsia-700",
    glow: "rgba(236, 72, 153, 0.4)",
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="process" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0f1e]/40 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-blue-950/20 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-emerald-500/20 mb-5">
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">How We Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            A proven, transparent workflow that keeps you informed at every stage — from idea to launch and beyond.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Desktop connecting line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center text-center lg:text-center group"
              >
                {/* Connector dot on desktop */}
                <div className="relative mb-6">
                  {/* Number ring */}
                  <div
                    className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center relative`}
                    style={{ boxShadow: `0 0 32px ${step.glow}` }}
                  >
                    <step.icon size={28} className="text-white" />
                    {/* Step number */}
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-black border-2 border-white/20 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-white/70">{step.number}</span>
                    </div>
                  </div>

                  {/* Arrow on mobile */}
                  {i < steps.length - 1 && (
                    <div className="lg:hidden absolute -bottom-6 left-1/2 -translate-x-1/2 h-5 w-px bg-gradient-to-b from-white/20 to-transparent" />
                  )}
                </div>

                <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
