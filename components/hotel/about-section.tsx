"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function AboutSection() {
  return (
    <section id="about" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="text-xs tracking-[0.4em] text-gold-dark uppercase">
            Our Story
          </span>
          <h2 className="mt-4 font-serif text-4xl text-charcoal md:text-5xl text-balance">
            A Legacy of Elegance
          </h2>
        </motion.div>

        {/* Two Column Layout */}
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative w-full lg:w-1/2"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/about.jpg"
                alt="Grand lobby of Luxury Palace Hotel"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Gold accent border */}
            <div className="absolute -right-4 -bottom-4 -z-10 h-full w-full border-2 border-gold/30 max-lg:hidden" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold" />
              <span className="text-xs tracking-[0.3em] text-gold-dark uppercase">
                Established 1928
              </span>
            </div>

            <h3 className="mt-6 font-serif text-3xl leading-snug text-charcoal md:text-4xl text-balance">
              Where Every Moment Becomes a Cherished Memory
            </h3>

            <p className="mt-6 leading-relaxed text-muted-foreground">
              Nestled in the heart of the city, Luxury Palace Hotel has been the
              epitome of refined hospitality for nearly a century. Our
              meticulously restored architecture seamlessly blends timeless
              grandeur with contemporary comfort, offering an experience that
              transcends the ordinary.
            </p>

            <p className="mt-4 leading-relaxed text-muted-foreground">
              Every detail, from the hand-selected marble in our grand lobby to
              the bespoke furnishings in each suite, reflects our unwavering
              commitment to excellence. Our dedicated team of hospitality
              artisans ensures that your stay is nothing short of extraordinary.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-10">
              <div className="text-center">
                <span className="font-serif text-3xl text-gold-dark md:text-4xl">
                  96
                </span>
                <p className="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
                  Years
                </p>
              </div>
              <div className="text-center">
                <span className="font-serif text-3xl text-gold-dark md:text-4xl">
                  250
                </span>
                <p className="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
                  Rooms
                </p>
              </div>
              <div className="text-center">
                <span className="font-serif text-3xl text-gold-dark md:text-4xl">
                  5
                </span>
                <p className="mt-1 text-xs tracking-widest text-muted-foreground uppercase">
                  Stars
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
