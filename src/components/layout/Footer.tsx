import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  const quickLinks = [
    { name: "About Us",        path: "/about" },
    { name: "Our Fleet",       path: "/fleet" },
    { name: "Safety Standards",path: "/safety" },
    { name: "Pilots & Crew",   path: "/pilots-crew" },
  ];

  const services = [
    { name: "Char Dham Yatra",   path: "/services/char-dham-yatra" },
    { name: "Air Ambulance",     path: "/services/air-ambulance" },
    { name: "Private Jet Charter",path: "/private-jet" },
    { name: "Corporate Charter", path: "/services/delegation-charter" },
  ];

  return (
    <footer className="relative bg-[#000000] text-white overflow-hidden">

      {/* Animated Gold Shimmer Line — top border */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-80" />

      {/* Soft Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,0,0.07),transparent_60%)] pointer-events-none" />

      {/* Centered Content */}
      <div className="max-w-[80%] mx-auto py-24 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16"
        >

          {/* Brand */}
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-3xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-300 bg-clip-text text-transparent">
                Air Pushpak
              </h3>
              <p className="text-gray-500 text-sm tracking-widest">Aviation</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium helicopter charter services across India.
              Pilgrimage aviation, executive transport, and
              emergency response solutions.
            </p>
            <div className="flex gap-5 pt-2">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.2 }}
                  className="p-3 rounded-lg bg-white/5 border border-white/10 text-gray-400
                    hover:text-yellow-400 hover:border-yellow-400
                    hover:shadow-[0_0_15px_rgba(255,215,0,0.4)]
                    transition-all duration-300"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-8 text-white">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="relative text-gray-400 text-sm transition-colors duration-300
                      hover:text-yellow-400
                      after:content-[''] after:absolute after:left-0 after:-bottom-1
                      after:w-0 after:h-[1px] after:bg-yellow-400
                      after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-8 text-white">Services</h4>
            <ul className="space-y-4">
              {services.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="relative text-gray-400 text-sm transition-colors duration-300
                      hover:text-yellow-400
                      after:content-[''] after:absolute after:left-0 after:-bottom-1
                      after:w-0 after:h-[1px] after:bg-yellow-400
                      after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-8 text-white">Contact Us</h4>
            <ul className="space-y-6 text-sm text-gray-400">
              <li className="flex items-start gap-4">
                <MapPin size={18} className="text-yellow-400 mt-1 flex-shrink-0" />
                <span>Air Pushpak Aviation Pvt. Ltd.<br />Dehradun, Uttarakhand, India</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-yellow-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-yellow-400 transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-yellow-400 flex-shrink-0" />
                <a href="mailto:info@airpushpak.com" className="hover:text-yellow-400 transition-colors">
                  info@airpushpak.com
                </a>
              </li>
            </ul>
          </div>

        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Air Pushpak Aviation Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-8">
              <Link to="/privacy" className="hover:text-yellow-400 transition-colors">Privacy Policy</Link>
              <Link to="/terms"   className="hover:text-yellow-400 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>

      </div>

      {/* ══════════════════════════════════════════════════════
          GIANT BRAND WORDMARK — Gucci-style
          Full viewport width, bold serif, white, edge-to-edge
      ══════════════════════════════════════════════════════ */}
      <div className="relative w-full overflow-hidden select-none pointer-events-none pb-3">

        {/* Faint gold rule sitting just above the letters */}
       

        <h2 className="text-white font-bold leading-none tracking-tighter text-center w-full"
        style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: "clamp(68px, 13.5vw, 220px)",
        letterSpacing: "-0.025em",
        opacity: 0.93,
        WebkitTextStroke: "1px rgba(198,161,91,0.22)",
        }}>
         AIR PUSHPAK
        </h2>

        {/* Subtle gold glow pooling under the text */}
        <div
          className="absolute bottom-0 inset-x-0 h-24 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 100% at 50% 100%, rgba(198,161,91,0.06) 0%, transparent 70%)" }}
        />

      </div>

    </footer>
  );
};

export default Footer;