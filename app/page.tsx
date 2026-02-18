import { Navbar } from "@/components/hotel/navbar";
import { HeroSection } from "@/components/hotel/hero-section";
import { AboutSection } from "@/components/hotel/about-section";
import { RoomsSection } from "@/components/hotel/rooms-section";
import { AmenitiesSection } from "@/components/hotel/amenities-section";
import { GallerySection } from "@/components/hotel/gallery-section";
import { TestimonialsSection } from "@/components/hotel/testimonials-section";
import { BookingSection } from "@/components/hotel/booking-section";
import { Footer } from "@/components/hotel/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <RoomsSection />
      <AmenitiesSection />
      <GallerySection />
      <TestimonialsSection />
      <BookingSection />
      <Footer />
    </main>
  );
}
