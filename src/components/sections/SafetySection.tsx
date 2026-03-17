import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Cloud, Wrench, FileCheck, Users, Radio } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const safetyPillars = [
  {
    icon: Cloud,
    title: "Weather Intelligence",
    description:
      "Real-time meteorological monitoring and advanced go/no-go decision protocols for safe mountain flying.",
  },
  {
    icon: Wrench,
    title: "Maintenance Excellence",
    description:
      "Aircraft maintained beyond regulatory requirements with continuous engineering supervision.",
  },
  {
    icon: FileCheck,
    title: "Regulatory Compliance",
    description:
      "Full DGCA adherence aligned with international aviation safety standards.",
  },
  {
    icon: Users,
    title: "Crew Training",
    description:
      "Ongoing advanced simulation and mountain operations training programs.",
  },
  {
    icon: Radio,
    title: "Communication Systems",
    description:
      "Redundant encrypted communication networks for mission-critical operations.",
  },
  {
    icon: Shield,
    title: "Standard Operating Procedures",
    description:
      "Mission-specific SOPs ensuring structured execution across all operations.",
  },
];

export default function Safety() {

  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  cardsRef.current = [];

  const addCard = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useEffect(() => {

    // IMPORTANT: wait for DOM render
    setTimeout(() => {

      gsap.fromTo(
        cardsRef.current,
        {
          y: 50,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );

    }, 100);

  }, []);

  return (
    <section
    id="safety"
      ref={sectionRef}
      className="py-36
      bg-gradient-to-br
      from-[#f8f6f1]
      via-[#f3efe6]
      to-[#ebe5d7]"
    >

      <div className="max-w-[85%] mx-auto">

        {/* HEADER */}
        <div className="text-center mb-24">

          <span className="text-[#9E2A2B]
          text-sm tracking-[0.4em] uppercase block mb-4">

            Our Commitment

          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">

            Safety <span className="text-[#C6A15B]">First</span>

          </h2>

          <p className="text-gray-700 text-lg max-w-2xl mx-auto">

            Every flight begins and ends with an unwavering commitment to operational excellence.

          </p>

        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">

          {safetyPillars.map((pillar, index) => (

            <div
              key={index}
              ref={addCard}
              className="p-10 rounded-2xl
              bg-white
              border border-[#E8DFC8]
              shadow-lg"
            >

              <div className="w-16 h-16 rounded-full
              bg-[#C6A15B]/10 flex items-center justify-center mb-6">

                <pillar.icon
                  className="text-[#C6A15B]"
                  size={28}
                />

              </div>

              <h3 className="text-xl font-semibold text-black mb-4">

                {pillar.title}

              </h3>

              <p className="text-gray-700 text-sm">

                {pillar.description}

              </p>

            </div>

          ))}

        </div>

        {/* TRUST BLOCK */}

        <div className="mt-28">

          <div className="p-16 rounded-3xl
          bg-white
          shadow-xl
          border border-[#E8DFC8]
          text-center">

            <Shield
              className="text-[#C6A15B] mx-auto mb-8"
              size={52}
            />

            <p className="text-3xl font-serif text-black">

              "Your safety is not just our priority —
              it's our obsession."

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
