"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Wifi, Bath, Coffee, Tv, Wind } from "lucide-react";

const rooms = [
  {
    name: "Deluxe Room",
    price: 350,
    image: "/images/room-deluxe.jpg",
    description:
      "A sophisticated retreat featuring plush king-size bed, marble bathroom, and stunning city views.",
    size: "45 m\u00B2",
    amenities: [
      { icon: Wifi, label: "Free WiFi" },
      { icon: Bath, label: "Rain Shower" },
      { icon: Coffee, label: "Minibar" },
      { icon: Tv, label: "Smart TV" },
    ],
  },
  {
    name: "Executive Suite",
    price: 650,
    image: "/images/room-executive.jpg",
    description:
      "Expansive suite with separate living area, premium furnishings, and panoramic skyline views.",
    size: "78 m\u00B2",
    amenities: [
      { icon: Wifi, label: "Free WiFi" },
      { icon: Bath, label: "Soaking Tub" },
      { icon: Coffee, label: "Nespresso" },
      { icon: Wind, label: "Balcony" },
    ],
  },
  {
    name: "Presidential Suite",
    price: 1200,
    image: "/images/room-presidential.jpg",
    description:
      "The pinnacle of luxury with grand living spaces, private terrace, and dedicated butler service.",
    size: "140 m\u00B2",
    amenities: [
      { icon: Wifi, label: "Free WiFi" },
      { icon: Bath, label: "Jacuzzi" },
      { icon: Coffee, label: "Full Bar" },
      { icon: Wind, label: "Terrace" },
    ],
  },
];

export function RoomsSection() {
  return (
    <section id="rooms" className="bg-charcoal py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="text-xs tracking-[0.4em] text-gold/80 uppercase">
            Accommodations
          </span>
          <h2 className="mt-4 font-serif text-4xl text-cream md:text-5xl text-balance">
            Rooms & Suites
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-cream/60 text-pretty">
            Each room is a sanctuary of comfort, designed to offer an
            unparalleled experience of luxury and tranquility.
          </p>
        </motion.div>

        {/* Room Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, i) => (
            <motion.div
              key={room.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group overflow-hidden border border-cream/10 bg-charcoal transition-all duration-500 hover:border-gold/40"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-gold/90 px-3 py-1 text-xs font-bold tracking-wider text-charcoal uppercase">
                    {room.size}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <h3 className="font-serif text-2xl text-cream">
                    {room.name}
                  </h3>
                  <div className="text-right">
                    <span className="font-serif text-2xl text-gold">
                      ${room.price}
                    </span>
                    <span className="block text-xs text-cream/40">
                      / night
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-cream/50">
                  {room.description}
                </p>

                {/* Amenities */}
                <div className="mt-5 flex flex-wrap gap-4 border-t border-cream/10 pt-5">
                  {room.amenities.map((amenity) => (
                    <div
                      key={amenity.label}
                      className="flex items-center gap-1.5"
                    >
                      <amenity.icon className="h-3.5 w-3.5 text-gold/70" />
                      <span className="text-xs text-cream/50">
                        {amenity.label}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="#booking"
                  className="mt-6 flex w-full items-center justify-center border border-gold/40 py-3 text-xs tracking-widest text-gold uppercase transition-all duration-300 hover:bg-gold hover:text-charcoal"
                >
                  Reserve Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
