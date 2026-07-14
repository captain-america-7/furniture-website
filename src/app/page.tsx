"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Star, Heart, Calendar, ArrowUpRight } from "lucide-react";
import QuickViewModal, { ProductData } from "./components/QuickViewModal";

// Dynamically import client-only Three.js components to prevent SSR errors
const ThreeMaterials = dynamic(() => import("./components/ThreeMaterials"), { ssr: false });
const ThreeShowcase = dynamic(() => import("./components/ThreeShowcase"), { ssr: false });

// 1. Particle Canvas Background Component
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
    }> = [];

    const handleResize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const count = Math.floor((canvas.width * canvas.height) / 18000); // density
      for (let i = 0; i < Math.min(count, 60); i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2.2 + 0.6,
          speedX: (Math.random() - 0.5) * 0.25,
          speedY: -Math.random() * 0.4 - 0.1, // slowly float upwards
          opacity: Math.random() * 0.4 + 0.15,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(182, 141, 90, 0.4)"; // gold glow particles

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(182, 141, 90, ${p.opacity})`;
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around boundaries
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < 0 || p.x > canvas.width) {
          p.speedX *= -1;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-60" />;
}

// 2. Animated Counter Component
function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const end = value;
    const totalTicks = 60;
    const tickDuration = (duration * 1000) / totalTicks;
    const increment = Math.ceil(end / totalTicks);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, tickDuration);

    return () => clearInterval(timer);
  }, [hasStarted, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Hero Parallax Scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  const heroBgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  // Interactive Section States
  const [activeMaterial, setActiveMaterial] = useState("walnut");
  
  // 3D Showcase state
  const [showcaseExploded, setShowcaseExploded] = useState(false);
  const [showcaseColor, setShowcaseColor] = useState("#EAE5DC");
  const [showcaseLight, setShowcaseLight] = useState(2.0);

  // Quick View State
  const [quickViewProduct, setQuickViewProduct] = useState<ProductData | null>(null);

  // Wishlist state (local demo)
  const [wishlistedIds, setWishlistedIds] = useState<string[]>([]);
  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (wishlistedIds.includes(id)) {
      setWishlistedIds(wishlistedIds.filter((item) => item !== id));
    } else {
      setWishlistedIds([...wishlistedIds, id]);
    }
  };

  // Products Data
  const products: ProductData[] = [
    {
      id: "aurelia-chair",
      name: "The Aurelia Lounge Chair",
      price: 2450,
      description: "A timeless dialogue between structural rigidity and organic softness. Hand-shaped solid dark walnut arches house deep cushions upholstered in double-spun white boucle.",
      material: "Solid Dark Walnut & Bouclé Fabric",
      dimensions: "32\" W x 34\" D x 36\" H",
      image: "/images/aurelia_chair.png"
    },
    {
      id: "linen-sofa",
      name: "Belgian Linen Sectional",
      price: 5800,
      description: "An expansive, low-profile modular seating system designed for deep lounge comfort. Features a solid oak foundation wrapped in Belgian washed linen.",
      material: "Washed Belgian Linen & Solid White Oak",
      dimensions: "115\" W x 40\" D x 28\" H",
      image: "/images/living_room_collection.png"
    },
    {
      id: "platform-bed",
      name: "Aurelia Minimal Bed",
      price: 3650,
      description: "A minimalist floating bed frame handcrafted in walnut with an oversized padded linen headboard that anchors the space.",
      material: "Solid Walnut & Brushed Brass Brackets",
      dimensions: "82\" W x 88\" L x 48\" H (Queen)",
      image: "/images/bedroom_collection.png"
    }
  ];

  return (
    <div ref={containerRef} className="grain-bg relative min-h-screen">
      
      {/* SECTION 1: HERO (Cinematic fullscreen) */}
      <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Background Image Parallax */}
        <motion.div 
          style={{ y: heroBgY }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src="/images/hero_showroom.png"
            alt="Luxury Furniture Showroom"
            fill
            priority
            className="object-cover brightness-75 scale-105"
          />
          <div className="absolute inset-0 bg-black/25" />
        </motion.div>

        {/* Ambient floating dust particles */}
        <ParticleBackground />

        {/* Hero Overlay */}
        <motion.div 
          style={{ y: heroTextY }}
          className="relative z-10 text-center max-w-4xl px-6 text-[#F8F6F3]"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-[10px] tracking-[0.4em] uppercase text-[#B68D5A] font-bold block mb-4"
          >
            Aurelia Luxury Design
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.4 }}
            className="text-5xl md:text-7xl font-serif tracking-tight leading-tight mb-8"
          >
            Designed For <br />Beautiful Living
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.6 }}
            className="text-sm md:text-base text-neutral-300 font-sans tracking-wide max-w-xl mx-auto mb-10 leading-relaxed font-light"
          >
            Craftsmanship that transforms spaces into timeless architectural experiences. Beautiful materials shaped by human hands.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.2em]"
          >
            <a 
              href="#collections" 
              className="w-full sm:w-auto bg-[#F8F6F3] text-[#222222] hover:bg-[#B68D5A] hover:text-white px-8 py-4 rounded-full transition-all duration-300 pointer-events-auto"
            >
              Explore Collection
            </a>
            <Link 
              href="/booking" 
              className="w-full sm:w-auto border border-[#F8F6F3]/40 text-[#F8F6F3] hover:bg-[#F8F6F3] hover:text-[#222222] px-8 py-4 rounded-full backdrop-blur-sm transition-all duration-300 pointer-events-auto"
            >
              Book Consultation
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none select-none z-10">
          <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-400">Scroll</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-5 h-8 border border-neutral-400 rounded-full flex items-start justify-center p-1"
          >
            <div className="w-1.5 h-1.5 bg-[#B68D5A] rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: FEATURED COLLECTIONS (Large grid, 3D tilt) */}
      <section id="collections" className="py-24 md:py-36 px-6 md:px-16 bg-[#F8F6F3] dark:bg-[#121212]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#B68D5A] font-bold">Curated Portfolios</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3] mt-2">Featured Collections</h2>
            </div>
            <p className="text-sm text-[#666666] dark:text-neutral-400 font-light max-w-md mt-4 md:mt-0 leading-relaxed">
              Explore spaces crafted around cohesion and minimalist elegance. Every piece works in unison to define the architectural atmosphere.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Bedroom Collection */}
            <motion.div 
              whileInView={{ opacity: [0, 1], y: [40, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group relative h-[450px] overflow-hidden rounded-[24px] cursor-pointer"
              data-cursor="explore"
            >
              <Image
                src="/images/bedroom_collection.png"
                alt="Bedroom Collection"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B68D5A] font-bold">Restful Spaces</span>
                <h3 className="text-2xl font-serif mt-1">The Bedroom</h3>
              </div>
            </motion.div>

            {/* Living Room Collection */}
            <motion.div 
              whileInView={{ opacity: [0, 1], y: [40, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="group relative h-[450px] overflow-hidden rounded-[24px] cursor-pointer lg:col-span-2"
              data-cursor="explore"
            >
              <Image
                src="/images/living_room_collection.png"
                alt="Living Room Collection"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B68D5A] font-bold">Architectural Lounging</span>
                <h3 className="text-2xl font-serif mt-1">The Living Room</h3>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: BEST SELLERS (Luxury cards with quick view) */}
      <section id="best-sellers" className="py-24 px-6 md:px-16 bg-[#F2EEE8] dark:bg-[#181818]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B68D5A] font-bold">The Signature Suite</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3] mt-2">Bestsellers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product) => {
              const isWishlisted = wishlistedIds.includes(product.id);
              return (
                <motion.div
                  key={product.id}
                  whileInView={{ opacity: [0, 1], y: [30, 0] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="group bg-[#F8F6F3] dark:bg-[#121212] rounded-[24px] p-6 shadow-sm flex flex-col justify-between hover:shadow-xl transition-all duration-500 relative"
                >
                  {/* Top Wishlist Heart */}
                  <button 
                    onClick={(e) => toggleWishlist(product.id, e)}
                    className="absolute top-8 right-8 z-10 w-9 h-9 bg-white/70 dark:bg-black/40 backdrop-blur rounded-full flex items-center justify-center text-neutral-400 hover:text-red-500 hover:scale-105 transition-all"
                  >
                    <Heart size={16} className={isWishlisted ? "fill-red-500 text-red-500" : ""} />
                  </button>

                  {/* Image wrapper */}
                  <div className="relative w-full h-[280px] bg-[#F2EEE8] dark:bg-[#1c1c1c] rounded-2xl overflow-hidden mb-6">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-102 transition-all duration-700"
                    />
                    
                    {/* Hover Quick View Overlay */}
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="bg-[#F8F6F3] text-[#222222] hover:bg-[#B68D5A] hover:text-white px-6 py-3 rounded-full text-xs uppercase tracking-widest font-bold shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300"
                      >
                        Quick View
                      </button>
                    </div>
                  </div>

                  {/* Details */}
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-[#666666] dark:text-neutral-400">
                      {product.material.split("&")[0]}
                    </span>
                    <h3 className="text-xl font-serif text-[#222222] dark:text-[#F8F6F3] mt-1 mb-2">
                      {product.name}
                    </h3>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-base font-semibold text-[#B68D5A]">
                        ${product.price.toLocaleString()}
                      </span>
                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="text-xs uppercase tracking-widest text-[#222222] dark:text-[#F8F6F3] border-b border-black/10 dark:border-white/10 pb-0.5 hover:text-[#B68D5A] hover:border-[#B68D5A] transition-all"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: CRAFTSMANSHIP (Storytelling & Counter stats) */}
      <section id="craftsmanship" className="py-24 md:py-36 px-6 md:px-16 bg-[#F8F6F3] dark:bg-[#121212] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Media side */}
            <motion.div 
              whileInView={{ opacity: [0, 1], x: [-50, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] md:h-[550px] rounded-[24px] overflow-hidden"
            >
              <Image
                src="/images/craftsmanship_wood.png"
                alt="Wood Craftsman Sanding Table"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#3a2d1f]/10 mix-blend-multiply" />
            </motion.div>

            {/* Storytelling Side */}
            <motion.div 
              whileInView={{ opacity: [0, 1], x: [50, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#B68D5A] font-bold">Honoring The Hand</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3] leading-tight">
                Craftsmanship is a sacred contract with time.
              </h2>
              <p className="text-sm text-[#666666] dark:text-neutral-400 font-light leading-relaxed">
                At Aurelia, our furniture isn't manufactured—it is birthed. Our master artisans carve, shape, and stitch each design element in slow batches. We harness wood grains, premium leathers, and metal alloys in their purest structural states to preserve their innate warmth and life.
              </p>

              {/* Statistics grid with counter */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-black/5 dark:border-white/5">
                <div>
                  <h4 className="text-3xl md:text-4xl font-serif text-[#B68D5A]">
                    <AnimatedCounter value={120} />h
                  </h4>
                  <p className="text-[9px] uppercase tracking-wider text-[#666666] dark:text-neutral-400 mt-2">
                    Hand-Sanding per frame
                  </p>
                </div>
                <div>
                  <h4 className="text-3xl md:text-4xl font-serif text-[#B68D5A]">
                    <AnimatedCounter value={100} />%
                  </h4>
                  <p className="text-[9px] uppercase tracking-wider text-[#666666] dark:text-neutral-400 mt-2">
                    Sustainable Forest Wood
                  </p>
                </div>
                <div>
                  <h4 className="text-3xl md:text-4xl font-serif text-[#B68D5A]">
                    <AnimatedCounter value={15} />
                  </h4>
                  <p className="text-[9px] uppercase tracking-wider text-[#666666] dark:text-neutral-400 mt-2">
                    Years structural warranty
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5: MATERIALS (Interactive selector + 3D canvas) */}
      <section id="materials" className="py-24 px-6 md:px-16 bg-[#F2EEE8] dark:bg-[#181818] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Storytelling selector on the left */}
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#B68D5A] font-bold">Purity of Material</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3] mt-2 mb-8">
                Interactive Material Palette
              </h2>
              <p className="text-sm text-[#666666] dark:text-neutral-400 font-light leading-relaxed mb-10">
                Touch a material to wrap the designer shell. Feel the organic texture transition. Each raw selection is ethically sourced from regional family cooperatives.
              </p>

              {/* Material buttons */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { id: "walnut", label: "American Walnut", desc: "Dark, deeply grained, rich oil finish" },
                  { id: "oak", label: "White Oak", desc: "Golden-toned, durable, matte wax finish" },
                  { id: "ash", label: "Pale Ash", desc: "Nordic cool pale wood, smooth texture" },
                  { id: "marble", label: "Carrara Marble", desc: "Italian polished marble with deep grey veins" },
                  { id: "leather", label: "Aniline Leather", desc: "Full-grain rich brown, develops natural patina" },
                  { id: "velvet", label: "Royal Velvet", desc: "Plush organic velvet, deep burgundy weave" },
                ].map((mat) => (
                  <button
                    key={mat.id}
                    onClick={() => setActiveMaterial(mat.id)}
                    className={`p-4 rounded-xl text-left border transition-all duration-300 ${
                      activeMaterial === mat.id
                        ? "bg-[#181818] border-[#B68D5A] dark:bg-[#F8F6F3]"
                        : "bg-[#F8F6F3] border-black/5 hover:border-black/20 dark:bg-[#121212] dark:border-white/5"
                    }`}
                  >
                    <span
                      className={`text-sm font-serif block ${
                        activeMaterial === mat.id
                          ? "text-[#F8F6F3] dark:text-[#181818]"
                          : "text-[#222222] dark:text-[#F8F6F3]"
                      }`}
                    >
                      {mat.label}
                    </span>
                    <span className="text-[10px] text-neutral-400 block mt-1 leading-snug">
                      {mat.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive 3D Model Display on the right */}
            <div className="bg-[#F8F6F3] dark:bg-[#121212] rounded-[32px] p-6 shadow-lg border border-black/5 dark:border-white/5 relative">
              <ThreeMaterials material={activeMaterial} />
              
              {/* Info Label overlay */}
              <div className="absolute top-6 left-6 pointer-events-none">
                <span className="text-[9px] uppercase tracking-widest text-[#666666] block">Selected Shell</span>
                <span className="text-lg font-serif text-[#B68D5A] uppercase tracking-wider block mt-1">
                  {activeMaterial}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: ROOM INSPIRATION (Pinterest gallery) */}
      <section id="inspiration" className="py-24 px-6 md:px-16 bg-[#F8F6F3] dark:bg-[#121212]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B68D5A] font-bold">Space Architecture</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3] mt-2">Room Inspiration</h2>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            <div className="relative overflow-hidden rounded-[24px] cursor-pointer group" data-cursor="view">
              <img src="/images/hero_showroom.png" alt="Showroom" className="w-full object-cover group-hover:scale-102 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-serif text-lg">The Aurelia Solarium Lounge</span>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-[24px] cursor-pointer group" data-cursor="view">
              <img src="/images/bedroom_collection.png" alt="Bedroom" className="w-full object-cover group-hover:scale-102 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-serif text-lg">Monolithic Bedroom Suite</span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[24px] cursor-pointer group" data-cursor="view">
              <img src="/images/living_room_collection.png" alt="Living Room" className="w-full object-cover group-hover:scale-102 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-serif text-lg">Low-Profile Sectional Setting</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: 3D PRODUCT SHOWCASE (Explode, Lighting, Materials) */}
      <section id="showcase" className="py-24 md:py-36 px-6 md:px-16 bg-[#F2EEE8] dark:bg-[#181818] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* 3D Showcase Panel (left side, span 7) */}
            <div className="lg:col-span-7 bg-[#F8F6F3] dark:bg-[#121212] rounded-[32px] p-6 shadow-xl border border-black/5 dark:border-white/5">
              <ThreeShowcase 
                exploded={showcaseExploded} 
                materialColor={showcaseColor} 
                lightIntensity={showcaseLight} 
              />
            </div>

            {/* Interactive Control Panel (right side, span 5) */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#B68D5A] font-bold">Studio Showcase</span>
                <h2 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3] mt-2 mb-4">
                  3D Aurelia Exploded View
                </h2>
                <p className="text-sm text-[#666666] dark:text-neutral-400 font-light leading-relaxed">
                  Interact with the Aurelia Lounge Chair structure. Trigger the component explosion to inspect frame mechanics, brass tension joints, and premium double-spun cushion fillings.
                </p>
              </div>

              {/* Explode View Toggle */}
              <div className="pt-4 border-t border-black/5 dark:border-white/5">
                <button
                  onClick={() => setShowcaseExploded(!showcaseExploded)}
                  className={`w-full py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] border transition-all duration-300 ${
                    showcaseExploded
                      ? "bg-[#B68D5A] text-white border-[#B68D5A]"
                      : "bg-[#181818] text-white border-[#181818] dark:bg-[#F8F6F3] dark:text-[#181818] hover:bg-[#B68D5A]"
                  }`}
                >
                  {showcaseExploded ? "Assemble Components" : "Explode Components"}
                </button>
              </div>

              {/* Cushion Fabric Swatches */}
              <div className="space-y-3">
                <span className="text-[9px] uppercase tracking-wider text-[#666666] dark:text-neutral-400 block font-semibold">
                  Cushion Fabric Finish
                </span>
                <div className="flex gap-4">
                  {[
                    { color: "#EAE5DC", name: "Alabaster Bouclé" },
                    { color: "#D7B576", name: "Ochre Wool Blend" },
                    { color: "#3B424D", name: "Slate Textured Linen" },
                  ].map((swatch, idx) => (
                    <button
                      key={idx}
                      onClick={() => setShowcaseColor(swatch.color)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        showcaseColor === swatch.color ? "border-[#B68D5A] scale-110" : "border-transparent"
                      }`}
                      style={{ backgroundColor: swatch.color }}
                      title={swatch.name}
                    />
                  ))}
                </div>
              </div>

              {/* Studio lighting slider */}
              <div className="space-y-3">
                <div className="flex justify-between text-[9px] uppercase tracking-wider text-[#666666] dark:text-neutral-400 font-semibold">
                  <span>Showroom Light Intensity</span>
                  <span>{showcaseLight.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="4.0"
                  step="0.1"
                  value={showcaseLight}
                  onChange={(e) => setShowcaseLight(parseFloat(e.target.value))}
                  className="w-full accent-[#B68D5A]"
                />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: INTERIOR DESIGN SERVICES (Animated timeline) */}
      <section id="timeline" className="py-24 px-6 md:px-16 bg-[#F8F6F3] dark:bg-[#121212]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B68D5A] font-bold">Custom Architecture</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3] mt-2">
              Our Design Process
            </h2>
          </div>

          <div className="relative pl-8 md:pl-24 border-l border-black/10 dark:border-white/10 space-y-16">
            {[
              { step: "01", title: "Consultation", desc: "A detailed dialogue covering spatial geometry, natural illumination, and materials configuration." },
              { step: "02", title: "Architectural Layout", desc: "Crafting customized floor plan compositions and furniture groupings tailored to your lifestyle." },
              { step: "03", title: "Bespoke Manufacturing", desc: "Our regional studio craftspeople sand, assemble, and stitch each selection to order." },
              { step: "04", title: "Complimentary White Glove Delivery", desc: "Our transport fleet delivers each piece directly to your space with full layout installation." },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileInView={{ opacity: [0, 1], x: [-20, 0] }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Dot */}
                <div className="absolute -left-[41px] md:-left-[105px] w-6 h-6 bg-[#F8F6F3] dark:bg-[#121212] border-2 border-[#B68D5A] rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#B68D5A] rounded-full" />
                </div>
                <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-8">
                  <span className="text-xs font-serif text-[#B68D5A] font-semibold">{item.step}</span>
                  <div>
                    <h3 className="text-xl font-serif text-[#222222] dark:text-[#F8F6F3]">{item.title}</h3>
                    <p className="text-sm text-[#666666] dark:text-neutral-400 font-light mt-2 max-w-xl leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: CUSTOMER TESTIMONIALS (Draggable carousel) */}
      <section id="testimonials" className="py-24 px-6 md:px-16 bg-[#F2EEE8] dark:bg-[#181818] overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#B68D5A] font-bold">Collector Reviews</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3] mt-2">Testimonials</h2>
          </div>

          <div className="flex gap-8 overflow-x-auto pb-10 cursor-grab active:cursor-grabbing snap-x select-none">
            {[
              { quote: "Aurelia Lounge Chairs completed our penthouse solarium perfectly. The grain matching of the dark walnut is absolutely exquisite.", user: "Margaux Du Pont", location: "Paris" },
              { quote: "Complimentary delivery was fast, professional, and set up our entire layout. The linen modular sectional is incredibly soft and comfortable.", user: "Jonathan Vance", location: "New York" },
              { quote: "An absolute design masterpiece. The 10-year warranty represents real commitment. Our dining space has been transformed.", user: "Kengo Shinoda", location: "Tokyo" },
            ].map((t, idx) => (
              <div
                key={idx}
                className="w-full md:w-[480px] bg-[#F8F6F3] dark:bg-[#121212] p-10 rounded-[24px] shadow-sm shrink-0 snap-center"
              >
                <div className="flex text-[#B68D5A] gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#B68D5A]" />
                  ))}
                </div>
                <p className="text-base font-serif italic text-[#222222] dark:text-[#F8F6F3] leading-relaxed mb-8">
                  "{t.quote}"
                </p>
                <div className="flex items-center justify-between border-t border-black/5 dark:border-white/5 pt-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#222222] dark:text-[#F8F6F3]">
                    {t.user}
                  </span>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-widest">
                    {t.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: AWARDS (Brand logos) */}
      <section className="py-16 px-6 md:px-16 bg-[#F8F6F3] dark:bg-[#121212] border-t border-b border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-around items-center gap-10 text-[#666666] opacity-60">
          {["Architectural Digest", "Milano Design Week", "Paris Design Award", "Red Dot Winner"].map((l, idx) => (
            <span key={idx} className="text-xs uppercase tracking-[0.3em] font-serif font-semibold">
              {l}
            </span>
          ))}
        </div>
      </section>

      {/* SECTION 11: INSTAGRAM MASONRY */}
      <section className="py-24 px-6 md:px-16 bg-[#F8F6F3] dark:bg-[#121212]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#B68D5A] font-bold">Aesthetic Journal</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3] mt-2">Instagram</h2>
            </div>
            <a href="#" className="text-xs uppercase tracking-widest text-[#B68D5A] border-b border-[#B68D5A] pb-1 hover:text-[#9e7545] hover:border-[#9e7545] transition-all mt-4 md:mt-0">
              @AureliaDesign
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="relative h-[250px] rounded-2xl overflow-hidden group">
              <Image src="/images/hero_showroom.png" alt="Insta 1" fill className="object-cover group-hover:scale-102 transition-transform duration-500" />
            </div>
            <div className="relative h-[250px] rounded-2xl overflow-hidden group">
              <Image src="/images/bedroom_collection.png" alt="Insta 2" fill className="object-cover group-hover:scale-102 transition-transform duration-500" />
            </div>
            <div className="relative h-[250px] rounded-2xl overflow-hidden group">
              <Image src="/images/living_room_collection.png" alt="Insta 3" fill className="object-cover group-hover:scale-102 transition-transform duration-500" />
            </div>
            <div className="relative h-[250px] rounded-2xl overflow-hidden group">
              <Image src="/images/craftsmanship_wood.png" alt="Insta 4" fill className="object-cover group-hover:scale-102 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: NEWSLETTER (Floating dust particles) */}
      <section className="relative py-28 px-6 md:px-16 bg-[#181818] overflow-hidden text-center text-[#F8F6F3]">
        <ParticleBackground />
        
        <div className="relative z-10 max-w-2xl mx-auto space-y-8">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#B68D5A] font-bold block">
            Aurelia Gazette
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white">
            Receive Curated Designs
          </h2>
          <p className="text-xs md:text-sm text-neutral-400 font-light max-w-md mx-auto leading-relaxed">
            Subscribe to our journal for private design previews, regional craft stories, and priority consultation scheduling.
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-4">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 bg-transparent border-b border-white/20 text-white placeholder-white/20 py-3 focus:outline-none focus:border-[#B68D5A] transition-colors font-sans text-sm"
              required
            />
            <button
              type="submit"
              className="bg-[#F8F6F3] text-[#181818] hover:bg-[#B68D5A] hover:text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* SECTION 13: FOOTER */}
      <footer className="py-20 px-6 md:px-16 bg-[#121212] text-neutral-400 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B68D5A] font-bold">Collections</h4>
            <div className="flex flex-col space-y-2.5 text-xs font-light">
              <a href="#" className="hover:text-white transition-colors">The Living Room</a>
              <a href="#" className="hover:text-white transition-colors">The Bedroom</a>
              <a href="#" className="hover:text-white transition-colors">The Solarium Suite</a>
              <a href="#" className="hover:text-white transition-colors">Curated Accessories</a>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B68D5A] font-bold">Design Studio</h4>
            <div className="flex flex-col space-y-2.5 text-xs font-light">
              <a href="#" className="hover:text-white transition-colors">Sourcing Ethos</a>
              <a href="#" className="hover:text-white transition-colors">Artisan Registry</a>
              <a href="#" className="hover:text-white transition-colors">Custom Projects</a>
              <a href="#" className="hover:text-white transition-colors">Showrooms</a>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B68D5A] font-bold">Corporate</h4>
            <div className="flex flex-col space-y-2.5 text-xs font-light">
              <a href="#" className="hover:text-white transition-colors">Private Portal</a>
              <a href="#" className="hover:text-white transition-colors">Careers</a>
              <a href="#" className="hover:text-white transition-colors">Press Room</a>
              <a href="#" className="hover:text-white transition-colors">Ethical Logging</a>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B68D5A] font-bold">Customer Care</h4>
            <div className="flex flex-col space-y-2.5 text-xs font-light">
              <a href="#" className="hover:text-white transition-colors">Ordering & Customization</a>
              <a href="#" className="hover:text-white transition-colors">White Glove Delivery</a>
              <a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>

        {/* Large Typography Footer Logo */}
        <div className="border-t border-white/5 pt-12 text-center">
          <span className="text-6xl md:text-9xl font-serif tracking-[0.4em] text-white/5 select-none font-bold block">
            AURELIA
          </span>
          <p className="text-[9px] uppercase tracking-[0.25em] text-neutral-600 mt-6">
            © 2026 Aurelia. Designed for Architectural Living.
          </p>
        </div>
      </footer>

      {/* QUICK VIEW MODAL OVERLAY */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={quickViewProduct !== null}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p) => {
          // Trigger cart open or message
          console.log("Added to selection:", p);
        }}
      />
    </div>
  );
}
