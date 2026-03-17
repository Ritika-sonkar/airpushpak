import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import img1 from "@/assets/gallery1.png";
import img2 from "@/assets/gallery2.png";
import img3 from "@/assets/gallery3.jpg";
import img4 from "@/assets/gallery4.jpg";
import img5 from "@/assets/gallery5.jpg";
import img6 from "@/assets/gallery6.jpg";

import img9 from "@/assets/gallery9.jpg";

import img11 from "@/assets/gallery11.jpg";
import img12 from "@/assets/gallery12.jpg";

const original = [
  { name: "Flower Shower", image: img1 },
  { name: "Our Flights", image: img2 },
  { name: "Seating", image: img3 },
  { name: "Our Flight" ,image: img5 },
  { name: "Rescue Mission", image: img6 },
  { name: "Our Flight", image: img12 },
  { name: "Wedding" ,image: img9 },
  { name: "Seating", image: img4 },
  { name: "Our Flight" ,image: img11 }, 
];

const DestinationSlider = () => {
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const length = original.length;

  const extended = [...original, ...original];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // reset
  useEffect(() => {
    if (index === length) {
      setTimeout(() => {
        setIsAnimating(false);
        setIndex(0);
      }, 2000); 

      setTimeout(() => {
        setIsAnimating(true);
      }, 2050);
    }
  }, [index, length]);

  return (
    <section id="gallery" className="py-28 bg-[#0f1115] overflow-hidden">
      <div className="max-w-[90%] mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white">
            OUR GALLERY
          </h2>
        </div>

        <div className="relative overflow-hidden">

          <motion.div
            drag="x"
            dragConstraints={{ left: -1000, right: 0 }}
            animate={{ x: `-${index * 33.333}%` }}
            transition={
              isAnimating
                ? { duration: 2, ease: "easeInOut" }
                : { duration: 0 }
            }
            className="flex cursor-grab active:cursor-grabbing"
          >
            {extended.map((dest, i) => (
              <div key={i} className="min-w-[33.333%] px-5">
                <div className="group relative h-[500px] rounded-3xl overflow-hidden">

                  {/* Glow */}
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-16 
                  bg-yellow-500/20 blur-3xl opacity-0 
                  group-hover:opacity-100 transition-all duration-1000" />

                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="absolute inset-0 w-full h-full object-cover
                    transition-transform duration-[2000ms]
                    group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-black/60 
                  group-hover:bg-black/40 transition-all duration-1000" />

                  <div className="absolute bottom-8 left-8 z-10">
                    <h3 className="text-2xl font-semibold text-white">
                      {dest.name}
                    </h3>
                    <p className="text-yellow-400 text-sm">
                      {dest.passengers}
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </motion.div>

        </div>

        {/* DOTS */}
        <div className="flex justify-center mt-10 gap-3">
          {original.map((_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-500 ${
                index % length === i
                  ? "bg-yellow-500 scale-125"
                  : "bg-gray-500"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default DestinationSlider;
