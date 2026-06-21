"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "LegalEdge — Law Firm Website",
    description: "Complete brand identity and website for a top-tier law firm. Built for trust and conversions.",
    image: "/portfolio-lawfirm.png",
    tags: ["Next.js", "UI/UX", "SEO"],
    category: "Web Design",
    color: "from-amber-500/20 to-orange-500/10",
    border: "border-amber-500/20",
  },
  {
    title: "Analytix — SaaS Dashboard",
    description: "Full-featured SaaS analytics platform with real-time charts, role-based auth, and Stripe billing.",
    image: "/portfolio-saas.png",
    tags: ["React", "Node.js", "Stripe"],
    category: "SaaS Product",
    color: "from-violet-500/20 to-purple-500/10",
    border: "border-violet-500/20",
  },
  {
    title: "LaunchKit — Startup Landing",
    description: "High-conversion landing page for a SaaS startup. Achieved 42% signup rate with targeted copy.",
    image: "/portfolio-startup.png",
    tags: ["Next.js", "Framer Motion", "CRO"],
    category: "Landing Page",
    color: "from-blue-500/20 to-cyan-500/10",
    border: "border-blue-500/20",
  },
  {
    title: "LuxCart — Premium Ecommerce",
    description: "High-end fashion ecommerce store with custom product configurator and AR try-on integration.",
    image: "/portfolio-ecommerce.png",
    tags: ["Shopify", "React", "AR"],
    category: "Ecommerce",
    color: "from-rose-500/20 to-pink-500/10",
    border: "border-rose-500/20",
  },
  {
    title: "FinFlow — Mobile Banking App",
    description: "Cross-platform fintech app with biometric auth, expense tracking, and instant transfers.",
    image: "/portfolio-mobile.png",
    tags: ["Flutter", "Firebase", "UI/UX"],
    category: "Mobile App",
    color: "from-emerald-500/20 to-teal-500/10",
    border: "border-emerald-500/20",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="work" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-blue-500/20 mb-5">
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">Our Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Real products built for real businesses. Every pixel intentional, every line of code optimized.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              variants={cardVariants}
              className={`glass-card overflow-hidden group cursor-pointer ${
                i === 1 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-gradient-to-br from-white/3 to-white/0">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full bg-gradient-to-r ${project.color} border ${project.border} text-white/90 backdrop-blur-sm`}>
                    {project.category}
                  </span>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <ArrowUpRight size={18} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed mb-4">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-white/50 bg-white/3">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <div className="flex items-center gap-1.5 text-xs font-semibold text-violet-400 group-hover:text-violet-300 transition-colors">
                  View Case Study
                  <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
