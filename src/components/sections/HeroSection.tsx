import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroVideo from "@/assets/hero.mp4";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">

        <motion.div
          initial={{ opacity: 0, x: -120 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >

          {/* Tagline */}
          <p className="tracking-[0.3em] uppercase text-sm mb-6 text-primary">
            Premium Aviation Services
          </p>

          {/* Main Heading */}
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">
            Elevating Journeys{" "}
            <span className="text-gold-gradient">
              Beyond the Skies
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-12">
            Premium helicopter charter, pilgrimage aviation,
            emergency response, and executive private jet
            solutions across India.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">

            <a
              href="#services"
              className="px-10 py-4 bg-primary text-black font-semibold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Explore Services
            </a>

            <a
              href="#contact"
              className="px-10 py-4 border border-white text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300"
            >
              Book Charter
            </a>

          </div>

        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </div>

    </section>
  );
};

export default HeroSection;
