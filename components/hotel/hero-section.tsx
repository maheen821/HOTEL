"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function HeroSection() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero.jpg"
        alt="Luxury Palace Hotel exterior at twilight"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/80" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-6"
        >
          <div className="mb-4 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gold-light/60" />
            <span className="text-xs tracking-[0.4em] text-gold-light/80 uppercase">
              Five-Star Excellence
            </span>
            <span className="h-px w-12 bg-gold-light/60" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-serif text-5xl leading-tight tracking-wide text-cream sm:text-6xl md:text-7xl lg:text-8xl text-balance"
        >
          Luxury Palace
          <span className="mt-2 block text-gold-light">Hotel</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-6 max-w-xl text-base leading-relaxed tracking-wide text-cream/70 sm:text-lg text-pretty"
        >
          Where timeless elegance meets modern sophistication. Discover an
          extraordinary retreat designed for the most discerning traveler.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#booking"
            className="bg-gold px-10 py-4 text-sm tracking-widest text-charcoal uppercase transition-all duration-300 hover:bg-gold-light"
          >
            Book Your Stay
          </a>
          <a
            href="#rooms"
            className="border border-cream/30 px-10 py-4 text-sm tracking-widest text-cream uppercase transition-all duration-300 hover:border-gold hover:text-gold-light"
          >
            Explore Rooms
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] tracking-[0.3em] text-cream/50 uppercase">
              Scroll
            </span>
            <div className="h-10 w-px bg-gradient-to-b from-gold/60 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
