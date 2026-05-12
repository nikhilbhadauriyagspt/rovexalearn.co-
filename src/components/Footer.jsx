import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Ask Us", path: "/ask" },
  ];

  const helpLinks = [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms of Service", path: "/terms-of-service" },
    { name: "Disclaimer", path: "/disclaimer" },
    { name: "Cookie Policy", path: "/cookie-policy" },
  ];

  const driverTopics = [
    { name: "Graphics Driver", path: "/drivers/graphics" },
    { name: "Audio Driver", path: "/drivers/audio" },
    { name: "Network Driver", path: "/drivers/network" },
    { name: "Chipset Driver", path: "/drivers/chipset" },
    { name: "Storage Driver", path: "/drivers/storage" },
    { name: "USB Driver", path: "/drivers/usb" },
    { name: "Bluetooth Driver", path: "/drivers/bluetooth" },
    { name: "Input Driver", path: "/drivers/input" },
    { name: "Printer Driver", path: "/drivers/printer" },
    { name: "Scanner Driver", path: "/drivers/scanner" },
    { name: "Webcam Driver", path: "/drivers/webcam" },
    { name: "BIOS Driver", path: "/drivers/bios" },
    { name: "Security Driver", path: "/drivers/security" },
    { name: "Monitor Driver", path: "/drivers/monitor" },
    { name: "Power Management", path: "/drivers/power-management" },
    { name: "Advanced Display", path: "/drivers/advanced" },
  ];

  const LinkColumn = ({ title, links, isScrollable }) => (
    <div>
      <h3 className="mb-8 text-[16px] font-bold text-cyan-300">
        {title}
      </h3>

      <div className={`space-y-4 ${isScrollable ? 'max-h-[160px] overflow-y-auto pr-2 custom-scrollbar' : ''}`}>
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="block text-[15px] font-medium text-white transition hover:text-cyan-300"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <footer className="relative w-full overflow-hidden bg-[#5B2BE0] font-['Poppins'] text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-[#4d5ef6] via-[#2b4ce0] to-[#2023d2]" />
      <div className="absolute inset-0 bg-[linear-gradient(168deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_42%,rgba(0,0,0,0.03)_100%)]" />
      <div className="absolute -left-40 -top-48 h-[520px] w-[520px] rounded-full bg-white/5" />

      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 pb-16 pt-28 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="mb-8 inline-block">
            <img
              src="/logo.png"
              alt="Civic Bright Branch"
              className="h-16 w-auto object-contain"
            />
          </Link>

          <p className="max-w-[360px] text-[15px] leading-8 text-white/55">
            Civic Bright Branch shares simple educational content about software
            drivers, hardware communication, and everyday computer learning.
          </p>
        </div>

        <LinkColumn title="Company" links={companyLinks} />
        <LinkColumn title="Help Links" links={helpLinks} />
        <LinkColumn title="Driver Topics" links={driverTopics} isScrollable={true} />
      </div>

      <div className="relative z-10 border-t border-white/10 py-8 text-center">
        <p className="text-[14px] text-white/50">
          Copyright © {currentYear}, Civic Bright Branch. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;