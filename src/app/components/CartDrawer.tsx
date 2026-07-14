"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, ArrowRight } from "lucide-react";
import Image from "next/image";

interface CartItem {
  id: string;
  name: string;
  price: number;
  material: string;
  image: string;
  qty: number;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items = [
    {
      id: "aurelia-chair",
      name: "The Aurelia Lounge Chair",
      price: 2450,
      material: "Walnut & Boucle",
      image: "/images/aurelia_chair.png",
      qty: 1,
    },
  ],
  onUpdateQty,
  onRemove,
}: {
  isOpen: boolean;
  onClose: () => void;
  items?: CartItem[];
  onUpdateQty?: (id: string, newQty: number) => void;
  onRemove?: (id: string) => void;
}) {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);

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
              <div>
                <h3 className="text-xl font-serif font-medium text-[#222222] dark:text-[#F8F6F3]">Your Selection</h3>
                <p className="text-xs text-[#666666] tracking-wide mt-1">
                  {items.length} {items.length === 1 ? "item" : "items"} added
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-[#222222] dark:text-[#F8F6F3] p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="text-neutral-400 font-serif">Your gallery is empty.</p>
                  <button
                    onClick={onClose}
                    className="text-xs uppercase tracking-[0.25em] text-[#B68D5A] border-b border-[#B68D5A] pb-1 hover:text-[#9e7545] hover:border-[#9e7545] transition-all"
                  >
                    Continue Exploring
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
                            ${(item.price * item.qty).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-[#666666] dark:text-neutral-400 mt-1">{item.material}</p>
                      </div>

                      <div className="flex justify-between items-center mt-2">
                        {/* Quantity Selector */}
                        <div className="flex items-center border border-black/10 dark:border-white/10 rounded-full px-2.5 py-0.5">
                          <button
                            onClick={() => onUpdateQty?.(item.id, Math.max(1, item.qty - 1))}
                            className="text-xs text-[#666666] hover:text-[#222222] px-1"
                          >
                            -
                          </button>
                          <span className="text-xs font-semibold px-2.5 text-[#222222] dark:text-[#F8F6F3]">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => onUpdateQty?.(item.id, item.qty + 1)}
                            className="text-xs text-[#666666] hover:text-[#222222] px-1"
                          >
                            +
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => onRemove?.(item.id)}
                          className="text-[#666666] hover:text-[#ea580c] transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="p-6 bg-[#F2EEE8] dark:bg-[#1f1f1f] space-y-4 border-t border-black/5 dark:border-white/5">
                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">Shipping</span>
                  <span className="text-[#222222] dark:text-[#F8F6F3] font-medium uppercase tracking-wider text-xs">Complimentary</span>
                </div>
                <div className="flex justify-between text-base">
                  <span className="text-[#222222] dark:text-[#F8F6F3] font-medium font-serif">Subtotal</span>
                  <span className="text-lg font-semibold text-[#B68D5A]">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                
                {/* Checkout CTA */}
                <button className="w-full bg-[#181818] dark:bg-[#F8F6F3] text-[#F8F6F3] dark:text-[#181818] hover:bg-[#B68D5A] dark:hover:bg-[#B68D5A] hover:text-[#F8F6F3] dark:hover:text-[#F8F6F3] py-4 rounded-full flex items-center justify-center gap-2 group transition-all duration-300 font-sans tracking-widest text-xs uppercase mt-2">
                  Secure Checkout
                  <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
