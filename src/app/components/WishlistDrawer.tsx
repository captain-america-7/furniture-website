"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ShoppingBag } from "lucide-react";
import Image from "next/image";

interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  items = [
    {
      id: "aurelia-chair",
      name: "The Aurelia Lounge Chair",
      price: 2450,
      image: "/images/aurelia_chair.png",
    },
  ],
  onRemove,
  onAddToCart,
}: {
  isOpen: boolean;
  onClose: () => void;
  items?: WishlistItem[];
  onRemove?: (id: string) => void;
  onAddToCart?: (item: WishlistItem) => void;
}) {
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
            className="fixed inset-0 bg-black/35 backdrop-blur-sm z-[200]"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 250 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#F8F6F3] dark:bg-[#181818] z-[201] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-black/5 dark:border-white/5">
              <div className="flex items-center gap-2">
                <Heart className="text-[#B68D5A] fill-[#B68D5A]" size={20} />
                <div>
                  <h3 className="text-xl font-serif font-medium text-[#222222] dark:text-[#F8F6F3]">Your Wishlist</h3>
                  <p className="text-xs text-[#666666] tracking-wide mt-1">
                    {items.length} {items.length === 1 ? "item" : "items"} saved
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-[#222222] dark:text-[#F8F6F3] p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Wishlist Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="text-neutral-400 font-serif">Your wishlist is empty.</p>
                  <button
                    onClick={onClose}
                    className="text-xs uppercase tracking-[0.25em] text-[#B68D5A] border-b border-[#B68D5A] pb-1 hover:text-[#9e7545] hover:border-[#9e7545] transition-all"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 pb-6 border-b border-black/5 dark:border-white/5 last:border-0">
                    <div className="relative w-20 h-20 bg-[#F2EEE8] rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="text-sm font-medium font-serif text-[#222222] dark:text-[#F8F6F3]">
                            {item.name}
                          </h4>
                          <span className="text-sm font-medium text-[#B68D5A]">
                            ${item.price.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-3">
                        {/* Add to Selection */}
                        <button
                          onClick={() => onAddToCart?.(item)}
                          className="flex items-center gap-1.5 text-xs text-[#222222] dark:text-[#F8F6F3] hover:text-[#B68D5A] transition-colors"
                        >
                          <ShoppingBag size={14} />
                          Add to Cart
                        </button>

                        {/* Remove */}
                        <button
                          onClick={() => onRemove?.(item.id)}
                          className="text-xs text-[#666666] hover:text-red-500 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
