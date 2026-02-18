"use client";

import { motion } from "framer-motion";
import { Wifi, Waves, Sparkles, UtensilsCrossed, Dumbbell, Car } from "lucide-react";

const amenities = [
  {
    icon: Wifi,
    title: "Free WiFi",
    description:
      "High-speed wireless internet throughout the entire property",
  },
  {
    icon: Waves,
    title: "Infinity Pool",
    description:
      "Temperature-controlled rooftop pool with breathtaking views",
  },
  {
    icon: Sparkles,
    title: "Luxury Spa",
    description:
      "Full-service spa with world-class treatments and therapies",
  },
  {
    icon: UtensilsCrossed,
    title: "Fine Dining",
    description:
      "Award-winning restaurants with internationally acclaimed chefs",
  },
  {
    icon: Dumbbell,
    title: "Fitness Center",
    description:
      "State-of-the-art gym with personal training available 24/7",
  },
  {
    icon: Car,
    title: "Valet Parking",
    description:
      "Complimentary valet service and private underground parking",
  },
];

export function AmenitiesSection() {
  return (
    <section id="amenities" className="bg-cream py-24 lg:py-32">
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
            World-Class
          </span>
          <h2 className="mt-4 font-serif text-4xl text-charcoal md:text-5xl text-balance">
            Hotel Amenities
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground text-pretty">
            Every detail has been carefully curated to ensure your comfort and
            delight during your stay with us.
          </p>
        </motion.div>

        {/* Amenities Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((amenity, i) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col items-center border border-border bg-card p-10 text-center transition-all duration-500 hover:border-gold/40 hover:shadow-lg"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center border border-gold/30 transition-all duration-500 group-hover:bg-gold group-hover:border-gold">
                <amenity.icon className="h-7 w-7 text-gold transition-colors duration-500 group-hover:text-charcoal" />
              </div>
              <h3 className="font-serif text-xl text-charcoal">
                {amenity.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {amenity.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
