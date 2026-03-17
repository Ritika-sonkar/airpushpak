import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { ArrowUpRight, Wifi, Wind, ShieldCheck } from "lucide-react";

import privateJetImg from "@/assets/priv3.jpg";
// Add these two images to your assets folder
import jetInteriorImg from "@/assets/priv1.jpg";
import jetRunwayImg from "@/assets/priv2.jpg";


gsap.registerPlugin(ScrollTrigger);

interface Amenity {
  icon: React.FC<LucideProps>;
  label: string;
}

const amenities: Amenity[] = [
  { icon: Wifi,       label: "Inflight Wi-Fi"       },
  { icon: Wind,       label: "Climate Controlled"   },
  { icon: ShieldCheck,label: "Certified Safety"     },
];

const PrivateJetSection: React.FC = () => {
  const sectionRef   = useRef<HTMLElement>(null);
  const eyebrowRef   = useRef<HTMLDivElement>(null);
  const headingRef   = useRef<HTMLHeadingElement>(null);
  const bodyRef      = useRef<HTMLDivElement>(null);
  const ctaRef       = useRef<HTMLDivElement>(null);
  const imgLargeRef  = useRef<HTMLDivElement>(null);
  const imgTopRef    = useRef<HTMLDivElement>(null);
  const imgBottomRef = useRef<HTMLDivElement>(null);
  const tagRef       = useRef<HTMLDivElement>(null);
  const lineRef      = useRef<HTMLDivElement>(null);
  const statsRef     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── EYEBROW + LINE ────────────────────────────────────────────
      gsap.fromTo(
        eyebrowRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%", toggleActions: "play none none none" },
        }
      );

      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1, duration: 1.2, ease: "power3.inOut",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" },
        }
      );

      // ── HEADING chars split-like stagger ─────────────────────────
      gsap.fromTo(
        headingRef.current,
        { y: 70, opacity: 0, skewY: 3 },
        {
          y: 0, opacity: 1, skewY: 0, duration: 1.3, ease: "power4.out",
          scrollTrigger: { trigger: headingRef.current, start: "top 82%", toggleActions: "play none none none" },
        }
      );

      // ── BODY CONTENT ──────────────────────────────────────────────
      if (bodyRef.current) {
        gsap.fromTo(
          Array.from(bodyRef.current.children),
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.14, duration: 1.0, ease: "power3.out",
            scrollTrigger: { trigger: bodyRef.current, start: "top 82%", toggleActions: "play none none none" },
          }
        );
      }

      // ── CTA BUTTON ────────────────────────────────────────────────
      gsap.fromTo(
        ctaRef.current,
        { y: 25, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.1,
          scrollTrigger: { trigger: ctaRef.current, start: "top 88%", toggleActions: "play none none none" },
        }
      );

      // ── LARGE IMAGE slides from right ─────────────────────────────
      gsap.fromTo(
        imgLargeRef.current,
        { x: 80, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1.4, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" },
        }
      );

      // ── SMALL TOP IMAGE slides from bottom-right ──────────────────
      gsap.fromTo(
        imgTopRef.current,
        { y: 50, x: 30, opacity: 0 },
        {
          y: 0, x: 0, opacity: 1, duration: 1.2, delay: 0.2, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 72%", toggleActions: "play none none none" },
        }
      );

      // ── SMALL BOTTOM IMAGE slides from top-right ──────────────────
      gsap.fromTo(
        imgBottomRef.current,
        { y: -50, x: 30, opacity: 0 },
        {
          y: 0, x: 0, opacity: 1, duration: 1.2, delay: 0.35, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 72%", toggleActions: "play none none none" },
        }
      );

      // ── FLOATING TAG reveal ───────────────────────────────────────
      gsap.fromTo(
        tagRef.current,
        { scale: 0.7, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.8, delay: 0.5, ease: "back.out(1.8)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
        }
      );

      // ── STATS COUNTER FEEL ────────────────────────────────────────
      gsap.fromTo(
        statsRef.current ? Array.from(statsRef.current.children) : [],
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.15, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: statsRef.current, start: "top 88%", toggleActions: "play none none none" },
        }
      );

      // ── IMAGE PARALLAX (scrub) ────────────────────────────────────
      [imgLargeRef, imgTopRef, imgBottomRef].forEach((ref) => {
        const img = ref.current?.querySelector("img");
        if (!img) return;
        gsap.fromTo(
          img,
          { y: -18 },
          {
            y: 18, ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1.8 },
          }
        );
      });

      // ── HOVER: large image shine sweep ───────────────────────────
      const largeCard = imgLargeRef.current;
      if (largeCard) {
        const shine = largeCard.querySelector(".shine") as HTMLElement | null;
        largeCard.addEventListener("mouseenter", () => {
          if (shine) gsap.fromTo(shine, { x: "-100%" }, { x: "200%", duration: 0.7, ease: "power2.inOut" });
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
    id="privatejet"
      ref={sectionRef}
      className="relative py-36 overflow-hidden bg-gradient-to-br from-[#f5f1ea] via-[#f3ede4] to-[#efe6db]"
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 75% 50%, rgba(198,161,91,0.08) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-[88%] mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* ── LEFT: CONTENT ── */}
          <div className="flex flex-col">

            {/* Eyebrow */}
            <div ref={eyebrowRef} className="inline-flex items-center gap-3 mb-7 w-fit">
              <span className="block w-8 h-px bg-[#9E2A2B]" />
              <p className="text-[#9E2A2B] tracking-[0.28em] uppercase text-xs font-semibold">
                Private Jet Charter
              </p>
            </div>

            {/* Decorative line */}
            <div
              ref={lineRef}
              className="h-px w-16 bg-gradient-to-r from-[#C6A15B] to-transparent mb-8"
            />

            {/* Heading */}
            <h2
              ref={headingRef}
              className="text-[2.85rem] md:text-[3.5rem] font-bold leading-[1.1] tracking-tight text-gray-900 mb-8"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Fly Above the{" "}
              <span
                className="italic"
                style={{
                  background: "linear-gradient(135deg, #C6A15B 0%, #E6C98A 50%, #C6A15B 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Ordinary
              </span>
            </h2>

            {/* Body */}
            <div ref={bodyRef} className="flex flex-col gap-4 mb-9">
              <p className="text-gray-600 text-[15px] leading-relaxed max-w-md">
                Experience uncompromising luxury with Air Pushpak's private jet charter service.
                Designed for business leaders and discerning travelers who demand privacy,
                flexibility, and seamless comfort at 40,000 feet.
              </p>

              {/* Amenity pills */}
              <div className="flex flex-wrap gap-3 mt-2">
                {amenities.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                    border border-[#C6A15B]/40 bg-[#C6A15B]/10
                    text-[#9E2A2B] text-xs tracking-wide font-medium"
                  >
                    <Icon size={13} className="opacity-80" />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="flex gap-10 mb-11">
              {[
                { value: "10+", label: "Aircraft Types"   },
                { value: "24/7",label: "Availability"     },
                { value: "100%",label: "DGCA Compliant"   },
              ].map(({ value, label }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span
                    className="text-3xl font-bold"
                    style={{
                      background: "linear-gradient(135deg, #C6A15B, #E6C98A)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {value}
                  </span>
                  <span className="text-gray-500 text-[11.5px] tracking-widest uppercase font-medium">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div ref={ctaRef}>
              <a
                href="#contact"
                className="inline-flex items-center gap-3
                px-9 py-[14px] rounded-full
                bg-gradient-to-r from-[#C6A15B] to-[#E6C98A]
                text-black text-sm font-semibold tracking-wide
                shadow-lg shadow-[#C6A15B]/20
                hover:shadow-[#C6A15B]/40 hover:scale-105
                transition-all duration-300 w-fit"
              >
                Enquire Now
                <ArrowUpRight size={16} />
              </a>
            </div>

          </div>

          {/* ── RIGHT: IMAGE COLLAGE ── */}
          <div className="relative h-[580px] lg:h-[640px]">

            {/* LARGE image — left, full height */}
            <div
              ref={imgLargeRef}
              className="absolute left-0 top-0 w-[60%] h-full rounded-2xl overflow-hidden shadow-2xl cursor-pointer"
              style={{ willChange: "transform" }}
            >
              <img
                src={privateJetImg}
                alt="Private Jet Charter"
                className="w-full h-full object-cover scale-110"
                style={{ willChange: "transform" }}
              />
              {/* Shine sweep overlay */}
              <div className="shine absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none" />
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* TOP-RIGHT small image */}
            <div
              ref={imgTopRef}
              className="absolute right-0 top-0 w-[37%] h-[47%] rounded-2xl overflow-hidden shadow-xl"
              style={{ willChange: "transform" }}
            >
              <img
                src={jetInteriorImg}
                alt="Jet Interior"
                className="w-full h-full object-cover scale-110"
                style={{ willChange: "transform" }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />
            </div>

            {/* BOTTOM-RIGHT small image */}
            <div
              ref={imgBottomRef}
              className="absolute right-0 bottom-0 w-[37%] h-[47%] rounded-2xl overflow-hidden shadow-xl"
              style={{ willChange: "transform" }}
            >
              <img
                src={jetRunwayImg}
                alt="Private Jet Runway"
                className="w-full h-full object-cover scale-110"
                style={{ willChange: "transform" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black/20 pointer-events-none" />
            </div>

            {/* Floating tag — overlapping the two right images */}
            <div
              ref={tagRef}
              className="absolute right-[2%] top-[47.5%] -translate-y-1/2
              bg-white/90 backdrop-blur-md
              border border-[#C6A15B]/40
              rounded-xl px-4 py-3 shadow-xl z-20
              flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-[#9E2A2B] animate-pulse" />
              <span className="text-[#9E2A2B] text-xs font-semibold tracking-widest uppercase">
                Available 24/7
              </span>
            </div>

            {/* Decorative corner bracket — top-left of large image */}
            <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-[#C6A15B]/40 rounded-tl-lg pointer-events-none z-10" />
            <div className="absolute -bottom-3 -left-3 w-10 h-10 border-b-2 border-l-2 border-[#C6A15B]/40 rounded-bl-lg pointer-events-none z-10" />

          </div>

        </div>
      </div>
    </section>
  );
};

export default PrivateJetSection;