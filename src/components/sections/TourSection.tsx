import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import dhamVideo from "@/assets/dham4.mp4";

const TourPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
    id="tour"
      ref={ref}
      className="relative min-h-[800px] flex items-center justify-center overflow-hidden"
    >
      {/* ================= VIDEO BACKGROUND ================= */}
      <video
        src={dhamVideo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Premium Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />

      {/* Subtle Shine Layer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,0,0.15),transparent_60%)]" />

      {/* ================= CONTENT ================= */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-6xl mx-auto px-6 text-center"
      >
        {/* Top Label */}
        <p className="text-yellow-400 tracking-[0.3em] uppercase text-sm mb-6">
          Premium Pilgrimage Aviation
        </p>

        {/* Heading */}
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">
          Divine Journeys to{" "}
          <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-300 bg-clip-text text-transparent">
            Do & Char Dham
          </span>
        </h2>

        {/* Description */}
        <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
          Experience the most sacred Himalayan shrines with our premium
          helicopter tours. Seamless coordination, VIP darshan,
          and unmatched aviation excellence for Do Dham and Char Dham Yatra.
        </p>

        {/* Premium Dham Badges */}
        <div className="flex flex-wrap justify-center gap-5 mb-12">
          {[
            "Yamunotri",
            "Gangotri",
            "Kedarnath",
            "Badrinath",
          ].map((dham) => (
            <motion.span
              key={dham}
              whileHover={{ scale: 1.1 }}
              className="
                px-6 py-3
                bg-white/10
                backdrop-blur-md
                border border-white/20
                rounded-full
                text-white
                text-sm md:text-base
                font-semibold
                tracking-wide
                shadow-lg
                transition-all duration-300
                hover:bg-yellow-400
                hover:text-black
                cursor-pointer
              "
            >
              {dham}
            </motion.span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            to="tour-packages"
            className="
              px-10 py-4
              bg-gradient-to-r from-yellow-500 to-yellow-400
              text-black font-semibold
              rounded-full
              shadow-xl
              hover:scale-105 hover:shadow-2xl
              transition-all duration-300
            "
          >
            Explore Tour Packages
          </Link>

          <Link
            to="tour-packages"
            className="
              inline-flex items-center gap-3
              px-10 py-4
              border border-white
              text-white font-semibold
              rounded-full
              hover:bg-white hover:text-black
              transition-all duration-300
            "
          >
            Explore Char Dham
            <motion.div
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight size={20} />
            </motion.div>
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default TourPreview;
