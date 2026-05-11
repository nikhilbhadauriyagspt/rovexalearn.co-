import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  Home as HomeIcon,
  Info,
  ArrowRight,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const services = [
  {
    subtitle: "Essential Drivers",
    items: [
      { name: "Chipset Driver", desc: "Core system link", image: "/chipset.avif", path: "/drivers/chipset" },
      { name: "Graphics Driver", desc: "Display visuals", image: "/graphics.avif", path: "/drivers/graphics" },
      { name: "Audio Driver", desc: "Sound output", image: "/audio.avif", path: "/drivers/audio" },
      { name: "Network Driver", desc: "WiFi & internet", image: "/network.avif", path: "/drivers/network" },
    ],
  },
  {
    subtitle: "Hardware Drivers",
    items: [
      { name: "Storage Controller", desc: "SSD & HDD", image: "/storage.avif", path: "/drivers/storage" },
      { name: "USB Support", desc: "Port behavior", image: "/usb.avif", path: "/drivers/usb" },
      { name: "Bluetooth Driver", desc: "Wireless devices", image: "/bluetooth.avif", path: "/drivers/bluetooth" },
      { name: "Input Drivers", desc: "Keyboard & touchpad", image: "/keyboard.avif", path: "/drivers/keyboard" },
    ],
  },
  {
    subtitle: "Peripheral Drivers",
    items: [
      { name: "Printer Driver", desc: "Print behavior", image: "/printer.avif", path: "/drivers/printer" },
      { name: "Scanner Support", desc: "Scan basics", image: "/scanner.avif", path: "/drivers/scanner" },
      { name: "Webcam Driver", desc: "Camera access", image: "/webcam.avif", path: "/drivers/webcam" },
      { name: "Power Management", desc: "Energy efficiency", image: "/power.avif", path: "/drivers/power-management" },
    ],
  },
  {
    subtitle: "Advanced Topics",
    items: [
      { name: "BIOS/UEFI", desc: "Startup basics", image: "/bios.avif", path: "/drivers/bios" },
      { name: "Security Drivers", desc: "Safe system access", image: "/security.avif", path: "/drivers/security" },
      { name: "Monitor Driver", desc: "Screen settings", image: "/monitor.avif", path: "/drivers/monitor" },
      { name: "Advanced Display", desc: "Visual stability", image: "/display.avif", path: "/drivers/advanced" },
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
    <header className="relative z-[100] w-full border-b border-blue-800 bg-blue-700 font-['Poppins'] shadow-[0_12px_35px_rgba(15,23,42,0.1)]">
      <div className="mx-auto max-w-[1850px] px-5 lg:px-8">
        <div className="flex h-[94px] items-center justify-between gap-4 md:gap-8">
          
          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src="/logo.png"
              alt="Swift Club Learn"
              className="h-10 w-auto  object-contain md:h-14"
            />
          </Link>

          {/* Search - Centered and Full Width */}
          <div
            className="relative hidden md:flex flex-1 justify-center max-w-3xl mx-auto"
            ref={searchRef}
          >
            <div className="flex h-[52px] w-full items-center rounded-xl bg-white border border-transparent shadow-sm focus-within:ring-2 focus-within:ring-blue-400/50 transition-all">
              <div className="flex h-full w-[60px] items-center justify-center">
                <Search size={22} className="text-slate-400" />
              </div>

              <input
                type="text"
                placeholder="Search driver topics, bios, or chipset..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                className="h-full w-full bg-transparent pr-4 text-[15px] text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>

            <div
              className={`absolute left-0 top-full mt-3 w-full overflow-hidden rounded-2xl border border-[#eceff5] bg-white shadow-[0_25px_60px_rgba(15,23,42,0.15)] transition-all duration-300 ${
                isSearchOpen && searchTerm
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-3 opacity-0"
              }`}
            >
              <div className="max-h-[380px] overflow-y-auto p-2">
                {filteredDrivers.length > 0 ? (
                  filteredDrivers.map((item) => {
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="flex items-center gap-4 rounded-xl p-3 transition hover:bg-[#f3f6fb] group"
                      >
                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <span>
                          <span className="block text-[14px] font-bold text-[#111827]">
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

          {/* Right Section: Nav + CTA */}
          <div className="flex items-center gap-6 xl:gap-10">
            {/* Nav */}
            <nav className="hidden items-center gap-8 xl:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-[15px] font-semibold transition ${
                    location.pathname === link.path
                      ? "text-white"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="relative" ref={categoryRef}>
                <button
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className={`flex items-center gap-1.5 text-[15px] font-semibold transition ${
                    isCategoryOpen ? "text-white" : "text-blue-100 hover:text-white"
                  }`}
                >
                  Drivers
                  <ChevronDown size={14} className={`transition-transform duration-300 ${isCategoryOpen ? "rotate-180" : ""}`} />
                </button>

                {/* New Mega Menu Design - More Compact */}
                <div
                  className={`absolute right-[-100px] top-full mt-6 w-[950px] overflow-hidden rounded-[24px] border border-[#eceff5] bg-white shadow-[0_40px_100px_rgba(15,23,42,0.2)] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isCategoryOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-8 opacity-0"
                  }`}
                >
                  <div className="grid grid-cols-4 gap-3 p-5 bg-[#fbfcfd]">
                    {services.map((service, idx) => (
                      <div key={idx} className="flex flex-col">
                        <h4 className="mb-3 px-2 text-[10px] font-extrabold uppercase tracking-[1.5px] text-blue-600/60">
                          {service.subtitle}
                        </h4>

                        <div className="space-y-1.5">
                          {service.items.map((item) => {
                            return (
                              <Link
                                key={item.path}
                                to={item.path}
                                className="group flex items-center gap-3 rounded-xl bg-white p-2 border border-slate-100/50 shadow-sm transition-all duration-300 hover:border-blue-500/30 hover:shadow-md hover:-translate-y-0.5"
                              >
                                <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg">
                                  <img 
                                    src={item.image} 
                                    alt={item.name} 
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <span className="block text-[12px] font-bold text-[#111827] group-hover:text-blue-600 transition-colors truncate">
                                    {item.name}
                                  </span>
                                  <span className="block text-[10px] text-[#7b8794] line-clamp-1">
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
                  
                  <div className="bg-slate-900 py-3 flex items-center justify-between px-8">
                    <p className="text-white text-[12px] font-medium opacity-90"></p>
                    <Link to="/ask" className="flex items-center gap-2 text-white text-[12px] font-bold hover:text-blue-400 transition-colors">
                      Learn More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </nav>

            {/* CTA */}
            <Link
              to="/ask"
              className="hidden h-[52px] shrink-0 items-center rounded-xl bg-white px-8 text-[15px] font-bold text-blue-700 transition hover:bg-blue-50 hover:shadow-lg lg:flex"
            >
              Learn More
              <ArrowRight size={18} className="ml-2" />
            </Link>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-800 text-white xl:hidden"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[100] bg-white transition-all duration-500 xl:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-[84px] items-center justify-between border-b border-[#eeeeee] px-6">
          <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
          <button onClick={() => setIsMenuOpen(false)} className="h-10 w-10 flex items-center justify-center bg-[#f3f5f9] rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="h-[calc(100vh-84px)] overflow-y-auto p-6">
          <div className="mb-7 flex h-[56px] items-center rounded-xl bg-[#f3f5f9] px-4 border border-transparent focus-within:bg-white focus-within:border-blue-500 transition-all">
            <Search size={20} className="mr-3 text-blue-700" />
            <input
              type="text"
              placeholder="Search driver topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-[15px] outline-none font-medium"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="flex flex-col gap-2 p-4 rounded-2xl bg-[#f3f5f9] font-bold text-[#10163A]"
              >
                <link.icon size={20} className="text-blue-700" />
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-8 border-t border-[#eeeeee] pt-7">
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[2px] text-blue-700">
              Driver Categories
            </p>

            <div className="space-y-10">
              {services.map((service) => (
                <div key={service.subtitle}>
                  <h4 className="mb-5 text-[17px] font-extrabold text-[#111827]">
                    {service.subtitle}
                  </h4>

                  <div className="grid grid-cols-1 gap-4">
                    {service.items.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="flex items-center gap-4 rounded-2xl bg-[#f8fafc] p-3 border border-slate-100"
                      >
                        <div className="h-16 w-20 overflow-hidden rounded-xl">
                          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <span className="block text-[15px] font-bold text-[#111827]">{item.name}</span>
                          <span className="text-[12px] text-slate-500 line-clamp-1">{item.desc}</span>
                        </div>
                        <ArrowRight size={16} className="text-blue-500 mr-2" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/ask"
            className="mt-10 mb-10 flex h-[64px] w-full items-center justify-center rounded-2xl bg-blue-700 text-[18px] font-bold text-white shadow-xl shadow-blue-500/20"
          >
            Ask AI Assistant
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;