"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  roomType: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

export function BookingSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: "1",
    roomType: "deluxe",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.checkIn) {
      newErrors.checkIn = "Check-in date is required";
    }

    if (!formData.checkOut) {
      newErrors.checkOut = "Check-out date is required";
    } else if (formData.checkIn && formData.checkOut <= formData.checkIn) {
      newErrors.checkOut = "Check-out must be after check-in";
    }

    if (!formData.guests || parseInt(formData.guests) < 1) {
      newErrors.guests = "At least 1 guest is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const today = new Date().toISOString().split("T")[0];

  if (submitted) {
    return (
      <section id="booking" className="bg-charcoal py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-auto flex max-w-lg flex-col items-center px-6 text-center"
        >
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold">
            <Check className="h-10 w-10 text-gold" />
          </div>
          <h3 className="font-serif text-3xl text-cream">
            Reservation Received
          </h3>
          <p className="mt-4 leading-relaxed text-cream/60">
            Thank you, {formData.name}. Your booking request has been submitted
            successfully. Our concierge team will contact you at {formData.email}{" "}
            within 24 hours to confirm your reservation.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({
                name: "",
                email: "",
                checkIn: "",
                checkOut: "",
                guests: "1",
                roomType: "deluxe",
              });
            }}
            className="mt-8 border border-gold/40 px-8 py-3 text-xs tracking-widest text-gold uppercase transition-all hover:bg-gold hover:text-charcoal"
          >
            Make Another Reservation
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="booking" className="bg-charcoal py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="text-xs tracking-[0.4em] text-gold/80 uppercase">
            Reservations
          </span>
          <h2 className="mt-4 font-serif text-4xl text-cream md:text-5xl text-balance">
            Book Your Stay
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-cream/60 text-pretty">
            Reserve your sanctuary of luxury. Complete the form below and our
            concierge team will confirm your booking.
          </p>
        </motion.div>

        {/* Booking Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          noValidate
          className="border border-cream/10 p-8 md:p-12"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {/* Name */}
            <div className="md:col-span-2">
              <label
                htmlFor="name"
                className="mb-2 block text-xs tracking-widest text-cream/60 uppercase"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={`w-full border bg-transparent px-4 py-3.5 text-sm text-cream placeholder:text-cream/30 transition-colors focus:outline-none ${
                  errors.name
                    ? "border-destructive"
                    : "border-cream/15 focus:border-gold/60"
                }`}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div className="md:col-span-2">
              <label
                htmlFor="email"
                className="mb-2 block text-xs tracking-widest text-cream/60 uppercase"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={`w-full border bg-transparent px-4 py-3.5 text-sm text-cream placeholder:text-cream/30 transition-colors focus:outline-none ${
                  errors.email
                    ? "border-destructive"
                    : "border-cream/15 focus:border-gold/60"
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-destructive">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Check-in */}
            <div>
              <label
                htmlFor="checkIn"
                className="mb-2 block text-xs tracking-widest text-cream/60 uppercase"
              >
                Check-In
              </label>
              <input
                id="checkIn"
                name="checkIn"
                type="date"
                min={today}
                value={formData.checkIn}
                onChange={handleChange}
                className={`w-full border bg-transparent px-4 py-3.5 text-sm text-cream transition-colors focus:outline-none [color-scheme:dark] ${
                  errors.checkIn
                    ? "border-destructive"
                    : "border-cream/15 focus:border-gold/60"
                }`}
              />
              {errors.checkIn && (
                <p className="mt-1.5 text-xs text-destructive">
                  {errors.checkIn}
                </p>
              )}
            </div>

            {/* Check-out */}
            <div>
              <label
                htmlFor="checkOut"
                className="mb-2 block text-xs tracking-widest text-cream/60 uppercase"
              >
                Check-Out
              </label>
              <input
                id="checkOut"
                name="checkOut"
                type="date"
                min={formData.checkIn || today}
                value={formData.checkOut}
                onChange={handleChange}
                className={`w-full border bg-transparent px-4 py-3.5 text-sm text-cream transition-colors focus:outline-none [color-scheme:dark] ${
                  errors.checkOut
                    ? "border-destructive"
                    : "border-cream/15 focus:border-gold/60"
                }`}
              />
              {errors.checkOut && (
                <p className="mt-1.5 text-xs text-destructive">
                  {errors.checkOut}
                </p>
              )}
            </div>

            {/* Guests */}
            <div>
              <label
                htmlFor="guests"
                className="mb-2 block text-xs tracking-widest text-cream/60 uppercase"
              >
                Guests
              </label>
              <select
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full appearance-none border border-cream/15 bg-transparent px-4 py-3.5 text-sm text-cream transition-colors focus:border-gold/60 focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n} className="bg-charcoal text-cream">
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>

            {/* Room Type */}
            <div>
              <label
                htmlFor="roomType"
                className="mb-2 block text-xs tracking-widest text-cream/60 uppercase"
              >
                Room Type
              </label>
              <select
                id="roomType"
                name="roomType"
                value={formData.roomType}
                onChange={handleChange}
                className="w-full appearance-none border border-cream/15 bg-transparent px-4 py-3.5 text-sm text-cream transition-colors focus:border-gold/60 focus:outline-none"
              >
                <option value="deluxe" className="bg-charcoal text-cream">
                  Deluxe Room - $350/night
                </option>
                <option value="executive" className="bg-charcoal text-cream">
                  Executive Suite - $650/night
                </option>
                <option value="presidential" className="bg-charcoal text-cream">
                  Presidential Suite - $1,200/night
                </option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="mt-10 w-full bg-gold py-4 text-sm font-bold tracking-widest text-charcoal uppercase transition-all duration-300 hover:bg-gold-light"
          >
            Confirm Reservation
          </button>
        </motion.form>
      </div>
    </section>
  );
}
