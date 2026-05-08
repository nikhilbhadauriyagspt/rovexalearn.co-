import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  Grid3X3,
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
    <header className="relative z-50 w-full border-b border-[#e9ecf3] bg-white font-['Poppins'] shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
      <div className="mx-auto max-w-[1600px] px-5 lg:px-8">
        <div className="flex h-[94px] items-center justify-between gap-8">
          
          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src="/logo-rok.avif"
              alt="Nexevonix"
              className="h-10 w-auto object-contain md:h-15"
            />
          </Link>

          {/* Category Button */}
          <div className="relative hidden lg:block" ref={categoryRef}>
            

            <div
              className={`absolute left-0 top-full mt-8 w-[900px] overflow-hidden rounded-[14px] border border-[#eceff5] bg-white shadow-[0_25px_70px_rgba(15,23,42,0.12)] transition-all duration-300 ${
                isCategoryOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-4 opacity-0"
              }`}
            >
              <div className="grid grid-cols-4 gap-6 p-7">
                {services.map((service, idx) => (
                  <div key={idx}>
                    <h4 className="mb-4 text-[12px] font-bold uppercase tracking-wide text-blue-700">
                      {service.subtitle}
                    </h4>

                    <div className="space-y-2">
                      {service.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.path}
                            to={item.path}
                            className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-[#f3f6fb]"
                          >
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf1ff] text-blue-700">
                              <Icon size={16} />
                            </span>
                            <span>
                              <span className="block text-[13px] font-semibold text-[#111827]">
                                {item.name}
                              </span>
                              <span className="block text-[11px] text-[#7b8794]">
                                {item.desc}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="hidden flex-1 items-center justify-end gap-10 xl:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-1 text-[15px] font-medium transition ${
                  location.pathname === link.path
                    ? "text-blue-700"
                    : "text-[#10163A] hover:text-blue-700"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <button
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
              className="flex items-center gap-1 text-[15px] font-medium text-[#10163A] transition hover:text-blue-700"
            >
              Drivers
              <ChevronDown size={14} />
            </button>
          </nav>

          {/* Search */}
          <div
            className="relative hidden w-[280px] shrink-0 md:block"
            ref={searchRef}
          >
            <div className="flex h-[48px] items-center rounded-[4px] bg-[#eef0f5]">
              <div className="flex h-full w-[54px] items-center justify-center">
                <Search size={21} className="text-[#10163A]" />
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
                className="h-full w-full bg-transparent pr-4 text-[13px] text-[#10163A] outline-none placeholder:text-[#8b93a7]"
              />
            </div>

            <div
              className={`absolute right-0 top-full mt-3 w-full overflow-hidden rounded-xl border border-[#eceff5] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)] transition-all duration-300 ${
                isSearchOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-3 opacity-0"
              }`}
            >
              <div className="max-h-[330px] overflow-y-auto p-2">
                {filteredDrivers.length > 0 ? (
                  filteredDrivers.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="flex items-center gap-3 rounded-lg p-3 transition hover:bg-[#f3f6fb]"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf1ff] text-blue-700">
                          <Icon size={15} />
                        </span>
                        <span>
                          <span className="block text-[13px] font-semibold text-[#111827]">
                            {item.name}
                          </span>
                          <span className="block text-[11px] text-[#7b8794]">
                            {item.group}
                          </span>
                        </span>
                      </Link>
                    );
                  })
                ) : (
                  <p className="p-4 text-[13px] text-[#777]">
                    No driver topic found.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* CTA */}
          <Link
            to="/ask"
            className="hidden h-[50px] shrink-0 items-center rounded-[4px] bg-blue-700 px-7 text-[15px] font-semibold text-white transition hover:bg-blue-800 lg:flex"
          >
            Learn More
            <ArrowRight size={18} />
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-md bg-[#eef0f5] text-[#10163A] xl:hidden"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[90] bg-white transition-all duration-500 xl:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-[84px] items-center justify-between border-b border-[#eeeeee] px-6">
          <img src="/logo-rok.avif" alt="Logo" className="h-11 w-auto" />
          <button onClick={() => setIsMenuOpen(false)}>
            <X size={28} />
          </button>
        </div>

        <div className="h-[calc(100vh-84px)] overflow-y-auto p-6">
          <div className="mb-7 flex h-[52px] items-center rounded-[5px] bg-[#eef0f5] px-4">
            <Search size={20} className="mr-3 text-blue-700" />
            <input
              type="text"
              placeholder="Search driver topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-[14px] outline-none"
            />
          </div>

          <div className="space-y-5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block text-[20px] font-semibold text-[#10163A]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-8 border-t border-[#eeeeee] pt-7">
            <p className="mb-5 text-[12px] font-bold uppercase tracking-[2px] text-blue-700">
              Driver Categories
            </p>

            <div className="space-y-6">
              {services.map((service) => (
                <div key={service.subtitle}>
                  <h4 className="mb-3 text-[15px] font-semibold text-[#111827]">
                    {service.subtitle}
                  </h4>

                  <div className="grid grid-cols-2 gap-3">
                    {service.items.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="rounded-lg bg-[#f3f6fb] px-3 py-3 text-[13px] text-[#5f6b7a]"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/ask"
            className="mt-8 flex h-[54px] w-full items-center justify-center rounded-[4px] bg-blue-700 text-[15px] font-semibold text-white"
          >
            Learn More
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;