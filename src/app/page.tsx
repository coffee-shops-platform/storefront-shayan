"use client";

import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { Services } from "@/components/Services/Services";
import { Banner } from "@/components/Banner/Banner";
import { AppStore } from "@/components/AppStore/AppStore";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { Footer } from "@/components/Footer/Footer";

/**
 * Home page – the only route in this app (/).
 * Composes all sections: Navbar → Hero → Services → Banner → AppStore → Testimonials → Footer.
 * All animations are now handled per-component via Framer Motion (AOS removed).
 */
export default function HomePage() {
  return (
    <div className="overflow-x-hidden bg-cream dark:bg-espresso-dark transition-colors duration-300">
      <Navbar />
      <Hero />
      <Services />
      <Banner />
      <AppStore />
      <Testimonials />
      <Footer />
    </div>
  );
}
