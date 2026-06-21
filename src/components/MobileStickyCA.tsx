"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function MobileStickyCA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mobile-sticky-cta"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base shadow-2xl shadow-violet-900/60"
            id="mobile-sticky-cta"
          >
            <MessageCircle size={18} className="relative z-10" />
            <span className="relative z-10">Start Your Project</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
