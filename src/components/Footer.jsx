import React from "react";
import { Link } from "react-router-dom";
import { 
  Mail, MapPin, ArrowRight
} from "lucide-react";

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

  return (
    <footer className="w-full bg-white font-['Poppins'] text-[#111827] border-t border-slate-100">
      <div className="w-full px-6 py-16 md:py-20">
        <div className="mx-auto max-w-[1700px]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_2.5fr_1fr]">
            
            {/* Logo & Info */}
            <div className="space-y-8">
              <Link to="/" className="inline-block">
                <img
                  src="/logo11.png"
                  alt="Nexlear Town"
                  className="h-16 w-auto object-contain"
                />
              </Link>
              
              <p className="text-[15px] leading-8 text-[#667085] max-w-[360px]">
                Nexlear Town is a dedicated educational platform helping 
                everyday users understand software drivers and hardware communication.
              </p>

              <div className="space-y-4">
                <a 
                  href="mailto:info@nexleartown.co" 
                  className="flex items-center gap-4 text-[#111827] hover:text-blue-600 transition-colors group"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Mail size={20} />
                  </div>
                  <span className="text-[15px] font-medium">info@nexleartown.co</span>
                </a>
              </div>
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {services.map((group, idx) => (
                <div key={idx} className="space-y-6">
                  <h3 className="text-[13px] font-bold uppercase tracking-[1.5px] text-blue-700">
                    {group.subtitle}
                  </h3>
                  <ul className="space-y-4">
                    {group.items.map((item, i) => (
                      <li key={i}>
                        <Link 
                          to={item.path} 
                          className="text-[14px] font-medium text-[#667085] transition hover:text-blue-700 hover:translate-x-1 inline-block"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h3 className="text-[13px] font-bold uppercase tracking-[1.5px] text-blue-700">
                Quick Links
              </h3>
              <ul className="space-y-4">
                <li>
                  <Link to="/" className="text-[15px] font-semibold text-[#111827] hover:text-blue-700 transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-[15px] font-semibold text-[#111827] hover:text-blue-700 transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/ask" className="text-[15px] font-semibold text-[#111827] hover:text-blue-700 transition">
                    Ask Us
                  </Link>
                </li>
                <li className="pt-4">
                  <Link
                    to="/ask"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-[14px] font-bold text-white transition hover:bg-blue-800"
                  >
                    Learn More
                    <ArrowRight size={16} />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright Section */}
          <div className="mt-16 pt-8 border-t border-slate-100 text-center space-y-4">
            <p className="text-[14px] font-medium text-[#667085]">
              © {currentYear} Nexlear Town. All rights reserved.
            </p>
            
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
              <Link to="/privacy-policy" className="text-[13px] font-medium text-[#667085] hover:text-blue-700 transition">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="text-[13px] font-medium text-[#667085] hover:text-blue-700 transition">
                Terms of Service
              </Link>
              <Link to="/cookie-policy" className="text-[13px] font-medium text-[#667085] hover:text-blue-700 transition">
                Cookie Policy
              </Link>
              <Link to="/disclaimer" className="text-[13px] font-medium text-[#667085] hover:text-blue-700 transition">
                Disclaimer
              </Link>
            </div>
          </div>

        
        </div>
      </div>
    </footer>
  );
};

export default Footer;
