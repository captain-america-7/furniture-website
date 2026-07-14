"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingBag, Volume2, VolumeX, Menu, X } from "lucide-react";
import SearchOverlay from "./SearchOverlay";
import CartDrawer from "./CartDrawer";
import WishlistDrawer from "./WishlistDrawer";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Overlays state
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  // Sound Synth state
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Monitor scroll to trigger header background change
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Web Audio Synth Toggle
  const toggleAmbientSound = () => {
    if (isPlayingSound) {
      if (gainNodeRef.current) {
        // Fade out smoothly
        gainNodeRef.current.gain.linearRampToValueAtTime(0, audioCtxRef.current!.currentTime + 0.6);
        setTimeout(() => {
          osc1Ref.current?.stop();
          osc2Ref.current?.stop();
          audioCtxRef.current?.close();
          audioCtxRef.current = null;
        }, 600);
      }
      setIsPlayingSound(false);
    } else {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        // Master gain node
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0, ctx.currentTime);
        // Fade in smoothly to extremely subtle volume (4% gain)
        gainNode.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 2.0);
        gainNode.connect(ctx.destination);
        gainNodeRef.current = gainNode;

        // Low frequency drone oscillator (A2 - 110Hz)
        const osc1 = ctx.createOscillator();
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(110, ctx.currentTime);
        osc1.connect(gainNode);
        osc1.start();
        osc1Ref.current = osc1;

        // Warm harmonic interval oscillator (E3 - 165Hz with 8 cents detuning)
        const osc2 = ctx.createOscillator();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(165, ctx.currentTime);
        osc2.detune.setValueAtTime(8, ctx.currentTime);
        osc2.connect(gainNode);
        osc2.start();
        osc2Ref.current = osc2;

        setIsPlayingSound(true);
      } catch (err) {
        console.error("Failed to start audio synthesizer:", err);
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 h-20 md:h-24 z-50 flex items-center justify-between px-6 md:px-12 transition-all duration-500 ${
          scrolled
            ? "bg-[#F8F6F3]/85 dark:bg-[#121212]/85 backdrop-blur-md border-b border-black/5 dark:border-white/5 shadow-sm"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* Left Side: Empty spacing placeholder for the 3D logo canvas floating mesh */}
        <div className="flex items-center">
          {/* Logo Placeholder: This keeps layout balanced while 3D logo hovers overlayed */}
          <Link href="/" className="w-36 h-10 block pointer-events-auto">
            <span className="sr-only">Aurelia Logo</span>
          </Link>
        </div>

        {/* Center: Main Navigation */}
        <nav className="hidden lg:flex items-center space-x-10 text-[10px] tracking-[0.25em] uppercase font-medium">
          <Link href="/#collections" className="text-[#222222] dark:text-[#F8F6F3] hover:text-[#B68D5A] dark:hover:text-[#B68D5A] transition-all">
            Collections
          </Link>
          <Link href="/#best-sellers" className="text-[#222222] dark:text-[#F8F6F3] hover:text-[#B68D5A] dark:hover:text-[#B68D5A] transition-all">
            Bestsellers
          </Link>
          <Link href="/#craftsmanship" className="text-[#222222] dark:text-[#F8F6F3] hover:text-[#B68D5A] dark:hover:text-[#B68D5A] transition-all">
            Craftsmanship
          </Link>
          <Link href="/#materials" className="text-[#222222] dark:text-[#F8F6F3] hover:text-[#B68D5A] dark:hover:text-[#B68D5A] transition-all">
            Materials
          </Link>
          <Link href="/#inspiration" className="text-[#222222] dark:text-[#F8F6F3] hover:text-[#B68D5A] dark:hover:text-[#B68D5A] transition-all">
            Inspiration
          </Link>
          <Link href="/#showcase" className="text-[#222222] dark:text-[#F8F6F3] hover:text-[#B68D5A] dark:hover:text-[#B68D5A] transition-all">
            Showcase
          </Link>
        </nav>

        {/* Right Side: Quick Actions & CTA */}
        <div className="flex items-center space-x-4 md:space-x-6 text-[#222222] dark:text-[#F8F6F3]">
          {/* Audio Drone Toggle */}
          <button
            onClick={toggleAmbientSound}
            className="p-2 hover:text-[#B68D5A] hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-all"
            title={isPlayingSound ? "Mute Ambient Music" : "Play Ambient Music"}
          >
            {isPlayingSound ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          {/* Search Toggle */}
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 hover:text-[#B68D5A] hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-all"
          >
            <Search size={16} />
          </button>

          {/* Wishlist Toggle */}
          <button
            onClick={() => setWishlistOpen(true)}
            className="p-2 hover:text-[#B68D5A] hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-all relative"
          >
            <Heart size={16} />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#B68D5A] rounded-full" />
          </button>

          {/* Cart Toggle */}
          <button
            onClick={() => setCartOpen(true)}
            className="p-2 hover:text-[#B68D5A] hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-all relative"
          >
            <ShoppingBag size={16} />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#B68D5A] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              1
            </span>
          </button>

          {/* Consultation CTA */}
          <Link
            href="/booking"
            className="hidden sm:inline-block border border-[#B68D5A] hover:bg-[#B68D5A] hover:text-[#F8F6F3] text-[9px] tracking-[0.2em] uppercase font-bold px-5 py-2.5 rounded-full transition-all duration-300"
          >
            Book Consultation
          </Link>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-black/5 rounded-full"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#F8F6F3] dark:bg-[#121212] z-40 flex flex-col pt-32 px-10 lg:hidden">
          <nav className="flex flex-col space-y-8 text-2xl font-serif text-[#222222] dark:text-[#F8F6F3]">
            <Link onClick={() => setMobileMenuOpen(false)} href="/#collections">Collections</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/#best-sellers">Bestsellers</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/#craftsmanship">Craftsmanship</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/#materials">Materials</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/#inspiration">Inspiration</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/#showcase">Showcase</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/booking" className="text-[#B68D5A]">Book Consultation</Link>
          </nav>
        </div>
      )}

      {/* Slide-out Panels & Overlays */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <WishlistDrawer isOpen={wishlistOpen} onClose={() => setWishlistOpen(false)} />
    </>
  );
}
