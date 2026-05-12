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
    <header className="absolute left-0 top-0 z-[100] w-full bg-transparent font-['Poppins']">
      <div className="mx-auto max-w-[1500px] px-5 lg:px-8">
        <div className="flex h-[96px] items-center justify-between gap-6">
          
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src="/logo.png"
              alt="Civic Bright Branch"
              className="h-10 w-auto object-contain md:h-15"
            />
          </Link>

          <div
            className="relative hidden max-w-md flex-1 justify-center md:flex"
            ref={searchRef}
          >
            <div className="flex h-[46px] w-full items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-all focus-within:bg-white">
              <div className="flex h-full w-[52px] items-center justify-center">
                <Search size={19} className="text-white/80" />
              </div>

              <input
                type="text"
                placeholder="Search driver topics..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                className="h-full w-full bg-transparent pr-4 text-[14px] text-white outline-none placeholder:text-white/70 focus:text-slate-900 focus:placeholder:text-slate-400"
              />
            </div>

            <div
              className={`absolute left-0 top-full mt-3 w-full overflow-hidden rounded-2xl border border-[#eceff5] bg-white shadow-[0_25px_60px_rgba(15,23,42,0.18)] transition-all duration-300 ${
                isSearchOpen && searchTerm
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-3 opacity-0"
              }`}
            >
              <div className="max-h-[360px] overflow-y-auto p-2">
                {filteredDrivers.length > 0 ? (
                  filteredDrivers.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="group flex items-center gap-4 rounded-xl p-3 transition hover:bg-[#f3f6fb]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf1ff] text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                          <Icon size={18} />
                        </span>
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

          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-8 xl:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-[15px] font-semibold transition ${
                    location.pathname === link.path
                      ? "text-cyan-300"
                      : "text-white hover:text-cyan-300"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <div className="relative" ref={categoryRef}>
                <button
                  onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                  className={`flex items-center gap-1.5 text-[15px] font-semibold transition ${
                    isCategoryOpen
                      ? "text-cyan-300"
                      : "text-white hover:text-cyan-300"
                  }`}
                >
                  Drivers
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-300 ${
                      isCategoryOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`absolute right-0 top-full mt-6 w-[320px] overflow-hidden rounded-[24px] border border-[#eceff5] bg-white shadow-[0_40px_100px_rgba(15,23,42,0.2)] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isCategoryOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible translate-y-8 opacity-0"
                  }`}
                >
                  <div className="max-h-[380px] overflow-y-auto bg-[#fbfcfd] p-4 custom-scrollbar">
                    {services.map((service, idx) => (
                      <div key={idx} className="mb-5 last:mb-0">
                        <h4 className="mb-3 px-2 text-[10px] font-extrabold uppercase tracking-[1.5px] text-blue-600/60">
                          {service.subtitle}
                        </h4>

                        <div className="space-y-1.5">
                          {service.items.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.path}
                                to={item.path}
                                className="group flex items-center gap-3 rounded-xl border border-slate-100/50 bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/30 hover:shadow-md"
                              >
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                                  <Icon size={16} />
                                </div>
                                <div className="min-w-0 text-left">
                                  <span className="block truncate text-[12px] font-bold text-[#111827] transition-colors group-hover:text-blue-600">
                                    {item.name}
                                  </span>
                                  <span className="line-clamp-1 block text-[10px] text-[#7b8794]">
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

                  <div className="flex items-center justify-end bg-slate-900 px-6 py-3">
                    <Link
                      to="/ask"
                      className="flex items-center gap-2 text-[11px] font-bold text-white transition-colors hover:text-cyan-300"
                    >
                      Explore More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </nav>

            <Link
              to="/ask"
              className="hidden h-[48px] shrink-0 items-center rounded-full bg-cyan-400 px-8 text-[14px] font-bold text-white transition hover:bg-cyan-300 lg:flex"
            >
              Learn More
            </Link>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white xl:hidden"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-[100] bg-white transition-all duration-500 xl:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-[84px] items-center justify-between border-b border-[#eeeeee] px-6">
          <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
          <button
            onClick={() => setIsMenuOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3f5f9]"
          >
            <X size={24} />
          </button>
        </div>

        <div className="h-[calc(100vh-84px)] overflow-y-auto p-6">
          <div className="mb-7 flex h-[56px] items-center rounded-xl border border-transparent bg-[#f3f5f9] px-4 transition-all focus-within:border-blue-500 focus-within:bg-white">
            <Search size={20} className="mr-3 text-blue-700" />
            <input
              type="text"
              placeholder="Search driver topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-[15px] font-medium outline-none"
            />
          </div>

          <div className="mb-8 grid grid-cols-2 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="flex flex-col gap-2 rounded-2xl bg-[#f3f5f9] p-4 font-bold text-[#10163A]"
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
                    {service.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-[#f8fafc] p-3"
                        >
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <Icon size={20} />
                          </div>
                          <div className="flex-1">
                            <span className="block text-[15px] font-bold text-[#111827]">
                              {item.name}
                            </span>
                            <span className="line-clamp-1 text-[12px] text-slate-500">
                              {item.desc}
                            </span>
                          </div>
                          <ArrowRight size={16} className="mr-2 text-blue-500" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/ask"
            className="mb-10 mt-10 flex h-[64px] w-full items-center justify-center rounded-2xl bg-blue-700 text-[18px] font-bold text-white shadow-xl shadow-blue-500/20"
          >
            Learn More
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;