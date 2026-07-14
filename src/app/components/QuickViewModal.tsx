"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Heart, Shield, RotateCcw } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export interface ProductData {
  id: string;
  name: string;
  price: number;
  description: string;
  material: string;
  dimensions: string;
  image: string;
}

export default function QuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
}: {
  product: ProductData | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (p: ProductData) => void;
}) {
  const [isFavorite, setIsFavorite] = useState(false);

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-sm z-[250]"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 30, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl bg-[#F8F6F3] dark:bg-[#181818] z-[251] shadow-2xl rounded-3xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-[#222222] dark:text-[#F8F6F3] p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-all z-10"
            >
              <X size={20} />
            </button>

            {/* Left: Product Image */}
            <div className="w-full md:w-1/2 bg-[#F2EEE8] relative min-h-[300px] md:min-h-[500px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Right: Details Panel */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#B68D5A] font-bold">
                  Bestseller
                </span>
                <h3 className="text-3xl font-serif text-[#222222] dark:text-[#F8F6F3] mt-2 mb-3">
                  {product.name}
                </h3>
                <span className="text-xl font-medium text-[#B68D5A] block mb-6">
                  ${product.price.toLocaleString()}
                </span>
                
                <p className="text-sm text-[#666666] dark:text-neutral-300 leading-relaxed mb-6 font-sans">
                  {product.description}
                </p>

                {/* Specs */}
                <div className="border-t border-black/5 dark:border-white/5 py-4 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#666666]">Material</span>
                    <span className="text-[#222222] dark:text-[#F8F6F3] font-medium">{product.material}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#666666]">Dimensions</span>
                    <span className="text-[#222222] dark:text-[#F8F6F3] font-medium">{product.dimensions}</span>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="border-t border-b border-black/5 dark:border-white/5 py-4 my-6 flex justify-around text-neutral-500">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-semibold">
                    <Shield size={14} className="text-[#B68D5A]" />
                    <span>10 Year Warranty</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-semibold">
                    <RotateCcw size={14} className="text-[#B68D5A]" />
                    <span>30-Day Return</span>
                  </div>
                </div>
              </div>

              {/* Buying CTA */}
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="flex-1 bg-[#181818] dark:bg-[#F8F6F3] text-[#F8F6F3] dark:text-[#181818] hover:bg-[#B68D5A] dark:hover:bg-[#B68D5A] hover:text-[#F8F6F3] dark:hover:text-[#F8F6F3] py-4 rounded-full flex items-center justify-center gap-2 group transition-all duration-300 font-sans tracking-widest text-xs uppercase"
                >
                  <ShoppingBag size={14} />
                  Add to Cart
                </button>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`px-4 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center transition-all ${
                    isFavorite 
                      ? "bg-red-50 dark:bg-red-950/20 border-red-200 text-red-500" 
                      : "hover:bg-black/5 dark:hover:bg-white/5 text-neutral-400"
                  }`}
                >
                  <Heart size={18} className={isFavorite ? "fill-red-500" : ""} />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
