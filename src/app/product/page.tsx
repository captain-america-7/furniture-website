"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Shield, Truck, RotateCcw, ArrowLeft, Star } from "lucide-react";

// Dynamically load the 3D showcase component to prevent SSR mismatch
const ThreeShowcase = dynamic(() => import("../components/ThreeShowcase"), { ssr: false });

export default function ProductPage() {
  const [selectedColor, setSelectedColor] = useState("#EAE5DC");
  const [colorName, setColorName] = useState("Alabaster Bouclé");
  const [isExploded, setIsExploded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const product = {
    id: "aurelia-chair",
    name: "The Aurelia Lounge Chair",
    price: 2450,
    description: "A timeless dialogue between structural rigidity and organic softness. Hand-shaped solid dark walnut arches house deep, supportive cushions upholstered in double-spun white boucle. Designed with a backward incline that perfectly conforms to the human form, supported by industrial-grade brushed brass brackets.",
    material: "FSC-Certified Solid American Walnut, Solid Brushed Brass, Premium Bouclé Blend",
    dimensions: "32\" W x 34\" D x 36\" H",
    seatHeight: "16\"",
    weight: "48 lbs",
  };

  const colors = [
    { value: "#EAE5DC", name: "Alabaster Bouclé" },
    { value: "#D7B576", name: "Ochre Wool Blend" },
    { value: "#3B424D", name: "Slate Textured Linen" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F6F3] dark:bg-[#121212] pt-28 pb-24 px-6 md:px-12 relative overflow-hidden">
      
      {/* Background radial gold glow */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#B68D5A]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Back navigation */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#666666] hover:text-[#B68D5A] transition-colors mb-10"
        >
          <ArrowLeft size={14} />
          Back to Showroom
        </Link>

        {/* Product Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: 3D customizer & high-res static details (span 7) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Interactive 3D Viewer Box */}
            <div className="bg-[#F2EEE8] dark:bg-[#1c1c1c] rounded-[32px] p-6 relative border border-black/5 dark:border-white/5">
              <ThreeShowcase exploded={isExploded} materialColor={selectedColor} lightIntensity={2.2} />
              
              <div className="absolute top-6 left-6">
                <span className="text-[10px] uppercase tracking-widest text-[#666666] block">Interactive 3D Customize</span>
                <span className="text-sm font-serif text-[#B68D5A] block mt-1 uppercase tracking-wider">
                  {colorName}
                </span>
              </div>

              {/* Explode control overlay */}
              <button
                onClick={() => setIsExploded(!isExploded)}
                className="absolute bottom-6 right-6 bg-[#181818]/90 text-white dark:bg-[#F8F6F3]/90 dark:text-[#181818] hover:bg-[#B68D5A] dark:hover:bg-[#B68D5A] hover:text-white dark:hover:text-white px-5 py-2.5 rounded-full text-[10px] uppercase tracking-widest font-bold backdrop-blur shadow-md transition-all duration-300"
              >
                {isExploded ? "Assemble Frame" : "Explode Components"}
              </button>
            </div>

            {/* Static high-res detail image row */}
            <div className="grid grid-cols-2 gap-6">
              <div className="relative h-[250px] bg-[#F2EEE8] rounded-2xl overflow-hidden border border-black/5">
                <Image
                  src="/images/aurelia_chair.png"
                  alt="Aurelia Chair Front view"
                  fill
                  className="object-cover hover:scale-102 transition-transform duration-500"
                />
              </div>
              <div className="relative h-[250px] bg-[#F2EEE8] rounded-2xl overflow-hidden border border-black/5">
                <Image
                  src="/images/aurelia_chair_hover.png"
                  alt="Aurelia Chair Detail view"
                  fill
                  className="object-cover hover:scale-102 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Macro Craftsmanship Details */}
            <div className="bg-[#F2EEE8]/60 dark:bg-[#1c1c1c]/60 rounded-3xl p-8 space-y-6">
              <h3 className="text-xl font-serif text-[#222222] dark:text-[#F8F6F3]">Material Craftsmanship</h3>
              <p className="text-xs md:text-sm text-[#666666] dark:text-neutral-400 leading-relaxed font-light">
                Each Aurelia chassis is shaped from single timber planks of American black walnut. The wood is air-dried for eighteen months, hand-turned, and coated with organic plant-based waxes to preserve the structural grain details. Cushions are stuffed with down feather blends wrapped in fire-resistant structural membranes.
              </p>
            </div>
          </div>

          {/* Right Column: Sticky Purchase Details Panel (span 5) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#B68D5A] font-bold">
                The Masterpiece Series
              </span>
              <h1 className="text-4xl font-serif text-[#222222] dark:text-[#F8F6F3] mt-2 mb-4">
                {product.name}
              </h1>
              
              {/* Reviews score */}
              <div className="flex items-center gap-1.5 mb-6 text-sm text-neutral-500">
                <div className="flex text-[#B68D5A]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#B68D5A]" />
                  ))}
                </div>
                <span>(18 Collector Reviews)</span>
              </div>

              <span className="text-2xl font-medium text-[#B68D5A]">
                ${product.price.toLocaleString()}
              </span>
            </div>

            <p className="text-sm text-[#666666] dark:text-neutral-300 leading-relaxed font-light font-sans">
              {product.description}
            </p>

            {/* Swatch customizer link */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#666666] font-bold block">
                Upholstery Color
              </span>
              <div className="flex gap-4">
                {colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedColor(color.value);
                      setColorName(color.name);
                    }}
                    className={`w-9 h-9 rounded-full border-2 transition-all ${
                      selectedColor === color.value ? "border-[#B68D5A] scale-110" : "border-transparent"
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Spec Sheet Table */}
            <div className="border-t border-b border-black/5 dark:border-white/5 py-6 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-[#666666]">Materials</span>
                <span className="text-[#222222] dark:text-[#F8F6F3] font-medium text-right max-w-[240px] leading-relaxed">
                  {product.material}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Dimensions</span>
                <span className="text-[#222222] dark:text-[#F8F6F3] font-medium">
                  {product.dimensions}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#666666]">Seat Height</span>
                <span className="text-[#222222] dark:text-[#F8F6F3] font-medium">
                  {product.seatHeight}
                </span>
              </div>
            </div>

            {/* Interactive Buy CTA */}
            <div className="flex gap-4">
              <button className="flex-1 bg-[#181818] dark:bg-[#F8F6F3] text-[#F8F6F3] dark:text-[#181818] hover:bg-[#B68D5A] dark:hover:bg-[#B68D5A] hover:text-[#F8F6F3] dark:hover:text-[#F8F6F3] py-4.5 rounded-full flex items-center justify-center gap-2 group transition-all duration-300 font-bold uppercase tracking-widest text-xs shadow-md">
                <ShoppingBag size={14} />
                Acquire Selection
              </button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`w-14 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center transition-all ${
                  isWishlisted 
                    ? "bg-red-50 dark:bg-red-950/20 border-red-200 text-red-500" 
                    : "hover:bg-black/5 dark:hover:bg-white/5 text-neutral-400"
                }`}
              >
                <Heart size={18} className={isWishlisted ? "fill-red-500" : ""} />
              </button>
            </div>

            {/* Benefit Row */}
            <div className="space-y-4 pt-4 text-xs font-light text-[#666666] dark:text-neutral-400">
              <div className="flex items-center gap-3">
                <Truck size={16} className="text-[#B68D5A]" />
                <span>Complimentary White Glove Delivery & Setup</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield size={16} className="text-[#B68D5A]" />
                <span>10-Year Framework Warranty Assured</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw size={16} className="text-[#B68D5A]" />
                <span>30-Day Private Trial Collection Guarantee</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
