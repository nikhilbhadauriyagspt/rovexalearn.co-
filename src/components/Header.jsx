import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  ArrowRight,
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
  BookOpen,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const services = [
  {
    subtitle: "Essential Drivers",
    items: [
      { name: "Chipset Driver", desc: "Core system link", icon: Cpu, path: "/drivers/chipset" },
      { name: "Graphics Driver", desc: "Display visuals", icon: Monitor, path: "/drivers/graphics" },
      { name: "Audio Driver", desc: "Sound output", icon: Volume2, path: "/drivers/audio" },
    ],
  },
  {
    subtitle: "Hardware Drivers",
    items: [
      { name: "Storage Controller", desc: "SSD & HDD", icon: HardDrive, path: "/drivers/storage" },
      { name: "USB Support", desc: "Port behavior", icon: Usb, path: "/drivers/usb" },
      { name: "Bluetooth Driver", desc: "Wireless devices", icon: Settings, path: "/drivers/bluetooth" },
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
    ],
  },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const categoryRef = useRef(null);
  const location = useLocation();

  const allDriverItems = services.flatMap((group) =>
    group.items.map((item) => ({ ...item, group: group.subtitle }))
  );

  const filteredDrivers = allDriverItems.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const navLinks = [
    { name: "Home", path: "/", icon: HomeIcon },
    { name: "About", path: "/about", icon: Info },
    { name: "Blog", path: "/blog", icon: BookOpen },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setIsCategoryOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsCategoryOpen(false);
  }, [location]);

  return (
    <header className="sticky top-0 z-[1000] w-full bg-white font-['Poppins']">
      

      <div className="w-full bg-white shadow-[0_10px_35px_rgba(15,23,42,0.06)]">
        <div className="mx-auto flex h-[84px] max-w-[1900px] items-center justify-between px-6 lg:px-10">
          <Link to="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="Rovexa Learn"
              className="h-[58px] w-auto object-contain"
            />
          </Link>

          <nav className="hidden items-center gap-3  bg-[#f3f7ff] p-2 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-5 py-3 text-[14px]  transition-all duration-300 ${
                  location.pathname === link.path
                    ? "bg-white text-blue-600 shadow-[0_8px_24px_rgba(37,99,235,0.12)]"
                    : "text-[#17213a] hover:bg-white hover:text-blue-600"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="relative" ref={categoryRef}>
              <button
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className={`flex items-center gap-1 px-5 py-3 text-[14px]  transition-all duration-300 ${
                  isCategoryOpen
                    ? "bg-white text-blue-600 shadow-[0_8px_24px_rgba(37,99,235,0.12)]"
                    : "text-[#17213a] hover:bg-white hover:text-blue-600"
                }`}
              >
                Driver Topics
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    isCategoryOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute left-1/2 top-[145%] w-[760px] -translate-x-1/2 border border-[#e8eefb] bg-white p-6 shadow-[0_30px_90px_rgba(15,23,42,0.16)] transition-all duration-300 ${
                  isCategoryOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-5 opacity-0"
                }`}
              >
                <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-[18px] font-extrabold text-[#111827]">
                      Driver Learning Topics
                    </h3>
                    <p className="text-[13px] text-slate-500">
                      Browse simple educational driver guide categories.
                    </p>
                  </div>

                  <span className="bg-blue-50 px-4 py-2 text-[12px]  text-blue-600">
                    Guides
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {services.map((group) =>
                    group.items.slice(0, 4).map((item) => {
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="group flex items-center gap-4 border border-slate-100 bg-white p-4 transition-all duration-300 hover:border-blue-200 hover:bg-[#f8fbff]"
                        >
                          <span className="flex h-12 w-12 items-center justify-center bg-blue-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                            <Icon size={19} />
                          </span>

                          <span>
                            <span className="block text-[14px] font-extrabold text-[#17213a]">
                              {item.name}
                            </span>
                            <span className="block text-[12px] text-[#6b7893]">
                              {item.desc}
                            </span>
                          </span>
                        </Link>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <div className="relative">
              <div className="flex h-[52px] w-[245px] items-center border border-[#dbe7ff] bg-[#f8fbff] px-5">
                <input
                  type="text"
                  placeholder="Search Guides"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-transparent text-[14px] font-semibold text-[#17213a] outline-none placeholder:text-slate-500"
                />
                <Search size={19} className="text-blue-600" />
              </div>

              {searchTerm && (
                <div className="absolute right-0 top-full mt-3 w-[300px] border border-[#eef2f7] bg-white p-3 shadow-[0_20px_60px_rgba(15,23,42,0.15)]">
                  {filteredDrivers.length > 0 ? (
                    filteredDrivers.slice(0, 6).map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-4 py-3 text-[13px] font-semibold text-[#17213a] hover:bg-blue-50 hover:text-blue-600"
                      >
                        {item.name}
                      </Link>
                    ))
                  ) : (
                    <p className="px-3 py-4 text-center text-[13px] text-gray-500">
                      No topic found
                    </p>
                  )}
                </div>
              )}
            </div>

            <Link
              to="/about"
              className="group relative flex h-[52px] min-w-[190px] items-center justify-between overflow-hidden bg-[#1f66ff] px-5 text-white transition-all duration-300 hover:bg-[#1557e8]"
            >
              <span className="relative z-10 text-[14px] font-extrabold">
                Start Learning
              </span>

              <span className="relative z-10 flex h-9 w-9 items-center justify-center bg-white text-blue-600 transition-all duration-300 group-hover:translate-x-1">
                <ArrowRight size={18} />
              </span>

              <span className="absolute right-0 top-0 h-full w-16 bg-white/10" />
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(true)}
            className="flex h-12 w-12 items-center justify-center bg-blue-600 text-white lg:hidden"
          >
            <Menu size={28} />
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-[2000] bg-white transition-all duration-500 lg:hidden ${
          isMenuOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex h-[86px] items-center justify-between border-b px-6">
          <img src="/logo.png" alt="Logo" className="h-[54px]" />

          <button
            onClick={() => setIsMenuOpen(false)}
            className="bg-gray-100 p-3"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 flex h-12 items-center border border-blue-200 bg-[#f8fbff] px-5">
            <input
              type="text"
              placeholder="Search driver topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
            />
            <Search size={18} className="text-blue-600" />
          </div>

          <div className="grid gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="bg-blue-50 p-4  text-blue-700"
              >
                {link.name}
              </Link>
            ))}

            {allDriverItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="border border-gray-100 p-4 text-sm font-semibold text-[#17213a]"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;