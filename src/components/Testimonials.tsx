"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Founder, LaunchHive",
    initials: "PS",
    gradient: "from-violet-600 to-purple-700",
    rating: 5,
    review:
      "Fluxory turned our half-baked idea into a fully working SaaS product in just 3 weeks. The design is absolutely stunning — we've had investors comment on it before even seeing the product demo. Unreal quality.",
  },
  {
    name: "Ahmed Al-Rashid",
    role: "CEO, NexaCommerce",
    initials: "AA",
    gradient: "from-blue-600 to-cyan-600",
    rating: 5,
    review:
      "We needed a custom ecommerce solution with complex inventory logic. Fluxory delivered it ahead of schedule, under budget, and the code quality is exceptional. Our conversion rate went up 28% immediately after launch.",
  },
  {
    name: "Sarah Johnson",
    role: "Head of Product, FinFlow",
    initials: "SJ",
    gradient: "from-emerald-600 to-teal-600",
    rating: 5,
    review:
      "The AI automation tool Fluxory built saved my team 40+ hours per week. Their ability to understand complex business logic and turn it into clean, working software is genuinely impressive. 10/10 would recommend.",
  },
  {
    name: "Marco De Luca",
    role: "CTO, VentureSpark",
    initials: "MD",
    gradient: "from-orange-500 to-rose-500",
    rating: 5,
    review:
      "I've worked with agencies across Europe and Asia. Fluxory stands out for their communication, speed, and most importantly — the quality of their UI. Our app's UX is the main reason users choose us over competitors.",
  },
  {
    name: "Aisha Patel",
    role: "Founder, LegalEdge",
    initials: "AP",
    gradient: "from-pink-600 to-fuchsia-700",
    rating: 5,
    review:
      "Our law firm website needed to feel trustworthy and modern at the same time. Fluxory nailed it. We've received so many compliments from clients and even other law firms asking who built it. Worth every rupee.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="star fill-current" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  };
  const next = () => {
    setDirection(1);
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -100 : 100, opacity: 0 }),
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-950/20 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-yellow-500/20 mb-5">
            <Star size={12} className="text-yellow-400 fill-current" />
            <span className="text-xs font-semibold text-yellow-400 uppercase tracking-widest">5-Star Reviews</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            Loved by <span className="gradient-text">Founders</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Don&apos;t take our word for it — hear from the founders, CEOs, and engineers who trusted us with their products.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="relative max-w-3xl mx-auto"
        >
          {/* Quote icon */}
          <div className="absolute -top-4 -left-4 w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-blue-500 flex items-center justify-center z-10 shadow-xl shadow-violet-900/50">
            <Quote size={18} className="text-white" />
          </div>

          {/* Card */}
          <div className="testimonial-card min-h-[280px] flex flex-col justify-between overflow-hidden relative">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="flex flex-col gap-6"
              >
                {/* Stars */}
                <StarRating count={testimonials[current].rating} />

                {/* Review */}
                <p className="text-base md:text-lg text-white/80 leading-relaxed italic">
                  &ldquo;{testimonials[current].review}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-2 border-t border-white/8">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[current].gradient} flex items-center justify-center text-white font-bold text-sm`}
                  >
                    {testimonials[current].initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{testimonials[current].name}</div>
                    <div className="text-xs text-white/50">{testimonials[current].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? "w-8 bg-violet-500" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-white/60 hover:text-white hover:border-violet-500/40 transition-all duration-200"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-white/60 hover:text-white hover:border-violet-500/40 transition-all duration-200"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* All Reviews Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 text-center"
        >
          <div className="flex -space-x-3">
            {testimonials.map((t) => (
              <div
                key={t.initials}
                className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-xs font-bold border-2 border-black`}
              >
                {t.initials}
              </div>
            ))}
          </div>
          <div className="text-sm text-white/50">
            <span className="text-white font-semibold">50+ happy clients</span> — all 5-star reviews
          </div>
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={16} className="star fill-current" />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
