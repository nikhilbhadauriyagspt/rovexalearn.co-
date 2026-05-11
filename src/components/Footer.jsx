import React from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Ask Us", path: "/ask" },
  ];

  const driverTopics1 = [
    { name: "Chipset Driver", path: "/drivers/chipset" },
    { name: "Graphics Driver", path: "/drivers/graphics" },
    { name: "Audio Driver", path: "/drivers/audio" },
    { name: "Network Driver", path: "/drivers/network" },
    { name: "Storage Controller", path: "/drivers/storage" },
    { name: "USB Support", path: "/drivers/usb" },
    { name: "Bluetooth Driver", path: "/drivers/bluetooth" },
    { name: "Input Drivers", path: "/drivers/input" },
  ];

  const driverTopics2 = [
    { name: "Printer Driver", path: "/drivers/printer" },
    { name: "Scanner Support", path: "/drivers/scanner" },
    { name: "Webcam Driver", path: "/drivers/webcam" },
    { name: "BIOS/UEFI", path: "/drivers/bios" },
    { name: "Security Drivers", path: "/drivers/security" },
    { name: "Monitor Driver", path: "/drivers/monitor" },
    { name: "Advanced Display", path: "/drivers/advanced" },
  ];

  const policies = [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms of Service", path: "/terms-of-service" },
    { name: "Disclaimer", path: "/disclaimer" },
    { name: "Cookie Policy", path: "/cookie-policy" },
  ];

  const LinkColumn = ({ title, links }) => (
    <div>
      {title && (
        <h3 className="mb-4 text-[16px] font-semibold text-[#07152f]">
          {title}
        </h3>
      )}

      <div className={`space-y-2.5 ${!title ? "lg:mt-[40px]" : ""}`}>
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="block text-[14px] leading-6 text-[#4f5f73] transition hover:text-blue-700"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <footer className="w-full overflow-hidden bg-[#f3f7ff] font-['Poppins']">
      {/* Compact Full Width CTA */}
      <div className="w-full bg-blue-700 px-6 py-9">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-[920px] text-[26px] leading-tight text-white md:text-[30px]">
            Learn software driver topics in a simple and clear way.
          </h2>

          <Link
            to="/ask"
            className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[14px] font-semibold text-blue-700 transition hover:-translate-y-1"
          >
            Ask Question
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-9 px-6 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:pr-8">
          <Link to="/" className="mb-5 inline-block">
            <img
              src="/logo.png"
              alt="Swift Club Learn"
              className="h-18 w-auto bg-blue-700 p-3 rounded-full object-contain"
            />
          </Link>

          <p className="mb-4 max-w-[340px] text-[14px] leading-7 text-[#4f5f73]">
            Beginner-friendly educational content about software drivers,
            hardware communication, and everyday computer learning.
          </p>

          <a
            href="mailto:info@swiftclublearn.co"
            className="inline-flex items-center gap-2 text-[14px] text-[#4f5f73] transition hover:text-blue-700"
          >
            <Mail size={15} />
            info@swiftclublearn.co
          </a>
        </div>

        <LinkColumn title="Company" links={companyLinks} />
        <LinkColumn title="Driver Topics" links={driverTopics1} />
        <LinkColumn title="" links={driverTopics2} />
        <LinkColumn title="Policies" links={policies} />
      </div>

      {/* Bottom */}
      <div className="border-t border-blue-100 bg-white/60 py-5 text-center">
        <p className="text-[13px] text-[#5f6b7a]">
          Copyright © {currentYear} Swift Club Learn. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;