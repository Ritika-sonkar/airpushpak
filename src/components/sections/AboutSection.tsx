import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { Shield, Award, Heart, Target } from "lucide-react";



gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description:
      "DGCA compliant operations with rigorous maintenance protocols.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Premium service standards upheld in every flight operation.",
  },
  {
    icon: Heart,
    title: "Devotion",
    description:
      "Committed to sacred pilgrimage journeys with precision and care.",
  },
  {
    icon: Target,
    title: "Precision",
    description:
      "Expert mountain flying with unmatched operational accuracy.",
  },
];

export default function AboutPreview() {

  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const cardsRef = useRef([]);

  cardsRef.current = [];

  const addCard = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useEffect(() => {

    const ctx = gsap.context(() => {

      // LEFT TEXT CINEMATIC REVEAL
      gsap.fromTo(
        leftRef.current.children,
        {
          y: 60,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.4,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftRef.current,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );

      // CARDS SCALE REVEAL (moving toward user)
      gsap.fromTo(
        cardsRef.current,
        {
          scale: 0.85,
          opacity: 0,
          y: 40
        },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1.3,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none"
          }
        }
      );

      // GRADUAL TEXT COLOR CHANGE ON SCROLL
      gsap.to(".scroll-text", {
        color: "#C6A15B",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 30%",
          scrub: true
        }
      });

      // PREMIUM HOVER EFFECT
      cardsRef.current.forEach(card => {

        const hover = gsap.timeline({ paused: true });

        hover.to(card, {
          scale: 1.05,
          y: -8,
          boxShadow: "0px 25px 60px rgba(198,161,91,0.25)",
          duration: 0.35,
          ease: "power2.out"
        });

        card.addEventListener("mouseenter", () => hover.play());
        card.addEventListener("mouseleave", () => hover.reverse());

      });

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  return (
    <section
    id="about"
      ref={sectionRef}
      className="relative py-36 overflow-hidden bg-[#0f1115]"
    >

      <div className="max-w-[85%] mx-auto">

        <div className="grid lg:grid-cols-2 gap-24 items-center">

          {/* LEFT SIDE */}
          <div ref={leftRef}>

            <p className="scroll-text text-[#9E2A2B] font-medium tracking-[0.25em] uppercase text-sm mb-6">
              About Us
            </p>

            <h2 className="scroll-text text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              About Air Pushpak{" "}
              <span className="scroll-text text-[#C6A15B]">
                Aviation
              </span>
            </h2>

            <blockquote className="border-l-4 border-[#C6A15B] pl-6 my-10">
              <p className="scroll-text text-gray-300 italic text-lg leading-relaxed">
                “Where devotion meets precision, and every flight is guided by
                safety, integrity, and excellence.”
              </p>
            </blockquote>

            <p className="scroll-text text-gray-400 leading-relaxed mb-6 text-[15px]">
              Air Pushpak Aviation specializes in premium helicopter charter
              services across India. From sacred Char Dham pilgrimage operations
              to VIP corporate transport and emergency medical services, we
              deliver excellence in every journey.
            </p>

            <p className="scroll-text text-gray-400 leading-relaxed mb-10 text-[15px]">
              Our commitment to safety, combined with state-of-the-art aircraft
              and experienced mountain pilots, makes us the trusted choice for
              discerning travelers seeking reliability and luxury in aviation.
            </p>

            <a
              href="#services"
              className="inline-block px-10 py-4
              bg-gradient-to-r from-[#C6A15B] to-[#E6C98A]
              text-black font-semibold
              rounded-full shadow-lg
              hover:scale-105
              transition-all duration-300"
            >
              Check Our Services
            </a>

          </div>

          {/* RIGHT SIDE CARDS */}
          <div className="grid grid-cols-2 gap-8">

            {values.map((value, index) => (

              <div
                key={index}
                ref={addCard}
                className="p-8 rounded-2xl
                bg-[#1a1d23]
                border border-[#C6A15B]/10
                shadow-lg"
              >

                <div className="w-14 h-14 rounded-full
                bg-[#C6A15B]/10
                flex items-center justify-center mb-5">

                  <value.icon className="text-[#C6A15B]" size={26} />

                </div>

                <h3 className="scroll-text text-lg font-semibold text-white mb-3">
                  {value.title}
                </h3>

                <p className="scroll-text text-gray-400 text-sm leading-relaxed">
                  {value.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}
