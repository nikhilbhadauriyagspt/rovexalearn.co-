import React from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowRight } from "lucide-react";

const services = [
  {
    subtitle: "Essential Drivers",
    items: [
      { name: "Chipset Driver", path: "/drivers/chipset" },
      { name: "Graphics Driver", path: "/drivers/graphics" },
      { name: "Audio Driver", path: "/drivers/audio" },
      { name: "Network Driver", path: "/drivers/network" },
    ],
  },
  {
    subtitle: "Hardware Drivers",
    items: [
      { name: "Storage Controller", path: "/drivers/storage" },
      { name: "USB Support", path: "/drivers/usb" },
      { name: "Bluetooth Driver", path: "/drivers/bluetooth" },
      { name: "Input Drivers", path: "/drivers/input" },
    ],
  },
  {
    subtitle: "Peripheral Drivers",
    items: [
      { name: "Printer Driver", path: "/drivers/printer" },
      { name: "Scanner Support", path: "/drivers/scanner" },
      { name: "Webcam Driver", path: "/drivers/webcam" },
      { name: "Power Management", path: "/drivers/power-management" },
    ],
  },
  {
    subtitle: "Advanced Topics",
    items: [
      { name: "BIOS/UEFI", path: "/drivers/bios" },
      { name: "Security Drivers", path: "/drivers/security" },
      { name: "Monitor Driver", path: "/drivers/monitor" },
      { name: "Advanced Display", path: "/drivers/advanced" },
    ],
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Ask Us", path: "/ask" },
  ];

  const policyLinks = [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms of Service", path: "/terms-of-service" },
    { name: "Cookie Policy", path: "/cookie-policy" },
    { name: "Disclaimer", path: "/disclaimer" },
  ];

  return (
    <footer className="w-full overflow-hidden border-t border-slate-100 bg-white font-['Poppins'] text-[#111827]">
      <div className="relative px-6 py-16 md:py-20">
        

        <div className="relative z-10 mx-auto max-w-[1700px]">
          <div className="mb-14 flex flex-col justify-between gap-8 border-b border-slate-100 pb-12 lg:flex-row lg:items-center">
            <div>
              <Link to="/" className="mb-6 inline-block">
                <img
                  src="/logo.png"
                  alt="Rovexa Learn"
                  className="h-16 w-auto object-contain"
                />
              </Link>

              <p className="max-w-[560px] text-[16px] leading-8 text-[#667085]">
                Rovexa Learn is a dedicated educational platform helping
                everyday users understand software drivers and hardware
                communication.
              </p>
            </div>

            <a
              href="mailto:info@rovexalearn.co"
              className="inline-flex h-[56px] w-fit items-center gap-3 bg-blue-600 px-8 text-[14px]   text-white transition hover:bg-blue-700"
            >
              <Mail size={18} />
              info@rovexalearn.co
            </a>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[2.4fr_0.8fr_0.8fr]">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {services.map((group, idx) => (
                <div key={idx}>
                  <h3 className="mb-6 text-[13px]  uppercase tracking-[0.18em] text-blue-600">
                    {group.subtitle}
                  </h3>

                  <ul className="space-y-4">
                    {group.items.map((item, i) => (
                      <li key={i}>
                        <Link
                          to={item.path}
                          className="inline-block text-[14px] font-medium text-[#667085] transition hover:translate-x-1 hover:text-blue-700"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div>
              <h3 className="mb-6 text-[13px]  uppercase tracking-[0.18em] text-blue-600">
                Quick Links
              </h3>

              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="inline-block text-[14px] font-medium text-[#667085] transition hover:translate-x-1 hover:text-blue-700"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-6 text-[13px]  uppercase tracking-[0.18em] text-blue-600">
                Privacy
              </h3>

              <ul className="space-y-4">
                {policyLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="inline-block text-[14px] font-medium text-[#667085] transition hover:translate-x-1 hover:text-blue-700"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 border-t border-slate-100 pt-7 text-center">
            <p className="text-[14px] font-medium text-[#667085]">
              © {currentYear} Rovexa Learn. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;