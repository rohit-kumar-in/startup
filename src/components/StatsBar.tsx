"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Rocket, Users, Heart, Headphones } from "lucide-react";

const stats = [
  { icon: Rocket, value: "50+", label: "Projects Delivered", color: "text-violet-400" },
  { icon: Users, value: "10+", label: "Startup Clients", color: "text-blue-400" },
  { icon: Heart, value: "99%", label: "Client Satisfaction", color: "text-pink-400" },
  { icon: Headphones, value: "24/7", label: "Support Available", color: "text-emerald-400" },
];

export default function StatsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stats" className="relative py-6 overflow-hidden" ref={ref}>
      {/* Divider gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center justify-center gap-3 py-10 px-6 bg-black/60 hover:bg-white/3 transition-all duration-300 group"
            >
              <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={20} />
              </div>
              <div className="text-center">
                <div className={`text-3xl md:text-4xl font-black ${stat.color} tabular-nums`}>
                  {stat.value}
                </div>
                <div className="text-sm text-white/50 font-medium mt-1">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
