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

  const driverTopics = [
    { name: "Display & Graphics", path: "/drivers/graphics" },
    { name: "Sound & Audio", path: "/drivers/audio" },
    { name: "WiFi & Network", path: "/drivers/network" },
    { name: "Printer Drivers", path: "/drivers/printer" },
    { name: "USB & Bluetooth", path: "/drivers/usb" },
  ];

  const policies = [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms of Service", path: "/terms-of-service" },
    { name: "Disclaimer", path: "/disclaimer" },
    { name: "Cookie Policy", path: "/cookie-policy" },
  ];

  const LinkColumn = ({ title, links }) => (
    <div>
      <h3 className="mb-6 text-[17px] font-bold text-[#080d2f]">{title}</h3>
      <div className="space-y-3.5">
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="block text-[14px] text-[#3f4758] transition hover:text-blue-700"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <footer className="relative w-full overflow-hidden bg-[#eceff5] font-['Poppins']">
      {/* White Top Area */}
      <div className="absolute left-0 top-0 h-[150px] w-full bg-white" />

      {/* CTA */}
      <div className="relative z-10 mx-auto max-w-[1620px] px-6 pt-20">
        <div className="relative mx-auto overflow-hidden rounded-[8px] bg-blue-700 px-8 py-11 shadow-[0_28px_70px_rgba(15,23,42,0.20)] md:px-14 lg:px-16">
          <div className="absolute right-[-95px] top-[-210px] h-[440px] w-[440px] rounded-full bg-[#ff744f]" />

          <div className="relative z-10 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="max-w-[560px] text-[32px] leading-[1.25] text-white md:text-[42px]">
              Start learning about software drivers.
            </h2>

            <Link
              to="/ask"
              className="inline-flex w-fit items-center gap-3 rounded-[4px] bg-white px-7 py-4 text-[15px] font-semibold text-[#080d2f] shadow-sm transition hover:-translate-y-1"
            >
              Ask Question
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Main */}
      <div className="relative z-10 mx-auto max-w-[1620px] px-6 pb-20 pt-20">
        <div className="grid grid-cols-1 gap-50 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="mb-7 inline-block">
              <img
                src="/logo-rok.avif"
                alt="Nexevonix"
                className="h-16 w-auto object-contain"
              />
            </Link>

            <p className="mb-6 max-w-[330px] text-[14px] leading-7 text-[#3f4758]">
              Simple educational content about software drivers, hardware
              connection topics, and everyday computer learning.
            </p>

            <a
              href="mailto:info@nexevonix.com"
              className="inline-flex items-center gap-2 text-[14px] text-[#3f4758] transition hover:text-blue-700"
            >
              <Mail size={16} />
              info@nexevonix.com
            </a>
          </div>

          <LinkColumn title="Company" links={companyLinks} />
          <LinkColumn title="Driver Topics" links={driverTopics} />
          <LinkColumn title="Policies" links={policies} />
        </div>
      </div>

      {/* Bottom */}
      <div className="relative z-10 border-t border-[#d8dde7] py-6 text-center">
        <p className="text-[13px] text-[#5f6b7a]">
          Copyright © {currentYear} Nexevonix. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;