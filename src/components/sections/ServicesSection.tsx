import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import charDhamImg from "@/assets/yatra.jpg";
import weddingImg from "@/assets/service-wedding.jpg";
import ambulanceImg from "@/assets/air-ambulance.jpg";
import eventsImg from "@/assets/events-helicopter.jpg";
import searchRescueImg from "@/assets/rescue.jpeg";
import aerialImg from "@/assets/aerial.jpeg";
import offshoreImg from "@/assets/offshore.jpg";
import delegationImg from "@/assets/delegation.jpg";
import consultingImg from "@/assets/consulting.jpg";
import flowerImg from "@/assets/flower-dropping.jpg";
import privateJetImg from "@/assets/private.jpg";
import bell407Img from "@/assets/elect.png";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { id: "char-dham-yatra",       title: "Helicopter for Char Dham Yatra",    image: charDhamImg    },
  { id: "sky-high-wedding",      title: "Sky High Wedding",                   image: weddingImg     },
  { id: "air-ambulance",         title: "Air Ambulance",                      image: ambulanceImg   },
  { id: "helicopter-events",     title: "Helicopter for Events",              image: eventsImg      },
  { id: "election-rotorcraft",   title: "Rotorcraft for Elections",           image: bell407Img     },
  { id: "flower-dropping",       title: "Flower Dropping Operations",         image: flowerImg      },
  { id: "search-rescue",         title: "Search & Rescue Missions",           image: searchRescueImg},
  { id: "offshore-transport",    title: "Offshore Transportation",            image: offshoreImg    },
  { id: "aerial-photography",    title: "Aerial Photography",                 image: aerialImg      },
  { id: "private-jet-charter",   title: "Private & Corporate Jet Charter",   image: privateJetImg  },
  { id: "delegation-charter",    title: "Delegation Charter",                 image: delegationImg  },
  { id: "aviation-consulting",   title: "Aviation Consulting",                image: consultingImg  },
];

const ServicesPreview = () => {
  const sectionRef  = useRef(null);
  const headerRef   = useRef(null);
  const gridRef     = useRef(null);
  const cardsRef    = useRef([]);

  cardsRef.current = [];
  const addCard = (el) => {
    if (el && !cardsRef.current.includes(el)) cardsRef.current.push(el);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── HEADER: words slide up one by one ──────────────────────────
      const headerChildren = Array.from(headerRef.current.children);

      gsap.fromTo(
        headerChildren,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // ── DECORATIVE LINE GROWS from center ─────────────────────────
      gsap.fromTo(
        ".services-divider",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.0,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      // ── CARDS: alternating reveal — odd from left, even from right ─
      cardsRef.current.forEach((card, i) => {
        const fromLeft = i % 2 === 0;

        gsap.fromTo(
          card,
          {
            x: fromLeft ? -60 : 60,
            opacity: 0,
            rotateY: fromLeft ? -8 : 8,
          },
          {
            x: 0,
            opacity: 1,
            rotateY: 0,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // ── IMAGE PARALLAX on each card ────────────────────────────────
      cardsRef.current.forEach((card) => {
        const img = card.querySelector(".card-img");
        if (!img) return;

        gsap.fromTo(
          img,
          { y: -20 },
          {
            y: 20,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          }
        );
      });

      // ── TITLE COLOR SHIFT on scroll (beige → red) ─────────────────
      gsap.to(".card-title", {
        color: "#9E2A2B",
        ease: "none",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 60%",
          end: "bottom 20%",
          scrub: 1.8,
        },
      });

      // ── HOVER ─────────────────────────────────────────────────────
      cardsRef.current.forEach((card) => {
        const img    = card.querySelector(".card-img");
        const arrow  = card.querySelector(".card-arrow");
        const strip  = card.querySelector(".card-strip");
        const tl     = gsap.timeline({ paused: true });

        tl.to(card,  { y: -12, boxShadow: "0 32px 70px rgba(158,42,43,0.22)", duration: 0.35, ease: "power2.out" }, 0)
          .to(img,   { scale: 1.08, duration: 0.6, ease: "power2.out" }, 0)
          .to(arrow, { x: 7, duration: 0.3, ease: "power2.out" }, 0)
          .to(strip, { backgroundColor: "#fdf8f2", duration: 0.3, ease: "none" }, 0);

        card.addEventListener("mouseenter", () => tl.play());
        card.addEventListener("mouseleave", () => tl.reverse());
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
    id="services"
      ref={sectionRef}
      className="py-28 pb-44 bg-gradient-to-br from-[#f5f1ea] via-[#f3ede4] to-[#efe6db] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* ── HEADER ── */}
        <div ref={headerRef} className="text-center mb-6">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 justify-center mb-5">
            <span className="block w-8 h-px bg-[#9E2A2B]" />
            <p className="text-[#9E2A2B] tracking-[0.28em] uppercase text-xs font-semibold">
              Our Services
            </p>
            <span className="block w-8 h-px bg-[#9E2A2B]" />
          </div>

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight tracking-tight">
            Premium Aviation{" "}
            <span className="text-[#9E2A2B]">Solutions</span>
          </h2>

          {/* Animated divider */}
          <div
            className="services-divider h-px w-24 mx-auto bg-gradient-to-r from-transparent via-[#C6A15B] to-transparent mb-6"
            style={{ transformOrigin: "center" }}
          />

          {/* Subtext */}
          <p className="text-gray-500 max-w-xl mx-auto text-[15px] leading-relaxed">
            Sacred pilgrimages, executive transport, emergency response,
            and luxury aviation — crafted with precision and excellence.
          </p>

        </div>

        {/* ── GRID ── */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16"
        >
          {services.map((service, index) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              ref={addCard}
              className="block rounded-3xl overflow-hidden shadow-md bg-white"
              style={{ willChange: "transform", transformStyle: "preserve-3d" }}
            >
              {/* IMAGE */}
              <div className="h-[320px] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="card-img w-full h-full object-cover"
                  style={{ willChange: "transform" }}
                />
              </div>

              {/* STRIP */}
              <div className="card-strip h-[90px] flex items-center justify-between px-6 bg-white border-t border-gray-100">
                <h3 className="card-title text-[15.5px] font-semibold text-gray-800 leading-snug pr-4">
                  {service.title}
                </h3>

                <span className="card-arrow flex-shrink-0 text-[#9E2A2B]">
                  <ArrowRight size={20} />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesPreview;