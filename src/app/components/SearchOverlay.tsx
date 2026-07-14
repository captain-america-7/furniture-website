"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { useRef, useEffect } from "react";

export default function SearchOverlay({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#F8F6F3]/95 dark:bg-[#121212]/95 backdrop-blur-md z-[200] flex flex-col items-center justify-start pt-24 md:pt-40 px-6"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-8 right-8 text-[#222222] dark:text-[#F8F6F3] p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <X size={24} />
          </button>

          {/* Search container */}
          <div className="w-full max-w-3xl">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex items-center border-b border-black/10 dark:border-white/10 py-4 mb-12"
            >
              <Search className="text-[#666666] mr-4" size={28} />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search collections, furniture..."
                className="w-full bg-transparent border-none text-2xl md:text-4xl text-[#222222] dark:text-[#F8F6F3] placeholder-black/20 dark:placeholder-white/20 focus:outline-none font-serif"
              />
            </motion.div>

            {/* Popular searches */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#666666]">
                Popular Search Terms
              </h4>
              <div className="flex flex-wrap gap-3">
                {[
                  "Aurelia Lounge Chair",
                  "Linen Sectional Sofa",
                  "Walnut Dining Table",
                  "Minimalist Home Office",
                  "Terrazzo Accents",
                  "Brushed Brass",
                ].map((term, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      if (inputRef.current) inputRef.current.value = term;
                    }}
                    className="px-4 py-2 rounded-full border border-black/5 dark:border-white/5 hover:border-[#B68D5A] hover:text-[#B68D5A] text-sm text-[#666666] dark:text-neutral-400 bg-black/5 dark:bg-white/5 transition-all"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
