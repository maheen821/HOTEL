"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alexander Bennett",
    role: "Business Traveler",
    rating: 5,
    text: "An absolutely exceptional experience. The Presidential Suite exceeded every expectation - the attention to detail, the impeccable service, and the breathtaking views made this the finest hotel stay of my life.",
  },
  {
    name: "Isabella Moreau",
    role: "Luxury Travel Blogger",
    text: "I have stayed in five-star hotels across the globe, and Luxury Palace Hotel truly stands in a class of its own. The spa treatments were transcendent, and the culinary offerings were Michelin-worthy.",
    rating: 5,
  },
  {
    name: "James & Victoria Hartwell",
    role: "Anniversary Celebration",
    text: "We celebrated our 25th anniversary here and it was simply magical. From the champagne welcome to the rose-petal turndown service, every moment was thoughtfully curated. We will treasure these memories forever.",
    rating: 5,
  },
  {
    name: "Dr. Sophia Chen",
    role: "Medical Conference Attendee",
    text: "The conference facilities are world-class, and the transition from productive meetings to the serene spa and exquisite dining was seamless. A perfect blend of business and luxury.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(goNext, 6000);
    return () => clearInterval(timer);
  }, [goNext]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section id="testimonials" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="text-xs tracking-[0.4em] text-gold-dark uppercase">
            Guest Experiences
          </span>
          <h2 className="mt-4 font-serif text-4xl text-charcoal md:text-5xl text-balance">
            What Our Guests Say
          </h2>
        </motion.div>

        {/* Testimonial Slider */}
        <div className="relative">
          <div className="overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="flex flex-col items-center text-center"
              >
                <Quote className="mb-6 h-10 w-10 text-gold/40" />

                {/* Stars */}
                <div className="mb-6 flex gap-1">
                  {Array.from({ length: testimonials[current].rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-gold text-gold"
                      />
                    )
                  )}
                </div>

                <blockquote className="font-serif text-xl leading-relaxed text-charcoal italic md:text-2xl text-pretty">
                  &ldquo;{testimonials[current].text}&rdquo;
                </blockquote>

                <div className="mt-8">
                  <p className="font-serif text-lg text-charcoal">
                    {testimonials[current].name}
                  </p>
                  <p className="mt-1 text-sm tracking-wide text-muted-foreground">
                    {testimonials[current].role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="mt-12 flex items-center justify-center gap-6">
            <button
              onClick={goPrev}
              className="flex h-10 w-10 items-center justify-center border border-charcoal/20 text-charcoal transition-all hover:border-gold hover:text-gold"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-2 transition-all duration-300 ${
                    i === current
                      ? "w-8 bg-gold"
                      : "w-2 bg-charcoal/20 hover:bg-gold/50"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              className="flex h-10 w-10 items-center justify-center border border-charcoal/20 text-charcoal transition-all hover:border-gold hover:text-gold"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
