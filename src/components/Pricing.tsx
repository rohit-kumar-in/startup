"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$1,499",
    period: "project",
    description: "Perfect for startups and small businesses launching their first product.",
    features: [
      "5-page responsive website",
      "Next.js + TypeScript stack",
      "Mobile-first design",
      "Basic SEO setup",
      "Contact form integration",
      "2 weeks delivery",
      "1 month support",
    ],
    cta: "Get Started",
    featured: false,
    gradient: "from-white/5 to-white/2",
    border: "border-white/8",
  },
  {
    name: "Growth",
    price: "$3,999",
    period: "project",
    description: "For growing companies that need a full-featured product with everything.",
    features: [
      "10+ page custom web app",
      "Full design system",
      "Auth + Dashboard",
      "API integrations",
      "Advanced SEO + Analytics",
      "CMS integration",
      "3 weeks delivery",
      "3 months support",
    ],
    cta: "Most Popular — Start Now",
    featured: true,
    gradient: "from-violet-600/20 to-blue-600/15",
    border: "border-violet-500/40",
    badge: "Most Popular",
  },
  {
    name: "Premium",
    price: "$7,999+",
    period: "project",
    description: "Full-scale digital product development for funded startups and enterprises.",
    features: [
      "Custom SaaS or mobile app",
      "AI/automation integrations",
      "Stripe billing + subscriptions",
      "Performance optimization",
      "Custom design system",
      "Dedicated project manager",
      "6 months support",
      "Priority 24/7 support",
    ],
    cta: "Let's Talk",
    featured: false,
    gradient: "from-white/5 to-white/2",
    border: "border-white/8",
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-violet-950/30 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-violet-500/20 mb-5">
            <span className="text-xs font-semibold text-violet-400 uppercase tracking-widest">Transparent Pricing</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            Invest in <span className="gradient-text">Your Growth</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Premium quality at honest prices. Every plan includes our full attention, clean code, and ongoing support.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-2xl p-8 flex flex-col border bg-gradient-to-br ${plan.gradient} ${plan.border} ${
                plan.featured ? "pricing-card-featured scale-[1.02] md:scale-105 shadow-2xl" : ""
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-blue-500 text-xs font-bold text-white shadow-lg shadow-violet-900/50">
                    <Zap size={11} />
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-2">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-3">
                  <span className="text-4xl md:text-5xl font-black text-white">{plan.price}</span>
                  <span className="text-white/40 mb-1.5 text-sm">/{plan.period}</span>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">{plan.description}</p>
              </div>

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
                      plan.featured ? "bg-violet-500/30" : "bg-white/10"
                    }`}>
                      <Check size={10} className={plan.featured ? "text-violet-300" : "text-white/60"} />
                    </div>
                    <span className="text-sm text-white/65">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                id={`pricing-cta-${plan.name.toLowerCase()}`}
                className={`w-full text-center py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  plan.featured
                    ? "btn-primary relative"
                    : "btn-secondary"
                }`}
              >
                <span className="relative z-10">{plan.cta}</span>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center text-sm text-white/30 mt-10"
        >
          All prices are estimates. Final quote after discovery call. Need something custom?{" "}
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="text-violet-400 hover:text-violet-300 underline transition-colors"
          >
            Let&apos;s talk
          </button>
        </motion.p>
      </div>
    </section>
  );
}
