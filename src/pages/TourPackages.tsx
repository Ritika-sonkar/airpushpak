import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { ArrowRight, Wind, Thermometer, Droplets, Eye } from "lucide-react";
import axios from "axios";

import charDhamImg   from "@/assets/faahh.png";
import yamunotriImg  from "@/assets/Yamunotri Temple View.jpg";
import gangotriImg   from "@/assets/Gangotri Temple.jpg";
import kedarnathImg  from "@/assets/kedarnath.jpeg";
import badrinathImg  from "@/assets/badrinath.jpeg";
import doDhamImg     from "@/assets/do-dham.png";
import charDham      from "@/assets/shiv ji.mp4";


gsap.registerPlugin(ScrollTrigger);

/* ─── WEATHER ─────────────────────────────────────────────── */
const locations = [
  { name: "Dehradun",  lat: 30.3165, lon: 78.0322 },
  { name: "Yamunotri", lat: 31.0140, lon: 78.4591 },
  { name: "Gangotri",  lat: 30.9947, lon: 78.9398 },
  { name: "Kedarnath", lat: 30.7352, lon: 79.0669 },
  { name: "Badrinath", lat: 30.7433, lon: 79.4938 },
];

/* ─── TEMPLE DATA ─────────────────────────────────────────── */
const temples = [
  {
    name: "Yamunotri",
    img: yamunotriImg,
    deity: "Goddess Yamuna",
    altitude: "3,293 m",
    history:
      "The westernmost shrine of Char Dham, Yamunotri is the source of the sacred Yamuna river. Nestled in the Garhwal Himalayas, the temple is dedicated to Goddess Yamuna, daughter of Surya (the Sun God). According to legend, the sage Asit Muni lived here in his last years. The original temple was built by Maharani Gularia of Jaipur in the 19th century and later reconstructed by Maharaja Pratap Shah of Tehri Garhwal.",
  },
  {
    name: "Gangotri",
    img: gangotriImg,
    deity: "Goddess Ganga",
    altitude: "3,415 m",
    history:
      "Gangotri is the origin of the holy Ganges and one of the most sacred pilgrimages in Hinduism. The temple, built by the Gurkha Commander Amar Singh Thapa in the early 18th century, sits beside the raging Bhagirathi river. Legend holds that King Bhagirath meditated here to bring Ganga down from the heavens to liberate his ancestors, and Lord Shiva received her in his matted locks to soften her descent.",
  },
  {
    name: "Kedarnath",
    img: kedarnathImg,
    deity: "Lord Shiva",
    altitude: "3,583 m",
    history:
      "One of the twelve Jyotirlingas and the most revered Shiva temple, Kedarnath stands against the majestic backdrop of the Kedarnath peak. The existing temple, believed to have been built by Adi Shankaracharya in the 8th century CE, is constructed of large, heavy, and evenly cut grey stone slabs. The Pandavas are said to have worshipped Lord Shiva here after the Kurukshetra war to seek redemption.",
  },
  {
    name: "Badrinath",
    img: badrinathImg,
    deity: "Lord Vishnu",
    altitude: "3,133 m",
    history:
      "Badrinath, the abode of Lord Vishnu, is one of the holiest pilgrimage sites in Hinduism and part of the Char Dham as well as the Chhota Char Dham circuits. The current temple was built by the Garhwal kings and is flanked by the Nar and Narayan mountain ranges with the Neelkanth peak as the backdrop. Adi Shankaracharya is believed to have found the idol of Lord Badrinarayan in the Alaknanda river and installed it in the temple.",
  },
];

/* ─── WEATHER ICON MAP ────────────────────────────────────── */
const weatherIcon: Record<string, string> = {
  clear: "☀️", clouds: "☁️", rain: "🌧️", snow: "❄️",
  thunderstorm: "⛈️", drizzle: "🌦️", mist: "🌫️", fog: "🌫️",
};
const getWeatherIcon = (desc: string) => {
  const key = desc.toLowerCase().split(" ")[0];
  return weatherIcon[key] ?? "🌤️";
};

/* ═══════════════════════════════════════════════════════════ */
const TourPackagesPage = () => {
  const [weather, setWeather] = useState<any[]>([]);

  const pageRef       = useRef<HTMLDivElement>(null);
  const heroRef       = useRef<HTMLElement>(null);
  const heroTitleRef  = useRef<HTMLDivElement>(null);
  const packagesSec   = useRef<HTMLElement>(null);
  const weatherSec    = useRef<HTMLElement>(null);
  const historySec    = useRef<HTMLElement>(null);
  const weatherCards  = useRef<HTMLDivElement[]>([]);
  const templeRefs    = useRef<HTMLDivElement[]>([]);
  const packageRefs   = useRef<HTMLDivElement[]>([]);

  weatherCards.current = [];
  templeRefs.current   = [];
  packageRefs.current  = [];

  const addWeatherCard = (el: HTMLDivElement | null) => { if (el && !weatherCards.current.includes(el)) weatherCards.current.push(el); };
  const addTemple      = (el: HTMLDivElement | null) => { if (el && !templeRefs.current.includes(el))  templeRefs.current.push(el); };
  const addPackage     = (el: HTMLDivElement | null) => { if (el && !packageRefs.current.includes(el)) packageRefs.current.push(el); };

  /* ── WEATHER FETCH ─────────────────────────────────────── */
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const responses = await Promise.all(
          locations.map((loc) =>
            axios.get(
              `https://api.openweathermap.org/data/2.5/weather?lat=${loc.lat}&lon=${loc.lon}&units=metric&appid=${import.meta.env.VITE_WEATHER_KEY}`
            )
          )
        );
        setWeather(
          responses.map((res, i) => ({
            name:        locations[i].name,
            temp:        res.data.main.temp,
            feels_like:  res.data.main.feels_like,
            humidity:    res.data.main.humidity,
            wind:        res.data.wind.speed,
            visibility:  res.data.visibility,
            description: res.data.weather[0].description,
          }))
        );
      } catch (e) {
        console.error("Weather error:", e);
      }
    };
    fetchWeather();
  }, []);

  /* ── GSAP ANIMATIONS ───────────────────────────────────── */
  useEffect(() => {
    const ctx = gsap.context(() => {

      /* hero title */
      if (heroTitleRef.current) {
        gsap.fromTo(
          Array.from(heroTitleRef.current.children),
          { y: 80, opacity: 0, skewY: 4 },
          { y: 0, opacity: 1, skewY: 0, duration: 1.4, stagger: 0.15, ease: "power4.out", delay: 0.3 }
        );
      }

      /* ── BG COLOUR SHIFTS ───────────────────────────────
         Hero → Packages: shift to dark indigo              */
      ScrollTrigger.create({
        trigger: packagesSec.current,
        start: "top 85%",
        end: "bottom 40%",
        onEnter: () => gsap.to(pageRef.current, {
          backgroundColor: "#010116",   
          duration: 0.8,
          ease: "power2.inOut",
        }),
        onLeaveBack: () => gsap.to(pageRef.current, {
          backgroundColor: "#0d0a06",
          duration: 0.8,
          ease: "power1.out",
        }),
      });

              
      ScrollTrigger.create({
        trigger: weatherSec.current,
        start: "top 60%",
        onEnter: () => gsap.to(pageRef.current, {
          backgroundColor: "#0b1a14",
          duration: 0.8,
          ease: "power2.inOut",
        }),
        onLeaveBack: () => gsap.to(pageRef.current, {
          backgroundColor: "#010116",
          duration: 1.0,
          ease: "power2.inOut",
        }),
      });
      ScrollTrigger.create({
        trigger: historySec.current,
        start: "top 60%",
        onEnter: () => gsap.to(pageRef.current, {
          backgroundColor: "#180a0a",
          duration: 0.8,
          ease: "power2.inOut",
        }),
        onLeaveBack: () => gsap.to(pageRef.current, {
          backgroundColor: "#0b1a14",
          duration: 0.8,
          ease: "power2.inOut",
        }),
      });
      
      /* NO separate bg change for history → same #0b1a14,
         so weather & history sections are visually seamless */

      /* package cards */
      packageRefs.current.forEach((card, i) => {
        gsap.fromTo(card,
          { y: 80, opacity: 0, rotateX: 6 },
          {
            y: 0, opacity: 1, rotateX: 0, duration: 1.1, ease: "power3.out",
            delay: i * 0.15,
            scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none none" },
          }
        );
      });

      /* weather header */
      gsap.fromTo(".weather-header",
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: weatherSec.current, start: "top 78%", toggleActions: "play none none none" },
        }
      );

      /* weather cards */
      weatherCards.current.forEach((card, i) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0, scale: 0.9 },
          {
            y: 0, opacity: 1, scale: 1, duration: 1.0, ease: "power3.out",
            delay: i * 0.1,
            scrollTrigger: { trigger: weatherSec.current, start: "top 72%", toggleActions: "play none none none" },
          }
        );
      });

      /* temple reveals */
      templeRefs.current.forEach((el, i) => {
        const fromLeft = i % 2 === 0;
        const img   = el.querySelector(".temple-img-wrap");
        const texts = el.querySelectorAll(".temple-text > *");
        const imgEl = el.querySelector(".temple-img");

        gsap.fromTo(img,
          { x: fromLeft ? -70 : 70, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 1.3, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none none" },
          }
        );
        gsap.fromTo(texts,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.1, duration: 1.0, ease: "power3.out", delay: 0.2,
            scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none none" },
          }
        );
        gsap.fromTo(imgEl,
          { y: -20 },
          {
            y: 20, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 2 },
          }
        );
      });

      /* temple name colour scrub */
      gsap.to(".temple-name", {
        color: "#C6A15B",
        ease: "none",
        scrollTrigger: {
          trigger: historySec.current,
          start: "top 70%", end: "bottom 20%",
          scrub: 2,
        },
      });

      /* floating OM */
      gsap.to(".om-float", { y: -20, duration: 3, ease: "sine.inOut", repeat: -1, yoyo: true });

      /* grow lines */
      gsap.fromTo(".grow-line",
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1, duration: 1.2, ease: "power3.inOut",
          scrollTrigger: { trigger: ".grow-line", start: "top 85%", toggleActions: "play none none none" },
        }
      );

    }, pageRef);

    return () => ctx.revert();
  }, [weather]);

  /* ══════════════════════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════════════════════ */
  return (
    <div
    id="tourpackages"
      ref={pageRef}
      className="min-h-screen relative overflow-hidden transition-colors"
      style={{ backgroundColor: "#0d0a06" }}
    >

      {/* ── HERO ──────────────────────────────────────── */}
      <section ref={heroRef} className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <video
          src={charDham}
          autoPlay loop muted playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(13,10,6,0.3) 0%, rgba(13,10,6,0.65) 60%, #0d0a06 100%)" }} />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(220,120,30,0.18) 0%, transparent 70%)" }} />
        <div className="om-float absolute top-12 right-16 text-[#C6A15B]/20 text-8xl font-serif select-none pointer-events-none">
          ॐ
        </div>

        <div ref={heroTitleRef} className="relative z-10 text-center px-6 flex flex-col items-center gap-4">
          <p className="text-[#C6A15B] tracking-[0.35em] uppercase text-xs font-semibold">
            Air Pushpak Aviation
          </p>
          <h1
            className="text-5xl md:text-7xl font-bold text-white leading-[1.08] tracking-tight"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Do Dham &amp;{" "}
            <span style={{
              background: "linear-gradient(135deg, #e8a020 0%, #C6A15B 40%, #f0c060 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              Char Dham
            </span>
            <br />Yatra
          </h1>
          <p className="text-white/60 text-lg tracking-widest mt-2"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            A Divine Journey Towards Moksha
          </p>
          <div className="mt-10 flex flex-col items-center gap-2 text-white/100">
            <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
            <div className="w-px h-14 bg-gradient-to-b from-[#C6A15B]/60 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── PACKAGES ──────────────────────────────────── */}
      <section ref={packagesSec} className="py-32 relative">

        <div className="text-center mb-20">
          <p className="text-[#9E2A2B] tracking-[0.3em] uppercase text-xs font-semibold mb-4">
            Sacred Journeys
          </p>
          {/* ✅ "Choose your" → white, "Pilgrimage" → gold italic */}
          <h2
            className="text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Choose your{" "}
            <span
              className="italic"
              style={{
                background: "linear-gradient(135deg, #C6A15B, #E6C98A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Pilgrimage
            </span>
          </h2>
          {/* ✅ Divider line → gold */}
          <div className="grow-line h-px w-24 mx-auto mt-6"
            style={{ background: "linear-gradient(to right, transparent, #C6A15B, #E6C98A, #C6A15B, transparent)" }} />
        </div>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">

          {/* ── DO DHAM ─────────────────────────────── */}
          <Link to="/tour-packages/do-dham" className="group block" ref={addPackage}>
            <div
              className="rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl border border-[#C6A15B]/20
              transition-all duration-500
              group-hover:scale-[1.025] group-hover:-translate-y-2
              group-hover:shadow-[0_30px_80px_rgba(198,161,91,0.22)]
              group-hover:border-[#C6A15B]/50"
              style={{
                background: "linear-gradient(145deg, rgba(15,23,42,0.85) 0%, rgba(30,41,59,0.85) 100%)",
                willChange: "transform",
              }}
            >
              <div className="h-72 overflow-hidden relative">
                <img
                  src={doDhamImg} alt="Do Dham"
                  className="w-full h-full object-cover scale-105 transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {/* Gold shimmer on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(135deg, rgba(198,161,91,0.08) 0%, transparent 60%)" }}
                />
                <div className="absolute bottom-5 left-6">
                  <span className="text-white/80 text-xs tracking-[0.2em] uppercase">4 Days</span>
                </div>
              </div>
              <div className="p-10">
                {/* ✅ Title → white */}
                <h3
                  className="text-3xl font-bold mb-3 text-white"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Do Dham Yatra
                </h3>
                {/* ✅ Line below title → gold */}
                <div
                  className="grow-line h-px w-20 mb-5"
                  style={{ background: "linear-gradient(to right, #C6A15B, #E6C98A, transparent)" }}
                />
                <p className="text-white/55 leading-relaxed text-[15px]">
                  A sacred four-day helicopter pilgrimage to Kedarnath and Badrinath
                  with VIP darshan, spiritual guidance, and seamless coordination.
                </p>
                {/* ✅ Arrow link → gold */}
                <div
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-sm
                  transition-all duration-300 group-hover:gap-4"
                  style={{ color: "#C6A15B" }}
                >
                  Begin Divine Journey <ArrowRight size={16} />
                </div>
              </div>
            </div>
          </Link>

          {/* ── CHAR DHAM ───────────────────────────── */}
          <Link to="/tour-packages/char-dham" className="group block" ref={addPackage}>
            <div
              className="rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl border border-[#C6A15B]/20
              transition-all duration-500
              group-hover:scale-[1.025] group-hover:-translate-y-2
              group-hover:shadow-[0_30px_80px_rgba(198,161,91,0.22)]
              group-hover:border-[#C6A15B]/50"
              style={{
                background: "linear-gradient(145deg, rgba(15,23,42,0.85) 0%, rgba(30,41,59,0.85) 100%)",
                willChange: "transform",
              }}
            >
              <div className="h-72 overflow-hidden relative">
                <img
                  src={charDhamImg} alt="Char Dham"
                  className="w-full h-full object-cover scale-105 transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {/* Gold shimmer on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(135deg, rgba(198,161,91,0.08) 0%, transparent 60%)" }}
                />
                <div className="absolute bottom-5 left-6">
                  <span className="text-white/80 text-xs tracking-[0.2em] uppercase">6 Days</span>
                </div>
              </div>
              <div className="p-10">
                {/* ✅ Title → white */}
                <h3
                  className="text-3xl font-bold mb-3 text-white"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  Char Dham Yatra
                </h3>
                {/* ✅ Line below title → gold */}
                <div
                  className="grow-line h-px w-20 mb-5"
                  style={{ background: "linear-gradient(to right, #C6A15B, #E6C98A, transparent)" }}
                />
                <p className="text-white/55 leading-relaxed text-[15px]">
                  A six-day spiritual expedition covering Yamunotri, Gangotri, Kedarnath,
                  and Badrinath with helicopter transfers and sacred arrangements.
                </p>
                {/* ✅ Arrow link → gold */}
                <div
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-sm
                  transition-all duration-300 group-hover:gap-4"
                  style={{ color: "#C6A15B" }}
                >
                  Begin Sacred Pilgrimage <ArrowRight size={16} />
                </div>
              </div>
            </div>
          </Link>

        </div>
      </section>

      {/* ── WEATHER ───────────────────────────────────── */}
      <section ref={weatherSec} className="py-32 relative overflow-hidden">

        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="weather-header text-[#4ade80]/80 tracking-[0.3em] uppercase text-xs font-semibold mb-4">
              Live Himalayan Conditions
            </p>
            <h2
              className="weather-header text-5xl font-bold text-white leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Mountain{" "}
              <span style={{
                background: "linear-gradient(135deg, #4ade80, #22c55e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                Weather
              </span>
            </h2>
            <div className="weather-header h-px w-24 mx-auto mt-6 bg-gradient-to-r from-transparent via-[#4ade80]/40 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {(weather.length
              ? weather
              : locations.map((l) => ({
                  name: l.name, temp: null, description: "loading",
                  humidity: null, wind: null, visibility: null, feels_like: null,
                }))
            ).map((city, i) => (
              <div
                key={i}
                ref={addWeatherCard}
                className="relative rounded-2xl overflow-hidden border border-white/10"
                style={{
                  background: "linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
                  backdropFilter: "blur(16px)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
                }}
              >
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#4ade80]/30 to-transparent" />
                <div className="p-6">
                  <p className="text-white/50 text-[11px] tracking-[0.25em] uppercase mb-1">{city.name}</p>
                  <div className="flex items-end justify-between mb-4">
                    <span className="text-4xl leading-none">{getWeatherIcon(city.description)}</span>
                    <span className="text-4xl font-bold text-white"
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                      {city.temp !== null ? `${Math.round(city.temp)}°` : "--°"}
                    </span>
                  </div>
                  <p className="text-white/60 text-xs capitalize mb-5 leading-relaxed">{city.description}</p>
                  <div className="grid grid-cols-2 gap-2 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-1.5">
                      <Droplets size={11} className="text-[#4ade80]/70" />
                      <span className="text-white/50 text-[10px]">{city.humidity !== null ? `${city.humidity}%` : "--"}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Wind size={11} className="text-[#4ade80]/70" />
                      <span className="text-white/50 text-[10px]">{city.wind !== null ? `${city.wind} m/s` : "--"}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Thermometer size={11} className="text-[#4ade80]/70" />
                      <span className="text-white/50 text-[10px]">{city.feels_like !== null ? `${Math.round(city.feels_like)}°` : "--"}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Eye size={11} className="text-[#4ade80]/70" />
                      <span className="text-white/50 text-[10px]">{city.visibility !== null ? `${(city.visibility / 1000).toFixed(1)}km` : "--"}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HISTORY ─────────────────────────────────────
          Same bg (#0b1a14) as weather → seamless merge   */}
      <section ref={historySec} className="py-32 relative">

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="text-[#C6A15B]/[0.03] font-serif leading-none" style={{ fontSize: "40vw" }}>ॐ</span>
        </div>

        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-28">
            <p className="text-[#C6A15B]/70 tracking-[0.3em] uppercase text-xs font-semibold mb-4">
              Spiritual Legacy
            </p>
            <h2
              className="text-5xl md:text-6xl font-bold leading-tight"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                background: "linear-gradient(135deg, #fff 30%, #C6A15B 80%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              The Holy Char Dham
            </h2>
          </div>

          <div className="flex flex-col gap-36">
            {temples.map((temple, i) => {
              const isEven = i % 2 === 0;
              return (
                <div
                  key={temple.name}
                  ref={addTemple}
                  className={`grid lg:grid-cols-2 gap-16 items-center ${!isEven ? "lg:grid-flow-col-dense" : ""}`}
                >
                  <div
                    className={`temple-img-wrap relative rounded-3xl overflow-hidden shadow-2xl h-[480px] ${!isEven ? "lg:col-start-2" : ""}`}
                    style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }}
                  >
                    <img
                      src={temple.img} alt={temple.name}
                      className="temple-img w-full h-full object-cover scale-110"
                      style={{ willChange: "transform" }}
                    />
                    <div className="absolute inset-0"
                      style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)" }} />
                    <div className="absolute top-5 right-5 bg-black/50 backdrop-blur-md border border-[#C6A15B]/30
                      rounded-xl px-3 py-2 text-[#C6A15B] text-xs tracking-widest uppercase">
                      {temple.altitude}
                    </div>
                  </div>

                  <div className={`temple-text flex flex-col gap-5 ${!isEven ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                    <p className="text-[#C6A15B]/70 tracking-[0.3em] uppercase text-xs font-semibold">
                      {temple.deity}
                    </p>
                    <h3
                      className="temple-name text-5xl md:text-6xl font-bold text-white leading-tight"
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                    >
                      {temple.name}
                    </h3>
                    <div className="grow-line h-px w-20 bg-gradient-to-r from-[#C6A15B] to-transparent" />
                    <p className="text-white/55 leading-[1.9] text-[15px] max-w-lg">
                      {temple.history}
                    </p>
                    <p className="text-[#C6A15B]/30 text-4xl font-serif mt-2 select-none">ॐ नमः</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FOOTER CTA ────────────────────────────────── */}
      <section className="py-28 text-center relative">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(198,161,91,0.06) 0%, transparent 70%)" }} />
        <p className="text-[#C6A15B]/70 tracking-[0.3em] uppercase text-xs font-semibold mb-6">
          Begin Your Journey
        </p>
        <h2
          className="text-4xl md:text-5xl font-bold text-white mb-10"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Book Your Sacred Flight
        </h2>
        <Link
          to="/#contact"
          className="inline-flex items-center gap-3 px-10 py-4 rounded-full
          bg-gradient-to-r from-[#C6A15B] to-[#E6C98A]
          text-black font-semibold text-sm tracking-wide
          shadow-lg shadow-[#C6A15B]/20
          hover:shadow-[#C6A15B]/40 hover:scale-105 transition-all duration-300"
        >
          Contact Us <ArrowRight size={16} />
        </Link>
      </section>

    </div>
  );
};

export default TourPackagesPage;