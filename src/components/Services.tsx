"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, Smartphone, ShoppingBag, Palette, Bot, LayoutDashboard } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Blazing-fast, SEO-optimized websites built with Next.js, React, and modern web standards. From landing pages to complex web applications.",
    tags: ["Next.js", "React", "TypeScript"],
    gradient: "from-violet-600 to-purple-800",
    glow: "rgba(124, 58, 237, 0.35)",
    borderGlow: "rgba(124, 58, 237, 0.5)",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Cross-platform and native mobile applications for iOS and Android. Smooth, performant, and beautifully designed for real users.",
    tags: ["Flutter", "React Native", "Swift"],
    gradient: "from-blue-600 to-cyan-700",
    glow: "rgba(59, 130, 246, 0.35)",
    borderGlow: "rgba(59, 130, 246, 0.5)",
  },
  {
    icon: ShoppingBag,
    title: "Ecommerce Solutions",
    description:
      "High-converting online stores built with Shopify, WooCommerce, or custom platforms. Built to maximize your sales and growth.",
    tags: ["Shopify", "WooCommerce", "Stripe"],
    gradient: "from-orange-500 to-rose-600",
    glow: "rgba(249, 115, 22, 0.35)",
    borderGlow: "rgba(249, 115, 22, 0.5)",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Research-driven, user-centered design systems. From wireframes to polished Figma prototypes that developers love to implement.",
    tags: ["Figma", "Design System", "Prototyping"],
    gradient: "from-pink-600 to-fuchsia-700",
    glow: "rgba(236, 72, 153, 0.35)",
    borderGlow: "rgba(236, 72, 153, 0.5)",
  },
  {
    icon: Bot,
    title: "AI Automation",
    description:
      "Custom AI tools and automation workflows that save your team hundreds of hours. Powered by OpenAI, Anthropic, and LangChain.",
    tags: ["OpenAI", "LangChain", "Python"],
    gradient: "from-emerald-600 to-teal-700",
    glow: "rgba(16, 185, 129, 0.35)",
    borderGlow: "rgba(16, 185, 129, 0.5)",
  },
  {
    icon: LayoutDashboard,
    title: "SaaS Development",
    description:
      "End-to-end SaaS product development with auth, billing, dashboards, and scalable architecture. From MVP to production.",
    tags: ["SaaS", "Auth", "Stripe Billing"],
    gradient: "from-indigo-600 to-violet-700",
    glow: "rgba(99, 102, 241, 0.35)",
    borderGlow: "rgba(99, 102, 241, 0.5)",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-950/30 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-violet-500/20 mb-5">
            <span className="text-xs font-semibold text-violet-400 uppercase tracking-widest">What We Do</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            Services Built for{" "}
            <span className="gradient-text">Modern Businesses</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            We don&apos;t just write code — we craft digital experiences that drive growth, 
            delight users, and help businesses scale.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="glass-card glass-card-hover p-7 group relative overflow-hidden cursor-default"
            >
              {/* Hover glow blob */}
              <div
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: service.glow }}
              />

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 group-hover:shadow-lg transition-all duration-300`}
                style={{ boxShadow: `0 8px 24px ${service.glow}` }}
              >
                <service.icon size={22} className="text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-white mb-3">{service.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed mb-5">{service.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full border font-medium text-white/60"
                    style={{ borderColor: `${service.borderGlow}`, backgroundColor: `${service.glow}20` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
