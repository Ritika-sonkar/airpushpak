import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, Mail, MapPin, Send, Clock, Shield, Headphones } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface FormData {
  name:    string;
  phone:   string;
  email:   string;
  service: string;
  message: string;
}

const ContactSection = () => {
  const [form, setForm] = useState<FormData>({ name: "", phone: "", email: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const sectionRef  = useRef<HTMLElement>(null);
  const headerRef   = useRef<HTMLDivElement>(null);
  const formRef     = useRef<HTMLDivElement>(null);
  const rightRef    = useRef<HTMLDivElement>(null);
  const infoRefs    = useRef<HTMLDivElement[]>([]);

  infoRefs.current = [];
  const addInfo = (el: HTMLDivElement | null) => { if (el && !infoRefs.current.includes(el)) infoRefs.current.push(el); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", phone: "", email: "", service: "", message: "" });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Header reveal
      if (headerRef.current) {
        gsap.fromTo(Array.from(headerRef.current.children),
          { y: 55, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.13, duration: 1.1, ease: "power3.out",
            scrollTrigger: { trigger: headerRef.current, start: "top 80%", toggleActions: "play none none none" } }
        );
      }

      // Form card
      gsap.fromTo(formRef.current,
        { x: -80, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: formRef.current, start: "top 80%", toggleActions: "play none none none" } }
      );

      // Right panel
      gsap.fromTo(rightRef.current,
        { x: 80, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: rightRef.current, start: "top 80%", toggleActions: "play none none none" } }
      );

      // Info cards stagger
      infoRefs.current.forEach((el, i) => {
        gsap.fromTo(el,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: i * 0.12,
            scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" } }
        );
      });

      // Floating decoration
      gsap.to(".contact-float", { y: -15, duration: 4, ease: "sine.inOut", repeat: -1, yoyo: true });

      // Grow lines
      gsap.utils.toArray<HTMLElement>(".contact-grow-line").forEach((line) => {
        gsap.fromTo(line, { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 1.1, ease: "power3.inOut",
            scrollTrigger: { trigger: line, start: "top 88%", toggleActions: "play none none none" } }
        );
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const inputClass = `
    w-full px-5 py-3.5 rounded-xl text-sm text-gray-800 bg-[#fafafa]
    border border-gray-200 outline-none
    focus:border-[#C6A15B] focus:ring-2 focus:ring-[#C6A15B]/20
    placeholder:text-gray-400 transition-all duration-300
  `;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 overflow-hidden"
      style={{ background: "linear-gradient(160deg, #000000 0%, #000000 40%, #000000 100%)" }}
    >
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(198,161,91,0.08) 0%, transparent 65%)" }} />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(158,42,43,0.08) 0%, transparent 65%)" }} />
      </div>

      {/* Decorative OM */}
      <div className="contact-float absolute top-16 right-12 text-[#C6A15B]/[0.05] font-serif select-none pointer-events-none"
        style={{ fontSize: "18vw", lineHeight: 1 }}>
        ॐ
      </div>

      <div className="max-w-[88%] mx-auto relative z-10">

        {/* ── HEADER ── */}
        <div ref={headerRef} className="text-center mb-20">
          <p className="text-[#C6A15B]/70 tracking-[0.3em] uppercase text-xs font-semibold mb-4">
            Get In Touch
          </p>
          <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            Contact{" "}
            <span style={{
              background: "linear-gradient(135deg, #C6A15B 0%, #E6C98A 50%, #C6A15B 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              Air Pushpak
            </span>
          </h2>
          <div className="contact-grow-line h-px w-24 mx-auto mt-6 bg-gradient-to-r from-transparent via-[#C6A15B]/60 to-transparent" />
          <p className="text-white/40 text-sm mt-4 max-w-md mx-auto leading-relaxed">
            Our aviation experts are available 24/7 to plan your perfect journey.
          </p>
        </div>

        {/* ── QUICK INFO STRIP ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
          {[
            { Icon: Clock,      label: "24/7 Support",      sub: "Always available",          color: "#C6A15B" },
            { Icon: Shield,     label: "Trusted & Certified",sub: "DGCA Approved",             color: "#22c55e" },
            { Icon: Headphones, label: "Expert Consultation",sub: "Personalised solutions",    color: "#60a5fa" },
          ].map(({ Icon, label, sub, color }, i) => (
            <div key={i} ref={addInfo}
              className="flex items-center gap-4 rounded-2xl p-5 border border-white/8"
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
                backdropFilter: "blur(12px)",
              }}>
              <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${color}20` }}>
                <Icon size={20} style={{ color }} />
              </div>
              <div>
                <p className="text-white/90 font-semibold text-sm">{label}</p>
                <p className="text-white/40 text-xs">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── MAIN GRID ── */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* FORM */}
          <div ref={formRef}
            className="rounded-3xl p-10 md:p-12 border border-white/10 relative overflow-hidden"
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)",
              backdropFilter: "blur(20px)",
            }}>
            {/* Top shimmer */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent" />

            <h3 className="text-2xl font-bold text-white mb-2"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
              Send Us a Message
            </h3>
            <div className="contact-grow-line h-px w-14 bg-gradient-to-r from-[#C6A15B] to-transparent mb-8" />

            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-[#C6A15B]/20 flex items-center justify-center">
                  <Send size={28} className="text-[#C6A15B]" />
                </div>
                <p className="text-white font-semibold text-lg">Message Received!</p>
                <p className="text-white/50 text-sm">Our team will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" required value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                  <input type="tel" placeholder="Phone Number" required value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
                </div>
                <input type="email" placeholder="Email Address" required value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
                <select value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })} className={inputClass}>
                  <option value="">Select Service</option>
                  <option>Char Dham Yatra</option>
                  <option>Do Dham Yatra</option>
                  <option>Private Jet Charter</option>
                  <option>Air Ambulance</option>
                  <option>Corporate Charter</option>
                  <option>Sky High Wedding</option>
                  <option>Aerial Photography</option>
                  <option>Other</option>
                </select>
                <textarea placeholder="Your Message" rows={4} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputClass} />
                <button type="submit"
                  className="w-full py-4 rounded-xl font-semibold text-sm tracking-wide
                  bg-gradient-to-r from-[#C6A15B] to-[#E6C98A] text-black
                  shadow-lg shadow-[#C6A15B]/20
                  hover:shadow-[#C6A15B]/40 hover:scale-[1.02]
                  transition-all duration-300 flex items-center justify-center gap-2">
                  <Send size={16} /> Send Message
                </button>
              </form>
            )}
          </div>

          {/* RIGHT SIDE */}
          <div ref={rightRef} className="space-y-6">

            {/* Contact Info */}
            <div className="rounded-3xl p-10 border border-white/10 relative overflow-hidden"
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
                backdropFilter: "blur(20px)",
              }}>
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#9E2A2B]/40 to-transparent" />

              <h3 className="text-2xl font-bold text-white mb-2"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                Contact Information
              </h3>
              <div className="contact-grow-line h-px w-14 bg-gradient-to-r from-[#9E2A2B] to-transparent mb-8" />

              <div className="space-y-6">
                {[
                  {
                    Icon: MapPin, color: "#9E2A2B",
                    title: "Air Pushpak Aviation Pvt. Ltd.",
                    sub: "Rajpur Road, Dehradun, Uttarakhand, India",
                  },
                  { Icon: Phone, color: "#C6A15B", title: "+91 98765 43210", sub: "Call us anytime, 24/7", href: "tel:+919876543210" },
                  { Icon: Mail,  color: "#60a5fa", title: "info@airpushpak.com", sub: "Email for inquiries", href: "mailto:info@airpushpak.com" },
                ].map(({ Icon, color, title, sub, href }, i) => (
                  <div key={i} ref={addInfo} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ backgroundColor: `${color}18` }}>
                      <Icon size={17} style={{ color }} />
                    </div>
                    <div>
                      {href
                        ? <a href={href} className="text-white/90 font-semibold text-sm hover:text-[#C6A15B] transition-colors">{title}</a>
                        : <p className="text-white/90 font-semibold text-sm">{title}</p>
                      }
                      <p className="text-white/40 text-xs mt-0.5">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              style={{ boxShadow: "0 25px 60px rgba(0,0,0,0.5)" }}>
              {/* Gold top accent */}
              <div className="h-1 bg-gradient-to-r from-[#9E2A2B] via-[#C6A15B] to-[#9E2A2B]" />
              <iframe
                title="Dehradun Map"
                src="https://www.google.com/maps?q=Dehradun,Uttarakhand,India&output=embed"
                width="100%"
                height="260"
                loading="lazy"
                className="w-full block"
                style={{ filter: "grayscale(20%) contrast(1.1)" }}
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;