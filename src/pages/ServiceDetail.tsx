import { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, CheckCircle, Phone, Shield, Award, Clock } from "lucide-react";
import FloatingLines from './FloatingLines';
import Hyperspeed from './Hyperspeed';
import PixelBlast from './PixelBlast';

import charDhamImg    from "@/assets/dham.png";
import weddingImg     from "@/assets/wedding-helicopter.jpg";
import ambulanceImg   from "@/assets/ambu.jpg";
import eventsImg      from "@/assets/events-helicopter.jpg";
import searchRescueImg from "@/assets/search-rescue.jpg";
import aerialImg      from "@/assets/aerial-photography.jpg";
import offshoreImg    from "@/assets/offshore.jpg";
import delegationImg  from "@/assets/delegation.jpg";
import consultingImg  from "@/assets/consulting.jpg";
import flowerImg      from "@/assets/flower-dropping.jpg";
import privateJetImg  from "@/assets/private-jet2.jpg";
import bell407Img     from "@/assets/elect.png";

gsap.registerPlugin(ScrollTrigger );

/* ─────────────────────────────────────────────────────────────
   SERVICE CONFIG
───────────────────────────────────────────────────────────── */
interface ServiceConfig {
  image:       string;
  title:       string;
  tagline:     string;
  overview:    string;
  accent:      string;
  accent2:     string;
  bgFrom:      string;
  bgTo:        string;
  heroBg:      string;
  badge:       string;
  ctaGrad:     string;   
  cardBg:      string;   
  cardBorder:  string;   
  steps:       string[];
  bgAnimation: "om-particles" | "petals" | "pulse" | "grid" | "waves" | "dots" | "luxury-stars" | "election" | "none" | "delegation-routes" |"delegation-orbits" |  "delegation-contrails" | "delegation-radar" | "global-air-routes" ;
}

const serviceMap: Record<string, ServiceConfig> = {
  /* ── 1. Char Dham ── */
  "char-dham-yatra": {
    image: charDhamImg,
    title: "Helicopter for Char Dham Yatra", tagline: "Sacred Pilgrimage by Air",
    overview: "Experience the divine Char Dham circuit — Yamunotri, Gangotri, Kedarnath & Badrinath — via premium helicopter service. Air Pushpak Aviation ensures VIP darshan, seamless logistics, and spiritual guidance throughout your sacred journey.",
    accent: "#daac575e", accent2: "#ce9b10",
    bgFrom: "#000000", bgTo: "#221717",
    heroBg: "rgba(0, 0, 0, 0.6)",
    badge: "rgba(56, 38, 6, 0.15)",
    ctaGrad: "linear-gradient(135deg, #947111 0%, #c0881fc7 50%, #7a5d0c 100%)",
    cardBg: "rgba(34, 21, 17, 0.85)",
    cardBorder: "rgba(198,161,91,0.25)",
    steps: ["Pre-journey briefing & documentation","Dehradun helipad departure","Temple transfers with VIP darshan arrangements","Accommodation & meals coordination","Return to Dehradun with divine blessings"],
    bgAnimation: "om-particles",
  },

  /* ── 2. Sky High Wedding ── */
  "sky-high-wedding": {
    image: weddingImg,
    title: "Sky High Wedding", tagline: "Your Love Story, Written in the Sky",
    overview: "Transform your most cherished day into an airborne fairytale. Air Pushpak Aviation crafts bespoke aerial wedding experiences — from helipad ceremonies with mountain backdrops to grand entrances that leave guests breathless.",
    accent: "#e11d48", accent2: "#f59e0b",
    bgFrom: "#fff0f3", bgTo: "#fff7ed",
    heroBg: "rgba(30,5,10,0.55)",
    badge: "rgba(225,29,72,0.12)",
    ctaGrad: "linear-gradient(135deg, #be123c 0%, #9f1239 100%)",
    cardBg: "rgba(255,255,255,0.95)",
    cardBorder: "rgba(225,29,72,0.18)",
    steps: ["Venue & helipad coordination","Floral decor & aerial photography setup","Bridal helicopter arrival","Ceremony & reception transfers","Post-wedding couple flight experience"],
    bgAnimation: "petals",
  },

  /* ── 3. Air Ambulance ── */
  "air-ambulance": {
    image: ambulanceImg,
    title: "Air Ambulance", tagline: "Critical Care. Every Second Counts.",
    overview: "When time is life, Air Pushpak Aviation's air ambulance service delivers. Our medically equipped helicopters with trained paramedics ensure rapid patient transport from remote Himalayan regions to advanced medical centers.",
    accent: "#bd1717", accent2: "#e069da",
    bgFrom: "#fef2f2", bgTo: "#eff6ff",
    heroBg: "rgba(20,5,5,0.6)",
    badge: "rgba(220,38,38,0.12)",
    ctaGrad: "linear-gradient(135deg, #b31a1a 0%, #ce3030 100%)",
    cardBg: "rgba(255,255,255,0.95)",
    cardBorder: "rgba(220,38,38,0.18)",
    steps: ["Emergency dispatch & flight clearance","Medical crew & equipment deployment","Patient stabilisation onboard","Coordinated hospital handover","Post-transfer documentation & support"],
    bgAnimation: "pulse",
  },

  /* ── 4. Helicopter Events ── */
  "helicopter-events": {
    image: eventsImg,
    title: "Helicopter for Events", tagline: "Make Your Event Unforgettable",
    overview: "Elevate your corporate events, film shoots, sports meets, or product launches with premium helicopter services. Aerial displays, executive arrivals, and crowd moments that define occasions.",
    accent: "#399ad3", accent2: "#20aa4e",
    bgFrom: "#faf5ff", bgTo: "#fffbeb",
    heroBg: "rgba(10,5,20,0.55)",
    badge: "rgba(124,58,237,0.12)",
    ctaGrad: "linear-gradient(135deg, #7b45ce 0%, #8142e7 100%)",
    cardBg: "rgba(255,255,255,0.95)",
    cardBorder: "rgba(124,58,237,0.18)",
    steps: ["Event brief & logistics planning","Route survey & airspace clearance","On-site coordination team","Live aerial display or transport","Post-event debrief & documentation"],
    bgAnimation: "grid",
  },

  /* ── 5. Election Rotorcraft ── */
  "election-rotorcraft": {
    image: bell407Img,
    title: "Rotorcraft for Elections", tagline: "Reliable. Swift. Authorised.",
    overview: "Trusted by campaign teams and officials across India, Air Pushpak's election rotorcraft service enables rapid multi-constituency coverage, logistics support, and secure transport during India's democratic process.",
    accent: "#ebb16e", accent2: "#dc2626",
    bgFrom: "#0f172a", bgTo: "#1e1b4b",
    heroBg: "rgba(5,8,25,0.75)",
    badge: "rgba(245,158,11,0.18)",
    ctaGrad: "linear-gradient(135deg, #5130ad 0%, #542a8a 100%)",
    cardBg: "rgba(15,23,42,0.90)",
    cardBorder: "rgba(245,158,11,0.25)",
    steps: ["Schedule planning & route optimization","DGCA & election commission clearances","Daily multi-constituency sorties","Crew & logistics management","Post-campaign flight reporting"],
    bgAnimation: "election",
  },

  /* ── 6. Flower Dropping ── */
  "flower-dropping": {
    image: flowerImg,
    title: "Flower Dropping Operations", tagline: "Blessings from Above",
    overview: "A divine spectacle of petals raining from the sky — Air Pushpak Aviation specialises in flower dropping ceremonies for religious events, temple consecrations, processions, and celebrations across India.",
    accent: "#ec4848", accent2: "#f59e0b",
    bgFrom: "#fdf2f8", bgTo: "#fefce8",
    heroBg: "rgba(20,5,15,0.5)",
    badge: "rgba(236,72,153,0.12)",
    ctaGrad: "linear-gradient(135deg, #9d1717 0%, #be185d 100%)",
    cardBg: "rgba(255,255,255,0.95)",
    cardBorder: "rgba(236,72,153,0.18)",
    steps: ["Ceremony brief & petal quantity planning","Helipad setup near venue","Low-altitude precision flight path","Synchronised petal release","Post-operation area clearance"],
    bgAnimation: "petals",
  },

  /* ── 7. Search & Rescue ── */
  "search-rescue": {
    image: searchRescueImg,
    title: "Search & Rescue Missions", tagline: "No Terrain Too Challenging",
    overview: "Air Pushpak Aviation's search and rescue operations combine expert mountain pilots, thermal imaging, and rescue coordination across the most hostile Himalayan terrain — saving lives when it matters most.",
    accent: "#aa581e", accent2: "#4e060a",
    bgFrom: "#fff7ed", bgTo: "#f0fdf4",
    heroBg: "rgba(10,15,5,0.6)",
    badge: "rgba(136, 64, 13, 0.82)",
    ctaGrad: "linear-gradient(135deg, #8f5117 0%, #a57237 100%)",
    cardBg: "rgba(255,255,255,0.95)",
    cardBorder: "rgba(129, 68, 24, 0.86)",
    steps: ["Mission brief & coordinate confirmation","Search pattern flight deployment","Thermal & visual scanning","Rescue extraction & medical support","Safe handover & incident report"],
    bgAnimation: "waves",
  },

  /* ── 8. Offshore Transport ── */
  "offshore-transport": {
    image: offshoreImg,
    title: "Offshore Transportation", tagline: "Beyond the Horizon",
    overview: "Connecting offshore platforms, remote sites, and coastal hubs with precision and reliability. Air Pushpak's offshore helicopter transport meets DGCA and international standards for crew change, logistics, and emergency response.",
    accent: "#0369a1", accent2: "#0f766e",
    bgFrom: "#f0f9ff", bgTo: "#f0fdfa",
    heroBg: "rgba(3,30,50,0.6)",
    badge: "rgba(3,105,161,0.12)",
    ctaGrad: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 100%)",
    cardBg: "rgba(255,255,255,0.95)",
    cardBorder: "rgba(3,105,161,0.18)",
    steps: ["Crew manifest & weight verification","Weather routing & offshore approach","Platform landing clearance","Personnel & cargo transfer","Return routing & documentation"],
    bgAnimation: "waves",
  },

  /* ── 9. Aerial Photography ── */
  "aerial-photography": {
    image: aerialImg,
    title: "Aerial Photography", tagline: "The World from a Higher Frame",
    overview: "Unlock breathtaking perspectives with Air Pushpak's aerial photography and cinematography service. Gyro-stabilised mounts, experienced camera operators, and precisely controlled flight paths deliver cinematic results.",
    accent: "#a02a9a", accent2: "#7c3aed",
    bgFrom: "#f0fdfa", bgTo: "#faf5ff",
    heroBg: "rgba(5,20,15,0.55)",
    badge: "rgba(13,148,136,0.12)",
    ctaGrad: "linear-gradient(135deg, #45b0ca 0%, #116799 100%)",
    cardBg: "rgba(255,255,255,0.95)",
    cardBorder: "rgba(13,148,136,0.18)",
    steps: ["Shot list & flight path planning","Equipment rigging & mount calibration","Sunrise/golden hour scheduling","Multi-angle capture sorties","Raw footage handover & backup"],
    bgAnimation: "grid",
  },

  /* ── 10. Private Jet ── */
  "private-jet-charter": {
    image: privateJetImg,
    title: "Private & Corporate Jet Charter", tagline: "Fly Above the Ordinary",
    overview: "Air Pushpak Aviation's private jet charter service delivers uncompromising luxury — from single-leg business trips to complex multi-city itineraries. 24/7 availability, concierge service, and absolute discretion.",
    accent: "#D4AF37", accent2: "#d4af37",
    bgFrom: "#08060488", bgTo: "#141008",
    heroBg: "rgba(10,8,3,0.65)",
    badge: "rgba(198,161,91,0.18)",
    ctaGrad: "linear-gradient(135deg, #a8840e 0%, #c49c51 60%, #8f7110 100%)",
    cardBg: "rgba(51, 43, 27, 0.55)",
    cardBorder: "rgba(198,161,91,0.25)",
    steps: ["Itinerary briefing & aircraft selection","Crew & catering coordination","Priority slot & clearance management","Inflight comfort & connectivity","Ground transport integration at destination"],
    bgAnimation: "luxury-stars",
  },

  /* ── 11. Delegation Charter ── */
  "delegation-charter": {
    image: delegationImg,
    title: "Delegation Charter", tagline: "Precision for High-Profile Travel",
    overview: "Government delegations, diplomatic missions, and high-profile corporate groups trust Air Pushpak Aviation for discreet, protocol-aware charter services that accommodate tight schedules and stringent security requirements.",
    accent: "#C6A15B", accent2: "#e2a800",
    bgFrom: "#0e0d0c", bgTo: "#110e0ecc",
    heroBg: "rgba(147, 101, 219, 0.25)",
    badge: "rgba(198,161,91,0.14)",
    ctaGrad: "linear-gradient(135deg, #ac6c18 0%, #eb9525 50%, #d19f16 100%)",
    cardBg: "#1118277a",
    cardBorder: "rgba(198,161,91,0.22)",
    steps: ["Security brief & passenger vetting","Protocol & diplomatic coordination","Dedicated ground team deployment","Multi-aircraft formation logistics","Secure arrival & departure management"],
    bgAnimation: "grid" ,
  },

  /* ── 12. Aviation Consulting ── */
  "aviation-consulting": {
    image: consultingImg,
    title: "Aviation Consulting", tagline: "Expert Guidance. Proven Results.",
    overview: "Leverage Air Pushpak Aviation's operational expertise for your aviation business. From DGCA compliance advisory and fleet planning to pilot training frameworks and helipad site assessments — we deliver strategic aviation solutions.",
    accent: "#C6A15B", accent2: "#e2a800",
    bgFrom: "#000000", bgTo: "#000000cc",
    heroBg: "rgba(147, 101, 219, 0.25)",
    badge: "rgba(198,161,91,0.14)",
    ctaGrad: "linear-gradient(135deg, #ac6c18 0%, #eb9525 50%, #d19f16 100%)",
    cardBg: "#1118277a",
    cardBorder: "rgba(198,161,91,0.22)",
    steps: ["Initial audit & gap analysis","Regulatory compliance roadmap","Fleet optimisation advisory","Training programme design","Ongoing retainer & support"],
    bgAnimation: "delegation-routes",
  },
};

/* ─────────────────────────────────────────────────────────────
   BACKGROUND ANIMATIONS
───────────────────────────────────────────────────────────── */
const GlobalAirRoutesBackground = () => (
  <div className="fixed inset-0 pointer-events-none z-0">
    
    <FloatingLines
      enabledWaves={["top", "middle", "bottom"]}
      lineCount={5}
      lineDistance={120}
      bendRadius={500}
      bendStrength={-0.4}
      interactive={true}
      parallax={true}
    />

  </div>
);
         
/* FIRST — Satellite Orbit Rings */
const DelegationOrbits = () => {

  return (
    <div className="fixed inset-0 pointer-events-none z-0">

      <Hyperspeed
        effectOptions={{
          distortion: "turbulentDistortion",
          length: 400,
          roadWidth: 10,
          islandWidth: 2,
          lanesPerRoad: 3,
          fov: 90,
          fovSpeedUp: 150,
          speedUp: 2,
          carLightsFade: 0.4,
          totalSideLightSticks: 20,
          lightPairsPerRoadWay: 40,
          shoulderLinesWidthPercentage: 0.05,
          brokenLinesWidthPercentage: 0.1,
          brokenLinesLengthPercentage: 0.5,
          lightStickWidth: [0.12, 0.5],
          lightStickHeight: [1.3, 1.7],
          movingAwaySpeed: [60, 80],
          movingCloserSpeed: [-120, -160],
          carLightsLength: [12, 80],
          carLightsRadius: [0.05, 0.14],
          carWidthPercentage: [0.3, 0.5],
          carShiftX: [-0.8, 0.8],
          carFloorSeparation: [0, 5],
          colors: {
            roadColor: 0x080808,
            islandColor: 0x0a0a0a,
            background: 0x000000,
            shoulderLines: 0x131318,
            brokenLines: 0x131318,
            leftCars: [0xC6A15B, 0xd4af37],
            rightCars: [0x60A5FA, 0x38BDF8],
            sticks: 0xC6A15B
          }
        }}
      />

    </div>
  );

};
/* Delegation — Global Diplomatic Air Routes */
const DelegationRoutesBackground = () => {

  return (

   // Component inspired by github.com/zavalit/bayer-dithering-webgl-demo
  


<div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
  
  <PixelBlast
    variant="square"
    pixelSize={4}
    color="#a3f0ac"
    patternScale={2}
    patternDensity={1}
    pixelSizeJitter={0}
    enableRipples
    rippleSpeed={0.4}
    rippleThickness={0.12}
    rippleIntensityScale={1.5}
    liquid={false}
    liquidStrength={0.12}
    liquidRadius={1.2}
    liquidWobbleSpeed={5}
    speed={0.5}
    edgeFade={0.25}
    transparent
  />
</div>

  );

};
    
/* OM PARTICLES — GSAP premium golden om with floating particles */
const OmParticlesBackground = ({ accent }: { accent: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const omRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const om = omRef.current;
    if (!container || !om) return;

    const ctx = gsap.context(() => {

      /* Smooth breathing Om animation */
      gsap.to(om, {
        scale: 1.06,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      /* subtle glow flicker */
      gsap.to(om, {
        textShadow:
          "0 0 12px #C6A15B, 0 0 24px #C6A15B, 0 0 48px rgba(198,161,91,0.6)",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      /* particle generator */
      const createParticle = () => {
        const dot = document.createElement("div");

        const size = gsap.utils.random(2, 6);

        gsap.set(dot, {
          position: "absolute",
          width: size,
          height: size,
          background: "radial-gradient(circle, #C6A15B, #C6A15B)",
          borderRadius: "50%",
          left: "54%",
          top: "45%",
          xPercent: -50,
          yPercent: -50,
          opacity: 0,
          boxShadow: "0 0 8px #C6A15B",
        });

        container.appendChild(dot);

        const angle = gsap.utils.random(0, Math.PI * 2);
       const maxDistance = Math.max(container.offsetWidth, container.offsetHeight);

const distance = gsap.utils.random(maxDistance * 0.4, maxDistance * 0.9);

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        gsap.timeline({
          onComplete: () => dot.remove(),
        })
          .to(dot, {
            opacity: gsap.utils.random(0.6, 1),
            duration: 0.3,
          })
          .to(dot, {
            x,
            y,
            opacity: 0,
            duration: gsap.utils.random(8, 16),
            ease: "power1.out",
          });
      };

      const interval = setInterval(() => {
  for (let i = 0; i < 6; i++) {
    createParticle();
  }
}, 100);

      return () => clearInterval(interval);

    }, container);

    return () => ctx.revert();

  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
    >
      {/* center glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(198,161,91,0.12), transparent 70%)",
        }}
      />

      {/* Om */}
      <div
        ref={omRef}
        className="absolute left-1/2  select-none"
        style={{
          
          transform: "translate(-50%, -50%)",
          fontSize: "400px",
          top:"60%",
          fontFamily: "Georgia, serif",
          color: "#C6A15B",
          textShadow:
            "0 0 10px #C6A15B, 0 0 25px rgba(198,161,91,0.5)",
        }}
      >
        ॐ
      </div>
    </div>
  );
};
   
/* Petals — full-page, 55 petals, wedding & flower-dropping */
const PetalsBackground = ({ color, isWedding }: { color: string; isWedding?: boolean }) => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    <style>{`
      @keyframes petal-fall {
        0%   { transform: translateY(-80px) rotate(0deg) translateX(0); opacity: 0; }
        8%   { opacity: 0.85; }
        85%  { opacity: 0.65; }
        100% { transform: translateY(105vh) rotate(900deg) translateX(70px); opacity: 0; }
      }
      .sd-petal {
        position: absolute;
        top: -70px;
        border-radius: 50% 0 50% 0;
        animation: petal-fall linear infinite;
        will-change: transform;
      }
    `}</style>
    {Array.from({ length: 100 }).map((_, i) => {
      const colors = isWedding
        ? [color, "#f9a8d4", "#fbcfe8", "#fcd34d", "#fde68a", "#a1e0f0"]
        : [color, "#fcd34d", "#fb7185", "#f472b6", "#fdba74", "#86efac"];
      const c = colors[i % colors.length];
      return (
        <div
          key={i}
          className="sd-petal"
          style={{
            width:  `${6 + (i % 7) * 3}px`,
            height: `${9 + (i % 5) * 3}px`,
            backgroundColor: c,
            left:   `${(i * 1.82) % 100}%`,
            animationDuration: `${6 + (i % 8) * 0.7}s`,
            animationDelay:    `${(i * 0.22) % 8}s`,
            opacity: 0,
          }}
        />
      );
    })}
  </div>
);

/* Pulse — ambulance heartbeat rings */
const PulseBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 flex items-center justify-center">
    <style>{`
      @keyframes pulse-ring {
        0%   { transform: scale(0.25); opacity: 0.8; }
        100% { transform: scale(3.0);  opacity: 0; }
      }
      .sd-pulse-ring { position: absolute; border-radius: 50%; animation: pulse-ring 3.2s ease-out infinite; }
    `}</style>
    {[0, 0.8, 1.6, 2.4, 3.2].map((delay, i) => (
      <div key={i} className="sd-pulse-ring border-2 border-red-500/35"
        style={{ width: "280px", height: "280px", animationDelay: `${delay}s` }} />
    ))}
  </div>
);

/* Dots pattern */
const DotsBackground = ({ color }: { color: string }) => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0"
    style={{ backgroundImage: `radial-gradient(circle, ${color}20 1.5px, transparent 1.5px)`, backgroundSize: "36px 36px" }} />
);



/* Cinematic Waves */
const WavesBackground = ({ color }: { color: string }) => {

  const wavesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {

    if (!wavesRef.current) return;

    const waves = wavesRef.current.querySelectorAll(".wave");

    waves.forEach((wave, i) => {

      gsap.to(wave, {
        x: i % 2 === 0 ? -300 : 300, // alternate directions
        
        duration: 1.5 + i * 0.8,        // different speeds
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

    });

  }, []);

  return (
    <div
      ref={wavesRef}
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
    >

      {[0.12, 0.07, 0.04].map((opacity, i) => (

        <svg
          key={i}
          className="wave absolute bottom-0 w-[120%]"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          style={{
            bottom: `${i * 40}px`,
            opacity,
            left: "-50%",
            width:"200%",
          }}
        >
          <path
            fill={color}
            d={`M0,${90+i*15} 
               C240,${30+i*10} 
               480,${150+i*10} 
               720,${90+i*15} 
               C960,${30+i*10} 
               1200,${150+i*10} 
               1440,${90+i*15} 
               L1440,200 L0,200 Z`}
          />
        </svg>

      ))}

    </div>
  );
};


/* Grid */
const GridBackground = ({ color }: { color: string }) => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0"
    style={{
      backgroundImage: `linear-gradient(${color}14 1px, transparent 1px), linear-gradient(90deg, ${color}14 1px, transparent 1px)`,
      backgroundSize: "52px 52px",
    }} />
);

/* Election — dark navy with animated saffron/tricolor streaks */
const ElectionBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    <style>{`
      @keyframes streak-move {
        0%   { transform: translateX(-100%) skewX(-20deg); opacity: 0; }
        20%  { opacity: 0.6; }
        80%  { opacity: 0.4; }
        100% { transform: translateX(200vw) skewX(-20deg); opacity: 0; }
      }
      .sd-streak { position: absolute; height: 2px; animation: streak-move linear infinite; }
    `}</style>

    {/* Radial glow centre */}
    <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)",
      width:"70vw", height:"70vw", borderRadius:"50%",
      background:"radial-gradient(circle, rgba(245,158,11,0.07) 0%, transparent 65%)" }} />

    {/* Dot grid */}
    <div style={{ position:"absolute", inset:0,
      backgroundImage:"radial-gradient(circle, rgba(245,158,11,0.18) 1px, transparent 1px)",
      backgroundSize:"40px 40px" }} />

    {/* Animated streaks — saffron, white, green (tricolor) */}
    {[
      { color:"#FF9933", top:"22%", duration:"7s", delay:"0s",   width:"35vw" },
      { color:"#ffffff", top:"35%", duration:"9s", delay:"1.5s", width:"22vw" },
      { color:"#138808", top:"48%", duration:"6s", delay:"3s",   width:"28vw" },
      { color:"#FF9933", top:"60%", duration:"8s", delay:"0.8s", width:"18vw" },
      { color:"#138808", top:"72%", duration:"10s",delay:"2.2s", width:"32vw" },
    ].map((s, i) => (
      <div key={i} className="sd-streak"
        style={{ backgroundColor: s.color, top: s.top, width: s.width,
          animationDuration: s.duration, animationDelay: s.delay, left:"-40vw" }} />
    ))}
    
  </div>
);

/* Luxury Stars — floating gold particles for private jet */
const LuxuryStarsBackground = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    <style>{`
      @keyframes star-twinkle {
        0%,100% { opacity: 0.15; transform: scale(1); }
        50%      { opacity: 0.8;  transform: scale(1.4); }
      }
      @keyframes star-drift {
        0%   { transform: translate(0,0); }
        25%  { transform: translate(8px,-12px); }
        50%  { transform: translate(-5px,-20px); }
        75%  { transform: translate(10px,-10px); }
        100% { transform: translate(0,0); }
      }
      .sd-star { position: absolute; border-radius: 50%; animation: star-twinkle ease-in-out infinite, star-drift ease-in-out infinite; }
    `}</style>

    {/* Subtle gold gradient sweeps */}
    <div style={{ position:"absolute", top:"-20%", right:"-10%", width:"60vw", height:"60vw", borderRadius:"50%",
      background:"radial-gradient(circle, rgba(198,161,91,0.07) 0%, transparent 60%)" }} />
    <div style={{ position:"absolute", bottom:"-20%", left:"-10%", width:"50vw", height:"50vw", borderRadius:"50%",
      background:"radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 60%)" }} />

    {/* Thin gold horizontal accent lines */}
    {[15, 38, 62, 85].map((top, i) => (
      <div key={i} style={{ position:"absolute", top:`${top}%`, left:0, right:0, height:"1px",
        background:`linear-gradient(to right, transparent, rgba(198,161,91,${0.04 + i*0.01}), rgba(212,175,55,${0.06+i*0.01}), rgba(198,161,91,${0.04+i*0.01}), transparent)` }} />
    ))}

    


       

      

        
        
    {/* Stars / realistic night sky */}
{Array.from({ length: 120 }).map((_, i) => {

  // TRUE random values
  const size = Math.random() * 5 + 1.5; // 0.5px to 3.5px

  const left = Math.random() * 100;
  const top = Math.random() * 100;

  const brightness = Math.random();

  // some stars very bright
  const opacity = 0.3 + brightness * 0.7;

  // random animation durations
  const twinkleDuration = 1 + Math.random() * 2;
  const driftDuration = 3 + Math.random() * 6;

  // premium gold-white mix
  const colors = ["#C6A15B", "#d4af37", "#f5d78e", "#fff6cc"];
  const color = colors[Math.floor(Math.random() * colors.length)];

  return (
    <div
      key={i}
      className="sd-star"
      style={{
        width: `${size}px`,
        height: `${size}px`,

        left: `${left}%`,
        top: `${top}%`,

        backgroundColor: color,

        opacity: opacity,

        animationDuration: `${twinkleDuration}s, ${driftDuration}s`,

        animationDelay: `${Math.random() * 5}s, ${Math.random() * 10}s`,

        // glow intensity depends on size
        boxShadow: `
          0 0 ${size * 2}px ${color},
          0 0 ${size * 4}px ${color}66,
          0 0 ${size * 8}px ${color}33
        `,
      }}
    />
  );

})}
  </div>
);

/* Router */
const BgAnimation = ({ type, accent }: { type: ServiceConfig["bgAnimation"]; accent: string }) => {
   if (type === "om-particles") return <OmParticlesBackground accent={accent} />;
  if (type === "petals")        return <PetalsBackground color={accent} isWedding={accent === "#e11d48"} />;
  if (type === "pulse")         return <PulseBackground />;
  if (type === "dots")          return <DotsBackground color={accent} />;
  if (type === "waves")         return <WavesBackground color={accent} />;
  if (type === "grid")          return <GridBackground color={accent} />;
  if (type === "election")      return <ElectionBackground />;
  if (type === "luxury-stars")  return <LuxuryStarsBackground />;
  if (type === "delegation-routes") return <DelegationRoutesBackground />;
  if (type === "delegation-orbits") return <DelegationOrbits />;
if (type === "global-air-routes") return <GlobalAirRoutesBackground />;
  return null;
};

/* ─────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────── */
const ServiceDetailPage = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const cfg = serviceMap[serviceId || ""] || serviceMap["char-dham-yatra"];

  const pageRef     = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const leftRef     = useRef<HTMLDivElement>(null);
  const sideRef     = useRef<HTMLDivElement>(null);

  /* Determine if page is dark-themed */
  const isDark = ["char-dham-yatra","election-rotorcraft","private-jet-charter","delegation-charter","aviation-consulting"].includes(serviceId || "");

  useEffect(() => {
    const ctx = gsap.context(() => {

      if (heroTextRef.current) {
        gsap.fromTo(Array.from(heroTextRef.current.children),
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.3, stagger: 0.15, ease: "power3.out", delay: 0.3 }
        );
      }

      if (leftRef.current) {
        gsap.fromTo(Array.from(leftRef.current.children),
          { x: -80, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.1, stagger: 0.18, ease: "power3.out",
            scrollTrigger: { trigger: leftRef.current, start: "top 80%", toggleActions: "play none none none" } }
        );
      }

      if (sideRef.current) {
        gsap.fromTo(Array.from(sideRef.current.children),
          { x: 80, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.1, stagger: 0.2, ease: "power3.out",
            scrollTrigger: { trigger: sideRef.current, start: "top 80%", toggleActions: "play none none none" } }
        );
      }

      gsap.fromTo(".sd-step",
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "power2.out",
          scrollTrigger: { trigger: ".sd-step", start: "top 85%", toggleActions: "play none none none" } }
      );

      gsap.utils.toArray<HTMLElement>(".sd-grow-line").forEach((line) => {
        gsap.fromTo(line, { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 1.1, ease: "power3.inOut",
            scrollTrigger: { trigger: line, start: "top 88%", toggleActions: "play none none none" } }
        );
      });

      gsap.fromTo(".sd-badge",
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.1, duration: 0.7, ease: "back.out(1.7)",
          scrollTrigger: { trigger: ".sd-badge", start: "top 88%", toggleActions: "play none none none" } }
      );

    }, pageRef);
    return () => ctx.revert();
  }, [serviceId]);

  /* Text color helpers */
  const heading  = isDark ? "#ffffff"  : "#111827";
  const bodyText = isDark ? "#d1d5db"  : "#4b5563";
  const subText  = isDark ? "#9ca3af"  : "#6b7280";

  return (
    <div ref={pageRef} className="relative min-h-screen overflow-hidden"
      style={{ background: `linear-gradient(160deg, ${cfg.bgFrom} 0%, ${cfg.bgTo} 100%)` }}>

      <BgAnimation type={cfg.bgAnimation} accent={cfg.accent} />

      {/* ── HERO ────────────────────────────────────────────── */}
      <section className="relative z-10 flex items-end overflow-hidden"
        style={{ height: "44vh", minHeight: "300px" }}>

        <img src={cfg.image} alt={cfg.title}
          className="absolute inset-0 w-full h-full object-cover object-[center_39%] " />

        <div className="absolute inset-0"
          style={{ background: `linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, ${cfg.heroBg} 55%, ${cfg.bgFrom} 100%)` }} />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse 55% 70% at 50% 45%, ${cfg.accent}16 0%, transparent 60%)` }} />

        <Link to="/#services"
          className="absolute top-6 left-7 z-20 inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium
          bg-white/80 backdrop-blur-md border border-white/30 text-gray-800
          hover:bg-white hover:shadow-lg transition-all duration-300 shadow-md">
          <ArrowLeft size={14} /> Back to Services
        </Link>

        <div ref={heroTextRef} className="relative z-10 max-w-[85%] mx-auto pb-12 flex flex-col gap-2">
          <p className="tracking-[0.3em] uppercase text-xs font-semibold" style={{ color: cfg.accent }}>
            Air Pushpak Aviation
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            {cfg.title}
          </h1>
          <p className="text-white/60 text-base" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            {cfg.tagline}
          </p>
        </div>
      </section>

      {/* ── CONTENT ─────────────────────────────────────────── */}
      <section className="relative py-24 z-10">
        <div className="max-w-[85%] mx-auto">
          <div className="grid lg:grid-cols-3 gap-14">

            {/* LEFT ── main cards */}
            <div ref={leftRef} className="lg:col-span-2 space-y-10">

              {/* Overview */}
              <div className="rounded-3xl p-10 md:p-12 shadow-xl border backdrop-blur-sm"
                style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder }}>
                <h2 className="text-3xl font-bold mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: heading }}>
                  Overview
                </h2>
                <div className="sd-grow-line h-px w-16 mb-6"
                  style={{ background: `linear-gradient(to right, ${cfg.accent}, transparent)` }} />
                <p className="leading-relaxed text-[15.5px]" style={{ color: bodyText }}>{cfg.overview}</p>
              </div>

              {/* Process */}
              <div className="rounded-3xl p-10 md:p-12 shadow-xl border backdrop-blur-sm"
                style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder }}>
                <h2 className="text-3xl font-bold mb-4 text-black"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: heading }}>
                  Operational Process
                </h2>
                <div className="sd-grow-line h-px w-16 mb-8"
                  style={{ background: `linear-gradient(to right, ${cfg.accent}, transparent)` }} />
                <div className="space-y-5">
                  {cfg.steps.map((step, i) => (
                    <div key={i} className="sd-step flex items-start gap-4">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 text-white"
                        style={{ background: `linear-gradient(135deg, ${cfg.accent}, ${cfg.accent2})` }}>
                        {i + 1}
                      </div>
                      <p className="text-[15px] leading-relaxed pt-1.5" style={{ color: bodyText }}>{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safety */}
              <div className="rounded-3xl p-10 md:p-12 shadow-xl border backdrop-blur-sm"
                style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder }}>
                <h2 className="text-3xl font-bold mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: heading }}>
                  Safety Compliance
                </h2>
                <div className="sd-grow-line h-px w-16 mb-8"
                  style={{ background: `linear-gradient(to right, ${cfg.accent}, transparent)` }} />
                <div className="grid md:grid-cols-2 gap-4">
                  {["DGCA Certified Operations","Advanced Weather Monitoring","Redundant Systems","Mountain Trained Pilots"].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl"
                      style={{ backgroundColor: `${cfg.accent}14` }}>
                      <CheckCircle size={17} style={{ color: cfg.accent }} />
                      <span className="text-sm font-medium" style={{ color: bodyText }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* SIDEBAR */}
            <div ref={sideRef} className="space-y-8">

              {/* Why Choose */}
              <div className="rounded-3xl p-9 shadow-xl border backdrop-blur-sm"
                style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder }}>
                <h3 className="text-xl font-bold mb-5"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: heading }}>
                  Why Choose Air Pushpak
                </h3>
                <div className="space-y-4">
                  {["Industry-leading safety standards","Premium, well-maintained fleet","Highly experienced crew","Pan-India operations & coverage"].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle size={15} className="mt-0.5 shrink-0" style={{ color: cfg.accent }} />
                      <span className="text-sm leading-relaxed" style={{ color: subText }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA — uses per-service ctaGrad */}
              <div className="rounded-3xl p-10 shadow-2xl relative overflow-hidden text-white"
                style={{ background: cfg.ctaGrad }}>
                <div className="absolute inset-0 pointer-events-none"
                  style={{ background: "radial-gradient(ellipse 80% 80% at 50% 15%, rgba(255,255,255,0.18) 0%, transparent 60%)" }} />
                {/* Bottom shimmer */}
                <div className="absolute bottom-0 inset-x-0 h-px"
                  style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.3), transparent)" }} />
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-3"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                    Book This Service
                  </h3>
                  <p className="text-white/80 text-sm mb-6 leading-relaxed">
                    Get personalised aviation solutions crafted for excellence and precision.
                  </p>
                 <Link
  to="/#contact"
  className="inline-block px-7 py-3 rounded-full font-semibold text-sm
  bg-white/90 backdrop-blur-sm
  hover:bg-white hover:scale-105 hover:shadow-xl
  transition-all duration-300 shadow-md"
  style={{ color: "#000000" }}
>
  Get Quote
</Link>
                  <div className="flex items-center gap-2 mt-6 text-white/65 text-sm">
                    <Phone size={14} />
                    <span>+91 98765 43210</span>
                  </div>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { Icon: Shield, label: "Safety"     },
                  { Icon: Award,  label: "Excellence"  },
                  { Icon: Clock,  label: "24 / 7"      },
                ].map(({ Icon, label }, i) => (
                  <div key={i}
                    className="sd-badge rounded-2xl p-5 text-center shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border backdrop-blur-sm"
                    style={{ backgroundColor: cfg.cardBg, borderColor: cfg.cardBorder }}>
                    <Icon size={24} className="mx-auto mb-2" style={{ color: cfg.accent }} />
                    <p className="text-xs font-medium" style={{ color: subText }}>{label}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;