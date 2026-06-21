"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Code2, Layers, Search, DollarSign, Shield } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "We ship fast without cutting corners. Most projects launch in 2–4 weeks with a streamlined process.",
    color: "text-yellow-400",
    bg: "rgba(234, 179, 8, 0.1)",
    border: "rgba(234, 179, 8, 0.2)",
  },
  {
    icon: Code2,
    title: "Clean, Scalable Code",
    description: "Production-grade code that future developers will thank you for. TypeScript, tests, and documentation included.",
    color: "text-violet-400",
    bg: "rgba(124, 58, 237, 0.1)",
    border: "rgba(124, 58, 237, 0.2)",
  },
  {
    icon: Layers,
    title: "Modern UI Systems",
    description: "Design systems built to scale. Consistent components, tokens, and patterns across your entire product.",
    color: "text-blue-400",
    bg: "rgba(59, 130, 246, 0.1)",
    border: "rgba(59, 130, 246, 0.2)",
  },
  {
    icon: Search,
    title: "SEO Optimized",
    description: "Every build is optimized for Core Web Vitals, structured data, and search rankings from day one.",
    color: "text-emerald-400",
    bg: "rgba(16, 185, 129, 0.1)",
    border: "rgba(16, 185, 129, 0.2)",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description: "Premium quality without the premium agency overhead. Transparent pricing, no hidden costs.",
    color: "text-green-400",
    bg: "rgba(74, 222, 128, 0.1)",
    border: "rgba(74, 222, 128, 0.2)",
  },
  {
    icon: Shield,
    title: "Long-term Partnership",
    description: "We don't disappear after launch. We're your technical partner for growth, maintenance, and evolution.",
    color: "text-pink-400",
    bg: "rgba(236, 72, 153, 0.1)",
    border: "rgba(236, 72, 153, 0.2)",
  },
];

export default function WhyFluxory() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-violet-950/25 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-pink-500/20 mb-6">
              <span className="text-xs font-semibold text-pink-400 uppercase tracking-widest">Why Fluxory</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6 leading-tight">
              Why Leading Startups{" "}
              <span className="gradient-text">Choose Us</span>
            </h2>
            <p className="text-lg text-white/50 leading-relaxed mb-8">
              We&apos;ve built products that have raised millions, gone viral, and scaled to thousands of users. 
              Our obsession with quality and speed sets us apart from traditional agencies.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary inline-flex items-center justify-center gap-2"
                id="why-fluxory-cta"
              >
                <span className="relative z-10">Work With Us</span>
              </a>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-secondary inline-flex items-center justify-center"
              >
                See Our Work
              </a>
            </div>
          </motion.div>

          {/* Right: Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: "easeOut" }}
                className="glass-card glass-card-hover p-5 group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: feature.bg, border: `1px solid ${feature.border}` }}
                >
                  <feature.icon size={18} className={feature.color} />
                </div>
                <h3 className="text-sm font-bold text-white mb-1.5">{feature.title}</h3>
                <p className="text-xs text-white/45 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
