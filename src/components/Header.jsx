import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  Cpu,
  Settings,
  Usb,
  ShieldCheck,
  Monitor,
  Volume2,
  Wifi,
  HardDrive,
  Keyboard,
  Printer,
  ScanLine,
  Webcam,
  Tv,
  Home as HomeIcon,
  Info,
  ArrowRight,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const services = [
  {
    subtitle: "Essential Drivers",
    items: [
      { name: "Chipset Driver", desc: "Core system link", icon: Cpu, path: "/drivers/chipset" },
      { name: "Graphics Driver", desc: "Display visuals", icon: Monitor, path: "/drivers/graphics" },
      { name: "Audio Driver", desc: "Sound output", icon: Volume2, path: "/drivers/audio" },
      { name: "Network Driver", desc: "WiFi & internet", icon: Wifi, path: "/drivers/network" },
    ],
  },
  {
    subtitle: "Hardware Drivers",
    items: [
      { name: "Storage Controller", desc: "SSD & HDD", icon: HardDrive, path: "/drivers/storage" },
      { name: "USB Support", desc: "Port behavior", icon: Usb, path: "/drivers/usb" },
      { name: "Bluetooth Driver", desc: "Wireless devices", icon: Settings, path: "/drivers/bluetooth" },
      { name: "Input Drivers", desc: "Keyboard & touchpad", icon: Keyboard, path: "/drivers/input" },
    ],
  },
  {
    subtitle: "Peripheral Drivers",
    items: [
      { name: "Printer Driver", desc: "Print behavior", icon: Printer, path: "/drivers/printer" },
      { name: "Scanner Support", desc: "Scan basics", icon: ScanLine, path: "/drivers/scanner" },
      { name: "Webcam Driver", desc: "Camera access", icon: Webcam, path: "/drivers/webcam" },
      { name: "Power Management", desc: "Energy efficiency", icon: Settings, path: "/drivers/power-management" },
    ],
  },
  {
    subtitle: "Advanced Topics",
    items: [
      { name: "BIOS/UEFI", desc: "Startup basics", icon: Settings, path: "/drivers/bios" },
      { name: "Security Drivers", desc: "Safe system access", icon: ShieldCheck, path: "/drivers/security" },
      { name: "Monitor Driver", desc: "Screen settings", icon: Tv, path: "/drivers/monitor" },
      { name: "Advanced Display", desc: "Visual stability", icon: Monitor, path: "/drivers/advanced" },
    ],
  },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const location = useLocation();
  const categoryRef = useRef(null);
  const searchRef = useRef(null);

  const allDriverItems = services.flatMap((group) =>
    group.items.map((item) => ({ ...item, group: group.subtitle }))
  );

  const filteredDrivers = allDriverItems.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const navLinks = [
    { name: "Home", path: "/", icon: HomeIcon },
    { name: "About", path: "/about", icon: Info },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setIsCategoryOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsCategoryOpen(false);
    setIsSearchOpen(false);
    setIsMenuOpen(false);
  }, [location]);

  return (
    <header className="sticky left-0 top-0 z-[100] w-full bg-white font-['Poppins']">
      <div className="w-full">
        <div className="flex h-[88px] w-full items-center justify-between bg-white">

          {/* LOGO LEFT */}
          <div className="relative flex h-full w-[260px] xl:w-[320px] items-center bg-gradient-to-r from-blue-700 to-blue-600 px-6 xl:px-10">
            <div className="absolute right-[-48px] xl:right-[-58px] top-0 h-full w-[100px] xl:w-[120px] skew-x-[-28deg] bg-blue-600" />

            <Link to="/" className="relative z-10 flex items-center">
              <img
                src="/logo.png"
                alt="Nexlear Town"
                className="h-10 xl:h-14 w-auto object-contain"
              />
            </Link>
          </div>

          {/* SEARCH CENTER */}
          <div className="hidden flex-1 items-center justify-center lg:flex px-4" ref={searchRef}>
            <div className="relative w-full max-w-[480px]">
              <div className="flex h-[48px] w-full items-center rounded-full border border-[#e5e7eb] bg-[#f8fafc] px-4 transition-all focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-50/50">
                <Search size={18} className="text-[#667085]" />

                <input
                  type="text"
                  placeholder="Search driver topics..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  onFocus={() => setIsSearchOpen(true)}
                  className="h-full w-full bg-transparent pl-3 text-[14px] text-[#111827] outline-none placeholder:text-[#667085]"
                />
              </div>

              <div
                className={`absolute left-0 top-full mt-3 w-full overflow-hidden rounded-2xl border border-[#eceff5] bg-white shadow-[0_25px_70px_rgba(15,23,42,0.15)] transition-all duration-300 z-50 ${isSearchOpen && searchTerm
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-3 opacity-0"
                  }`}
              >
                <div className="max-h-[340px] overflow-y-auto p-3">
                  {filteredDrivers.length > 0 ? (
                    filteredDrivers.map((item) => {
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="group flex items-center gap-4 rounded-xl p-3 transition hover:bg-[#f3f6fb]"
                        >
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf1ff] text-blue-700 group-hover:bg-blue-700 group-hover:text-white">
                            <Icon size={18} />
                          </span>

                          <span>
                            <span className="block text-[14px] font-semibold text-[#111827]">
                              {item.name}
                            </span>
                            <span className="block text-[12px] text-[#7b8794]">
                              {item.group}
                            </span>
                          </span>
                        </Link>
                      );
                    })
                  ) : (
                    <div className="p-8 text-center text-[#7b8794]">
                      <Search size={30} className="mx-auto mb-2 opacity-20" />
                      <p className="text-[14px]">No driver topic found.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* NAV RIGHT */}
          <nav className="hidden items-center gap-6 xl:gap-8 pr-6 xl:pr-10 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[14px] xl:text-[15px] font-semibold transition whitespace-nowrap ${location.pathname === link.path
                    ? "text-blue-700"
                    : "text-[#111827] hover:text-blue-700"
                  }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="relative" ref={categoryRef}>
              <button
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className={`flex items-center gap-1.5 text-[14px] xl:text-[15px] font-semibold transition whitespace-nowrap ${isCategoryOpen
                    ? "text-blue-700"
                    : "text-[#111827] hover:text-blue-700"
                  }`}
              >
                Drivers
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${isCategoryOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              <div
                className={`absolute right-0 top-full mt-8 w-[320px] overflow-hidden rounded-[24px] border border-[#eceff5] bg-white shadow-[0_30px_90px_rgba(15,23,42,0.18)] transition-all duration-300 z-50 ${isCategoryOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-5 opacity-0"
                  }`}
              >
                <div className="max-h-[400px] overflow-y-auto bg-[#fbfcfd] p-4">
                  {services.map((service, idx) => (
                    <div key={idx} className="mb-5 last:mb-0">
                      <h3 className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[1.4px] text-blue-600/70">
                        {service.subtitle}
                      </h3>

                      <div className="space-y-2">
                        {service.items.map((item) => {
                          const Icon = item.icon;

                          return (
                            <Link
                              key={item.path}
                              to={item.path}
                              className="group flex items-center gap-3 rounded-xl bg-white p-3 transition hover:bg-blue-50"
                            >
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white">
                                <Icon size={17} />
                              </div>

                              <div>
                                <span className="block text-[13px] font-semibold text-[#111827]">
                                  {item.name}
                                </span>
                                <span className="block text-[11px] text-[#7b8794]">
                                  {item.desc}
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to="/ask"
              className="flex h-[48px] xl:h-[56px] items-center gap-2 xl:gap-3 bg-gradient-to-r from-blue-600 to-blue-700 px-6 xl:px-8 text-[14px] xl:text-[15px] font-bold text-white transition hover:shadow-lg active:scale-95 whitespace-nowrap"
            >
              Learn More
              <ArrowRight size={18} />
            </Link>
          </nav>

          {/* MOBILE TOGGLE */}
          <div className="flex items-center gap-4 pr-6 lg:hidden">
             <button
              onClick={() => setIsMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <div
        className={`fixed inset-0 z-[200] bg-white transition-all duration-500 lg:hidden ${
          isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Mobile Header */}
          <div className="flex h-[88px] items-center justify-between px-6 border-b border-gray-100">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>
              <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
            </Link>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-900"
            >
              <X size={24} />
            </button>
          </div>

          {/* Mobile Search */}
          <div className="p-6 border-b border-gray-100">
            <div className="relative">
              <div className="flex h-12 w-full items-center rounded-xl border border-gray-200 bg-gray-50 px-4">
                <Search size={18} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search drivers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-full w-full bg-transparent pl-3 text-sm outline-none"
                />
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            {/* Quick Links */}
            <div className="mb-10 grid grid-cols-2 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-blue-50 py-6 text-blue-700 transition active:scale-95"
                >
                  <link.icon size={22} />
                  <span className="text-[14px] font-bold">{link.name}</span>
                </Link>
              ))}
            </div>

            {/* Drivers List */}
            <div className="space-y-8">
              {services.map((service, idx) => (
                <div key={idx}>
                  <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[1.5px] text-blue-600/70">
                    {service.subtitle}
                  </h3>
                  <div className="grid gap-3">
                    {service.items.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition active:bg-blue-50"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                          <item.icon size={18} />
                        </div>
                        <div>
                          <span className="block text-[14px] font-semibold text-gray-900">
                            {item.name}
                          </span>
                          <span className="block text-[11px] text-gray-500">
                            {item.desc}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-10 pb-6">
              <Link
                to="/ask"
                className="flex h-14 items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 font-bold text-white shadow-lg"
              >
                Learn More
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;