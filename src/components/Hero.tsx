"use client";

import { motion } from "framer-motion";
import { ArrowRight, Globe, Smartphone, Bot, ShoppingBag } from "lucide-react";

const floatingCards = [
  {
    icon: Globe,
    label: "Web Dev",
    color: "from-violet-600 to-purple-700",
    glow: "rgba(124, 58, 237, 0.4)",
    delay: 0,
    position: "top-[15%] left-[5%] lg:left-[8%]",
  },
  {
    icon: Smartphone,
    label: "Mobile Apps",
    color: "from-blue-600 to-cyan-600",
    glow: "rgba(59, 130, 246, 0.4)",
    delay: 0.5,
    position: "top-[60%] left-[3%] lg:left-[5%]",
  },
  {
    icon: Bot,
    label: "AI Tools",
    color: "from-emerald-600 to-teal-600",
    glow: "rgba(16, 185, 129, 0.4)",
    delay: 1,
    position: "top-[20%] right-[5%] lg:right-[8%]",
  },
  {
    icon: ShoppingBag,
    label: "Ecommerce",
    color: "from-orange-500 to-pink-600",
    glow: "rgba(249, 115, 22, 0.4)",
    delay: 1.5,
    position: "top-[65%] right-[3%] lg:right-[6%]",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="gradient-mesh" />

      {/* Extra glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-violet-900/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-900/15 blur-[100px] pointer-events-none" />

      {/* Floating Tech Cards */}
      {floatingCards.map((card) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: card.delay + 0.8, duration: 0.5, ease: "easeOut" }}
          className={`absolute ${card.position} hidden lg:flex`}
          style={{
            animation: `float ${5 + card.delay}s ease-in-out infinite`,
            animationDelay: `${card.delay}s`,
          }}
        >
          <div
            className="flex items-center gap-2.5 px-4 py-3 rounded-2xl glass-card"
            style={{
              boxShadow: `0 0 24px ${card.glow}, inset 0 1px 0 rgba(255,255,255,0.1)`,
              borderColor: `${card.glow}`,
            }}
          >
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center`}>
              <card.icon size={15} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-white/90 whitespace-nowrap">{card.label}</span>
          </div>
        </motion.div>
      ))}

      {/* Main Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-violet-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 glow-pulse" />
            <span className="text-sm text-white/80 font-medium">Now Accepting New Projects</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[1.05] mb-6"
        >
          We Build{" "}
          <span className="gradient-text">High-Performance</span>
          <br />
          Digital Products That{" "}
          <span className="relative inline-block">
            Scale.
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 10 Q75 2 150 8 Q225 14 298 6"
                stroke="url(#gradient)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="300" y2="0">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-white/55 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Fluxory is a modern development studio crafting websites, apps, and AI-powered systems 
          for startups and businesses that want to stand out and scale fast.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary flex items-center gap-2 text-base px-8 py-4 shine-effect group"
            id="hero-cta-primary"
          >
            <span className="relative z-10">Start a Project</span>
            <ArrowRight
              size={16}
              className="relative z-10 group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-secondary flex items-center gap-2 text-base px-8 py-4"
            id="hero-cta-secondary"
          >
            View Work
            <ArrowRight size={16} className="opacity-60" />
          </a>
        </motion.div>

        {/* Tech Stack Pills */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {["Next.js", "React", "TypeScript", "Node.js", "Python", "Figma", "Flutter", "OpenAI"].map(
            (tech) => (
              <span
                key={tech}
                className="text-xs font-medium text-white/40 px-3 py-1.5 rounded-full border border-white/8 bg-white/3 hover:border-violet-500/40 hover:text-white/70 transition-all duration-200"
              >
                {tech}
              </span>
            )
          )}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="mt-16 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1 text-white/20 hover:text-white/40 transition-colors cursor-pointer"
            onClick={() => document.querySelector("#stats")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
