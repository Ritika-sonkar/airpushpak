import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import map from "@/assets/india-map.gif";

gsap.registerPlugin(ScrollTrigger);

/* ── Flight route — plane travels this circuit ─────────────── */
const flightRoute = [
  { name: "Dehradun",  x: 112, y: 138 },
  { name: "Delhi",     x: 148, y: 150 },
  { name: "Kolkata",   x: 250, y: 238 },
  { name: "Guwahati",  x: 282, y: 185 },
  { name: "Hyderabad", x: 142, y: 325 },
  { name: "Chennai",   x: 150, y: 385 },
  { name: "Kochi",     x: 110, y: 412 },
  { name: "Mumbai",    x:  68, y: 292 },
  { name: "Jaipur",    x: 108, y: 175 },
  { name: "Dehradun",  x: 112, y: 138 }, // close loop
];

/* ── 10 coverage dots shown on the map ─────────────────────── */
const coverageDots = [
  { x: 148, y: 150, tier: "lg" }, // Delhi
  { x:  68, y: 292, tier: "lg" }, // Mumbai
  { x: 250, y: 238, tier: "lg" }, // Kolkata
  { x: 150, y: 385, tier: "lg" }, // Chennai
  { x: 110, y: 412, tier: "md" }, // Kochi
  { x: 142, y: 325, tier: "md" }, // Hyderabad
  { x: 282, y: 185, tier: "md" }, // Guwahati
  { x: 108, y: 175, tier: "md" }, // Jaipur
  { x: 112, y: 138, tier: "md" }, // Dehradun
  { x:  90, y:  78, tier: "sm" }, // Srinagar/Leh
];

/* Build SVG path string from route */
const routeD = flightRoute
  .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x},${p.y}`)
  .join(" ");

const stats = [
  { number: "500+",   label: "Cities Covered"     },
  { number: "28",     label: "States & UTs Served" },
  { number: "10K+",   label: "Flights Completed"   },
  { number: "24 / 7", label: "Operational Support" },
];

const highlights = [
  "Himalayan pilgrimage routes",
  "Metro & tier-2 executive transfers",
  "Offshore platform logistics",
  "Remote rescue & emergency ops",
  "Corporate & VVIP delegation charter",
  "Electoral campaign coverage",
];

/* ═══════════════════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════════════════ */
const Serve = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const mapRef     = useRef<HTMLDivElement>(null);
  const statsRef   = useRef<HTMLDivElement>(null);
  const trailRef   = useRef<SVGPathElement>(null);
  const planeRef   = useRef<SVGGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* ── Text slides in from left ── */
      if (textRef.current) {
        gsap.fromTo(Array.from(textRef.current.children),
          { x: -80, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      /* ── Map slides in from right ── */
      if (mapRef.current) {
        gsap.fromTo(mapRef.current,
          { x: 90, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 1.3, ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      /* ── Stats fade up ── */
      if (statsRef.current) {
        gsap.fromTo(Array.from(statsRef.current.children),
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      /* ── Coverage dots pop in ── */
      gsap.fromTo(".serve-dot",
        { scale: 0, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 0.45, stagger: 0.06, ease: "back.out(2.2)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 62%",
            toggleActions: "play none none none",
          },
        }
      );

      /* ── Grow line ── */
      gsap.fromTo(".serve-grow-line",
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1, duration: 1.1, ease: "power3.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            toggleActions: "play none none none",
          },
        }
      );

      /* ── Pulse rings on large dots ── */
      gsap.to(".serve-pulse-ring", {
        scale: 2.8, opacity: 0, duration: 2.0, ease: "power1.out",
        stagger: { each: 0.5, repeat: -1 },
      });

      /* ══════════════════════════════════════════════════════
         FLIGHT ANIMATION — starts after map slides in
      ══════════════════════════════════════════════════════ */
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 62%",
        once: true,
        onEnter: () => {
          if (!trailRef.current || !planeRef.current) return;

          /* Get actual SVG path length for perfect dash animation */
          const pathLen = trailRef.current.getTotalLength();

          /* Trail draws itself progressively, then resets */
          gsap.fromTo(trailRef.current,
            { strokeDasharray: pathLen, strokeDashoffset: pathLen },
            {
              strokeDashoffset: 0,
              duration: flightRoute.length * 1.4,
              ease: "none",
              repeat: -1,
              onRepeat: () => {
                gsap.set(trailRef.current, { strokeDashoffset: pathLen });
              },
            }
          );

          /* Position plane at start */
          gsap.set(planeRef.current, {
            x: flightRoute[0].x,
            y: flightRoute[0].y,
            rotation: 0,
          });

          /* Plane travels city → city with correct rotation */
          const planeTl = gsap.timeline({ repeat: -1, delay: 0.3 });

          flightRoute.forEach((point, i) => {
            if (i === 0) return;
            const prev  = flightRoute[i - 1];
            const angle = Math.atan2(point.y - prev.y, point.x - prev.x) * 180 / Math.PI + 90;

            planeTl
              .to(planeRef.current, {
                x: point.x,
                y: point.y,
                rotation: angle,
                duration: 1.4,
                ease: "power1.inOut",
                transformOrigin: "center center",
              })
              /* brief pause at each city — dot flashes gold */
              .to({}, { duration: 0.25 });
          });
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
    id="serve"
      ref={sectionRef}
      className="relative overflow-hidden py-28 md:py-36"
      style={{ backgroundColor: "#fdf6ec" }}
    >
      {/* Subtle grain texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* OM watermark */}
      <div
        className="absolute inset-0 flex items-center justify-start pl-[5%] pointer-events-none select-none overflow-hidden"
        style={{ zIndex: 0 }}
      >
        <span style={{
          fontFamily: "Georgia, serif",
          fontSize: "clamp(200px, 40vw, 600px)",
          lineHeight: 1,
          color: "rgba(198,161,91,0.055)",
          letterSpacing: "-0.04em",
        }}>
          ॐ
        </span>
      </div>

      <div className="max-w-[88%] mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ══ LEFT — TEXT ════════════════════════════════════ */}
          <div ref={textRef} className="flex flex-col gap-7">

            <p className="tracking-[0.38em] uppercase text-xs font-semibold" style={{ color: "#9E2A2B" }}>
              Pan-India Coverage
            </p>

            <h2
              className="text-5xl md:text-6xl font-bold leading-[1.08] tracking-tight"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#1a0f08" }}
            >
              Wherever India{" "}
              <span style={{
                background: "linear-gradient(135deg, #C6A15B, #e6a820)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                Calls,
              </span>
              <br />We Fly.
            </h2>

            <div
              className="serve-grow-line h-px w-16"
              style={{ background: "linear-gradient(to right, #C6A15B, #E6C98A, transparent)" }}
            />

            <p className="text-[15.5px] leading-relaxed max-w-md" style={{ color: "#6b5b45" }}>
              From the snowbound peaks of Kedarnath to the offshore rigs of the
              Arabian Sea — Air Pushpak Aviation operates across every terrain,
              every state, every season. No destination is too remote.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
              {highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span
                    className="mt-[7px] shrink-0 w-1.5 h-1.5 rounded-full"
                    style={{ background: "#C6A15B" }}
                  />
                  <span className="text-sm leading-relaxed" style={{ color: "#5a4a38" }}>{h}</span>
                </div>
              ))}
            </div>

            <div
              ref={statsRef}
              className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-4 pt-6"
              style={{ borderTop: "1px solid rgba(198,161,91,0.28)" }}
            >
              {stats.map((s, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span
                    className="text-3xl font-bold leading-none"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      color: i % 2 === 0 ? "#9E2A2B" : "#C6A15B",
                    }}
                  >
                    {s.number}
                  </span>
                  <span className="text-[11px] tracking-wide uppercase" style={{ color: "#9a8870" }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* ══ RIGHT — INDIA MAP ══════════════════════════════ */}
          <div
            ref={mapRef}
            className="relative flex items-center justify-center"
            style={{ minHeight: "520px" }}
          >

            {/* Soft gold radial glow BEHIND the map */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse 70% 75% at 52% 50%, rgba(198,161,91,0.13) 0%, transparent 68%)",
                zIndex: 0,
              }}
            />

            <svg
              viewBox="0 0 380 500"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full max-w-[460px] relative"
              style={{ overflow: "visible", zIndex: 1 }}
            >
              <defs>
                {/* Glow filter for dots */}
                <filter id="dotGlow" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Strong glow for the moving plane */}
                <filter id="planeGlow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Trail gradient — gold → transparent */}
                <linearGradient id="trailGrad" gradientUnits="userSpaceOnUse"
                  x1="112" y1="138" x2="108" y2="175">
                  <stop offset="0%"   stopColor="#C6A15B" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#9E2A2B" stopOpacity="0.5" />
                </linearGradient>
              </defs>

              {/* ── YOUR INDIA MAP IMAGE ───────────────────── */}
              <image
                href={map}
                x="0" y="0"
                width="380" height="500"
                preserveAspectRatio="xMidYMid meet"
                style={{ opacity: 1 }}
              />

              {/* ── STATIC DASHED ROUTE (always visible, subtle) ── */}
              <path
                d={routeD}
                fill="none"
                stroke="rgba(198,161,91,0.22)"
                strokeWidth="1"
                strokeDasharray="4 5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* ── ANIMATED TRAIL (draws progressively with plane) ── */}
              <path
                ref={trailRef}
                d={routeD}
                fill="none"
                stroke="url(#trailGrad)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  filter: "drop-shadow(0 0 3px rgba(198,161,91,0.6))",
                }}
              />

              {/* ── COVERAGE DOTS ─────────────────────────────── */}
              {coverageDots.map((dot, i) => {
                const r    = dot.tier === "lg" ? 5 : dot.tier === "md" ? 3.5 : 2.5;
                const isLg = dot.tier === "lg";
                const isMd = dot.tier === "md";
                return (
                  <g
                    key={i}
                    className="serve-dot"
                    style={{ transformOrigin: `${dot.x}px ${dot.y}px` }}
                  >
                    {/* Pulse ring — large dots only */}
                    {isLg && (
                      <circle
                        className="serve-pulse-ring"
                        cx={dot.x} cy={dot.y}
                        r={r + 1}
                        fill="none"
                        stroke="#9E2A2B"
                        strokeWidth="1"
                        opacity="0.5"
                        style={{ transformOrigin: `${dot.x}px ${dot.y}px` }}
                      />
                    )}
                    {/* Outer glow */}
                    <circle
                      cx={dot.x} cy={dot.y}
                      r={r + (isLg ? 3.5 : isMd ? 2.5 : 1.5)}
                      fill={isLg ? "rgba(158,42,43,0.14)" : "rgba(198,161,91,0.12)"}
                    />
                    {/* Main dot */}
                    <circle
                      cx={dot.x} cy={dot.y} r={r}
                      fill={isLg ? "#9E2A2B" : isMd ? "#C6A15B" : "rgba(198,161,91,0.65)"}
                      filter="url(#dotGlow)"
                    />
                    {/* Specular highlight */}
                    <circle
                      cx={dot.x - r * 0.28} cy={dot.y - r * 0.28}
                      r={r * 0.35}
                      fill="rgba(255,255,255,0.60)"
                    />
                  </g>
                );
              })}

              {/* ── MOVING PLANE / HELICOPTER ─────────────────── */}
              
              <g
                ref={planeRef}
                filter="url(#planeGlow)"
                style={{ transformOrigin: "0px 0px" }}
              >
                {/* Outer glow halo */}
                <circle r="9" fill="rgba(158,42,43,0.12)" />

                {/* Helicopter body — rotors suggest aircraft */}
                {/* Fuselage */}
                <ellipse rx="3" ry="7" fill="#9E2A2B" />

                {/* Main rotor blade — horizontal bar */}
                <rect x="-9" y="-1.5" width="18" height="3" rx="1.5" fill="#C6A15B" opacity="0.9" />

                {/* Tail rotor */}
                <rect x="-1.5" y="-12" width="3" height="7" rx="1.5" fill="#C6A15B" opacity="0.85" />

                {/* Centre hub */}
                <circle r="2.5" fill="#ffffff" opacity="0.9" />
                <circle r="1.2" fill="#9E2A2B" />
              </g>

              {/* ── MAP LEGEND ────────────────────────────────── */}
              <g transform="translate(6, 462)">
                <circle cx="7"  cy="7" r="4.5" fill="#9E2A2B" />
                <text x="16" y="11" fontSize="8.5" fill="rgba(90,74,56,0.72)" fontFamily="Georgia, serif">
                  Major hub
                </text>

                <circle cx="72" cy="7" r="3" fill="#C6A15B" />
                <text x="80" y="11" fontSize="8.5" fill="rgba(90,74,56,0.72)" fontFamily="Georgia, serif">
                  Secondary
                </text>

                <line x1="140" y1="7" x2="160" y2="7"
                  stroke="#C6A15B" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="165" y="11" fontSize="8.5" fill="rgba(90,74,56,0.72)" fontFamily="Georgia, serif">
                  Flight route
                </text>
              </g>

            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Serve;