import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, XCircle, MapPin, ArrowRight, Plane } from "lucide-react";
import charDhamImg from "@/assets/dhamyatra.png";

gsap.registerPlugin(ScrollTrigger);

const itinerary = [
  { day: 1, title: "Dehradun", description: "Our services commences with Pick up from Dehradun Airport or Railway station on the previous day from the Char dham Yatra departure + drop to hotel Madhuban + overnight.", highlights: ["Airport Pickup", "Hotel Madhuban", "Overnight Stay"] },
  { day: 2, title: "Dehradun to Yamunotri", description: "Breakfast + store baggage + drop to helipad + Fly to Barkot + Drive to Yamunotri Cottages Kharshali + Lunch + Palki/Pony journey + Dinner + Overnight.", highlights: ["Helicopter Ride", "Palki/Pony", "Dinner"] },
  { day: 3, title: "Yamunotri to Gangotri", description: "Early departure + Fly to Harshil + Hotel transfer + Lunch + Drive to Gangotri Dham + Return after Darshan + Dinner + Overnight.", highlights: ["Harshil Transfer", "Gangotri Darshan"] },
  { day: 4, title: "Gangotri to Kedarnath", description: "Fly to Phata + Shuttle helicopter to Kedarnath + Walk to Hotel + Optional Bhairon Mandir trek + Evening Aarti + Dinner + Overnight.", highlights: ["Phata Shuttle", "Evening Aarti"] },
  { day: 5, title: "Kedarnath to Badrinath", description: "Rudra Abhishek Puja + Fly to Badrinath + Resort transfer + VIP Darshan + Mana Village (Optional) + Dinner + Overnight.", highlights: ["Rudra Abhishek", "VIP Darshan"] },
  { day: 6, title: "Badrinath to Dehradun", description: "Maha Abhishek Puja + Fly to Dehradun + Airport / Railway Drop. End of services.", highlights: ["Return Flight", "Airport Drop"] },
];

const inclusions = [
  "Helicopter transfers (Kedarnath & Badrinath sectors)",
  "Ground transportation for Yamunotri & Gangotri",
  "VIP darshan at all four temples",
  "5 nights accommodation (3-star equivalent)",
  "All meals (Breakfast, Lunch, Dinner)",
  "Experienced pilgrimage coordinator",
  "Temple puja arrangements",
  "Ground transfers at helipads",
  "Weather delay coverage (helicopter sectors)",
  "Dehradun hotel stay on Day 1",
];

const exclusions = [
  "Personal expenses",
  "Porter/pony charges at Yamunotri",
  "Travel insurance",
  "Anything not mentioned in inclusions",
  "Extra meals or room service",
  "Tips and gratuities",
];

const terms = [
  "Helicopter flights are subject to weather conditions and DGCA regulations.",
  "Ground transportation used for Yamunotri and Gangotri sectors.",
  "In case of weather delays, extended stay costs will be borne by passengers.",
  "VIP darshan is subject to temple authority approvals.",
  "Shuttle changes between Kedarnath and Badrinath as per weather.",
  "Porter charges at Yamunotri to be borne by the client.",
  "Valid ID proof required for all passengers.",
  "Weight limit applies for helicopter boarding.",
];

const route = ["Dehradun", "Yamunotri", "Gangotri", "Kedarnath", "Badrinath", "Dehradun"];

/* ── glass card style helper ─────────────────────────────────── */
const glass = (borderColor = "rgba(198,161,91,0.22)"): React.CSSProperties => ({
  background: "rgba(8, 5, 2, 0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  border: `1px solid ${borderColor}`,
  boxShadow: "0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
});

const glassGreen = (): React.CSSProperties => ({
  background: "rgba(5, 18, 12, 0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  border: "1px solid rgba(52,211,153,0.20)",
  boxShadow: "0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(52,211,153,0.06)",
});

const glassRed = (): React.CSSProperties => ({
  background: "rgba(18, 5, 5, 0.72)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  border: "1px solid rgba(248,113,113,0.20)",
  boxShadow: "0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(248,113,113,0.06)",
});

/* ═══════════════════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════════════════ */
const CharDhamPage = () => {
  const pageRef     = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const routeRef    = useRef<HTMLElement>(null);
  const inclExclRef = useRef<HTMLElement>(null);

  const dayRefs  = useRef<HTMLDivElement[]>([]);
  const inclRefs = useRef<HTMLSpanElement[]>([]);
  const exclRefs = useRef<HTMLSpanElement[]>([]);
  const termRefs = useRef<HTMLLIElement[]>([]);

  dayRefs.current  = [];
  inclRefs.current = [];
  exclRefs.current = [];
  termRefs.current = [];

  const addDay  = (el: HTMLDivElement | null)  => { if (el && !dayRefs.current.includes(el))  dayRefs.current.push(el); };
  const addIncl = (el: HTMLSpanElement | null) => { if (el && !inclRefs.current.includes(el)) inclRefs.current.push(el); };
  const addExcl = (el: HTMLSpanElement | null) => { if (el && !exclRefs.current.includes(el)) exclRefs.current.push(el); };
  const addTerm = (el: HTMLLIElement | null)   => { if (el && !termRefs.current.includes(el)) termRefs.current.push(el); };

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* hero entrance */
      if (heroTextRef.current) {
        gsap.fromTo(Array.from(heroTextRef.current.children),
          { y: 70, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.4, stagger: 0.16, ease: "power3.out", delay: 0.4 }
        );
      }

      /* route pills */
      gsap.fromTo(".cd-route-pill",
        { scale: 0.6, opacity: 0, y: 18 },
        { scale: 1, opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: "back.out(1.8)",
          scrollTrigger: { trigger: routeRef.current, start: "top 82%", toggleActions: "play none none none" } }
      );

      /* day cards alternate */
      dayRefs.current.forEach((card, i) => {
        gsap.fromTo(card,
          { x: i % 2 === 0 ? -90 : 90, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.1, ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 88%", toggleActions: "play none none none" } }
        );
      });

      /* day circles pop */
      gsap.utils.toArray<HTMLElement>(".cd-day-circle").forEach((el) => {
        gsap.fromTo(el, { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(2.2)",
            scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" } }
        );
      });

      /* inclusion text scrub */
      inclRefs.current.forEach((el) => {
        gsap.fromTo(el, { color: "#78716c" },
          { color: "#fbbf24", ease: "none",
            scrollTrigger: { trigger: el, start: "top 85%", end: "top 45%", scrub: 1.2 } }
        );
      });

      /* exclusion text scrub */
      exclRefs.current.forEach((el) => {
        gsap.fromTo(el, { color: "#78716c" },
          { color: "#f87171", ease: "none",
            scrollTrigger: { trigger: el, start: "top 85%", end: "top 45%", scrub: 1.2 } }
        );
      });

      /* terms slide */
      termRefs.current.forEach((el, i) => {
        gsap.fromTo(el,
          { x: -24, opacity: 0, color: "#6b7280" },
          { x: 0, opacity: 1, color: "#d4b896", duration: 0.85, ease: "power2.out", delay: i * 0.05,
            scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" } }
        );
      });

      /* incl/excl cards */
      gsap.fromTo(".cd-incl-card",
        { y: 55, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: inclExclRef.current, start: "top 80%", toggleActions: "play none none none" } }
      );

      /* grow lines */
      gsap.utils.toArray<HTMLElement>(".cd-grow-line").forEach((line) => {
        gsap.fromTo(line, { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 1.2, ease: "power3.inOut",
            scrollTrigger: { trigger: line, start: "top 88%", toggleActions: "play none none none" } }
        );
      });

      /* OM float */
      gsap.to(".cd-om", { y: -28, duration: 6, ease: "sine.inOut", repeat: -1, yoyo: true });

    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen overflow-x-hidden"
      style={{ backgroundColor: "#000000" }}
    >

      {/* ════ OM WATERMARK ════════════════════════════════════ */}
      <div
        className="cd-om pointer-events-none fixed inset-0 flex items-center justify-center select-none overflow-hidden"
        style={{ zIndex: 1 }}
      >
        <span
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "clamp(260px, 48vw, 700px)",
            lineHeight: 1,
            color: "rgba(224, 167, 43, 0.07)",
            letterSpacing: "-0.02em",
          }}
        >
          ॐ
        </span>
      </div>

      {/* ════ HERO ════════════════════════════════════════════ */}
      <section
        className="relative z-10 flex items-center justify-center overflow-hidden"
        style={{ height: "44vh", minHeight: "300px" }}
      >
        <img
          src={charDhamImg}
          alt="Char Dham"
          className="absolute inset-0 w-full h-full object-cover object-top"
          style={{ opacity: 0.5 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.01) 55%, #000000 100%)",
          }}
        />
        {/* subtle gold bloom */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "40%", left: "50%",
            transform: "translate(-50%, -50%)",
            width: "520px", height: "260px",
            background: "radial-gradient(ellipse, rgba(198,130,10,0.13) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />

        <Link
          to="/tour-packages#tourpackages"
          className="absolute bottom-7 left-7 z-20 inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
          style={{
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(198,161,91,0.32)",
            color: "#d4b896",
          }}
        >
          <ArrowLeft size={14} /> Back to Tour Packages
        </Link>

        <div
          ref={heroTextRef}
          className="relative z-10 text-center px-6 flex flex-col items-center gap-3"
        >
          <p className="tracking-[0.42em] uppercase text-[11px] font-semibold" style={{ color: "#C6A15B" }}>
            Air Pushpak Aviation
          </p>
          <h1
            className="text-5xl md:text-7xl font-bold leading-none tracking-tight"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              background: "linear-gradient(180deg, #ffffff 0%, #f0d898 40%, #C6A15B 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Char Dham Yatra
          </h1>
          <p
            className="text-base tracking-wide"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "rgba(214,175,105,0.75)" }}
          >
            6-Day Premium Helicopter Pilgrimage
          </p>
          <div className="mt-4 flex flex-col items-center gap-1.5">
            <span className="text-[9px] tracking-[0.35em] uppercase" style={{ color: "rgba(198,161,91,0.38)" }}>
              Scroll
            </span>
            <div
              className="w-px h-9"
              style={{ background: "linear-gradient(to bottom, rgba(198,161,91,0.45), transparent)" }}
            />
          </div>
        </div>
      </section>

      {/* ════ ROUTE ════════════════════════════════════════════ */}
      <section ref={routeRef} className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="tracking-[0.3em] uppercase text-xs font-semibold mb-2" style={{ color: "#9E2A2B" }}>
            Sacred Path
          </p>
          <h2
            className="text-4xl font-bold mb-3"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#f5e4c2" }}
          >
            Your Journey Route
          </h2>
          <div
            className="cd-grow-line h-px w-20 mx-auto mb-12"
            style={{ background: "linear-gradient(to right, #9E2A2B, #C6A15B)" }}
          />
          <div className="flex justify-center items-center gap-3 flex-wrap">
            {route.map((place, i, arr) => (
              <div key={`${place}-${i}`} className="flex items-center gap-3">
                <div
                  className="cd-route-pill flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm
                  transition-all duration-300 hover:scale-105 cursor-default"
                  style={{ ...glass(), color: "#e4d0a3" }}
                >
                  <MapPin size={15} style={{ color: "#C6A15B" }} />
                  {place}
                </div>
                {i !== arr.length - 1 && (
                  <Plane size={14} style={{ color: "rgba(198,161,91,0.55)" }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ ITINERARY ════════════════════════════════════════ */}
      <section className="py-10 relative z-10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="tracking-[0.3em] uppercase text-xs font-semibold mb-2" style={{ color: "#9E2A2B" }}>
              Day by Day
            </p>
            <h2
              className="text-4xl font-bold"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#f5e4c2" }}
            >
              Detailed Itinerary
            </h2>
            <div
              className="cd-grow-line h-px w-20 mx-auto mt-4"
              style={{ background: "linear-gradient(to right, #C6A15B, transparent)" }}
            />
          </div>

          <div className="relative">
            {/* Timeline spine */}
            <div
              className="absolute left-[34px] top-0 bottom-0 w-px hidden md:block"
              style={{
                background: "linear-gradient(to bottom, transparent 0%, rgba(198,161,91,0.28) 15%, rgba(198,161,91,0.28) 85%, transparent 100%)",
              }}
            />

            <div className="space-y-9">
              {itinerary.map((day, i) => (
                <div
                  key={day.day}
                  ref={addDay}
                  className="flex gap-6 md:gap-8 items-start"
                  style={{ willChange: "transform" }}
                >
                  {/* Day circle */}
                  <div
                    className="cd-day-circle shrink-0 w-[68px] h-[68px] rounded-full flex flex-col items-center justify-center font-bold text-white z-10"
                    style={{
                      background: i % 2 === 0
                        ? "linear-gradient(135deg, #C6A15B 0%, #d97706 100%)"
                        : "linear-gradient(135deg, #9E2A2B 0%, #b91c1c 100%)",
                      boxShadow: i % 2 === 0
                        ? "0 0 18px rgba(198,161,91,0.40), 0 4px 18px rgba(0,0,0,0.7)"
                        : "0 0 18px rgba(158,42,43,0.40), 0 4px 18px rgba(0,0,0,0.7)",
                    }}
                  >
                    <span className="text-[9px] tracking-widest uppercase opacity-70">Day</span>
                    <span className="text-2xl leading-none">{day.day}</span>
                  </div>

                  {/* Card */}
                  <div
                    className="relative flex-1 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-1"
                    style={{
                      ...glass(i % 2 === 0 ? "rgba(198,161,91,0.22)" : "rgba(158,42,43,0.22)"),
                    }}
                  >
                    {/* Top shimmer */}
                    <div
                      className="absolute top-0 inset-x-0 h-px rounded-t-2xl"
                      style={{
                        background: i % 2 === 0
                          ? "linear-gradient(to right, transparent, rgba(198,161,91,0.50), transparent)"
                          : "linear-gradient(to right, transparent, rgba(158,42,43,0.50), transparent)",
                      }}
                    />
                    <h3
                      className="text-2xl font-bold mb-2"
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#f5e4c2" }}
                    >
                      {day.title}
                    </h3>
                    <div
                      className="cd-grow-line h-px w-10 mb-4"
                      style={{
                        background: i % 2 === 0
                          ? "linear-gradient(to right, #C6A15B, transparent)"
                          : "linear-gradient(to right, #9E2A2B, transparent)",
                      }}
                    />
                    <p className="leading-relaxed text-[15px] mb-5" style={{ color: "rgba(212,184,134,0.80)" }}>
                      {day.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {day.highlights.map((h) => (
                        <span
                          key={h}
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{
                            background: i % 2 === 0 ? "rgba(198,161,91,0.12)" : "rgba(158,42,43,0.14)",
                            color: i % 2 === 0 ? "#d4a855" : "#e07878",
                            border: i % 2 === 0
                              ? "1px solid rgba(198,161,91,0.28)"
                              : "1px solid rgba(158,42,43,0.30)",
                          }}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════ INCLUSION / EXCLUSION ════════════════════════════ */}
      <section ref={inclExclRef} className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="tracking-[0.3em] uppercase text-xs font-semibold mb-2" style={{ color: "#9E2A2B" }}>
              Package Details
            </p>
            <h2
              className="text-4xl font-bold"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#f5e4c2" }}
            >
              What's Covered
            </h2>
            <div
              className="cd-grow-line h-px w-20 mx-auto mt-4"
              style={{ background: "linear-gradient(to right, #C6A15B, transparent)" }}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">

            {/* Inclusions */}
            <div className="cd-incl-card relative rounded-2xl p-10" style={glassGreen()}>
              <div
                className="absolute top-0 inset-x-0 h-px rounded-t-2xl"
                style={{ background: "linear-gradient(to right, transparent, rgba(52,211,153,0.50), transparent)" }}
              />
              <h3
                className="text-xl font-bold mb-6 flex items-center gap-3"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#6ee7b7" }}
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(52,211,153,0.15)" }}
                >
                  <CheckCircle size={15} style={{ color: "#34d399" }} />
                </span>
                Inclusions
              </h3>
              <div className="space-y-3">
                {inclusions.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 shrink-0" size={13} style={{ color: "#34d399" }} />
                    <span
                      ref={addIncl}
                      className="text-sm leading-relaxed"
                      style={{ color: "rgba(180,210,190,0.75)" }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Exclusions */}
            <div className="cd-incl-card relative rounded-2xl p-10" style={glassRed()}>
              <div
                className="absolute top-0 inset-x-0 h-px rounded-t-2xl"
                style={{ background: "linear-gradient(to right, transparent, rgba(248,113,113,0.50), transparent)" }}
              />
              <h3
                className="text-xl font-bold mb-6 flex items-center gap-3"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#fca5a5" }}
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(248,113,113,0.15)" }}
                >
                  <XCircle size={15} style={{ color: "#f87171" }} />
                </span>
                Exclusions
              </h3>
              <div className="space-y-3">
                {exclusions.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <XCircle className="mt-0.5 shrink-0" size={13} style={{ color: "#f87171" }} />
                    <span
                      ref={addExcl}
                      className="text-sm leading-relaxed"
                      style={{ color: "rgba(210,175,175,0.75)" }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Terms */}
          <div
            className="cd-incl-card relative max-w-3xl mx-auto rounded-2xl p-10"
            style={glass("rgba(198,161,91,0.20)")}
          >
            <div
              className="absolute top-0 inset-x-0 h-px rounded-t-2xl"
              style={{ background: "linear-gradient(to right, transparent, rgba(198,161,91,0.55), transparent)" }}
            />
            <h3
              className="text-xl font-bold mb-6 text-center"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#f5e4c2" }}
            >
              Terms &amp; Conditions
            </h3>
            <ul className="space-y-3">
              {terms.map((term, i) => (
                <li
                  key={i}
                  ref={addTerm}
                  className="flex items-start gap-3 text-sm leading-relaxed"
                >
                  <span className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: "#C6A15B" }} />
                  {term}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ════ CTA ══════════════════════════════════════════════ */}
      <section
        className="py-28 text-center relative z-10 overflow-hidden"
        style={{ borderTop: "1px solid rgba(198,161,91,0.10)" }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "rgba(44, 8, 8, 0.6)" }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 65% 70% at 50% 50%, rgba(180,100,10,0.10) 0%, transparent 70%)",
          }}
        />
        

        <div className="relative z-10 px-6">
          <p
            className="tracking-[0.35em] uppercase text-xs font-semibold mb-5"
            style={{ color: "rgba(198,161,91,0.60)" }}
          >
            Begin Your Pilgrimage
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-10"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              background: "linear-gradient(135deg, #ffffff 20%, #f0d898 55%, #C6A15B 90%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Ready to Begin Your Sacred Journey?
          </h2>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #C6A15B, #E6C98A)",
              color: "#150900",
              boxShadow: "0 6px 30px rgba(198,161,91,0.30), 0 0 0 1px rgba(198,161,91,0.25)",
            }}
          >
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default CharDhamPage;