import React, { useMemo, useState } from 'react';
import CategoryOverview from '../components/drivers/CategoryOverview';
import Troubleshooting from '../components/drivers/Troubleshooting';
import FAQSection from '../components/drivers/FAQSection';
import { blogPosts } from '../blogData';
import {
  ArrowUpRight,
  Cpu,
  Monitor,
  HardDrive,
  Printer,
  ShieldCheck,
  Wifi,
  Volume2,
  Keyboard,
  ScanLine,
  Webcam,
  Usb,
  Zap,
  Settings,
  Bluetooth,
  MemoryStick,
  Calendar,
  Clock,
  ArrowRight,
  Check,
  BookOpen,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import AboutSection from '../components/drivers/AboutSection';

const AllAboutDrivers = () => {
  const [activeType, setActiveType] = useState('essential');
  const latestBlogs = blogPosts.slice(0, 3);

  const essentialItems = [
    {
      title: 'Chipset Driver',
      content: 'Helps the main parts of your computer communicate with each other, including the processor, memory, ports, and motherboard.',
      color: 'blue',
    },
    {
      title: 'Graphics Driver',
      content: 'Helps your screen display clear visuals, correct resolution, smooth video, and better graphics performance.',
      color: 'blue',
    },
    {
      title: 'Audio Driver',
      content: 'Helps your speakers, headphones, microphone, and sound settings work properly with your system.',
      color: 'blue',
    },
    {
      title: 'Network Driver',
      content: 'Helps your computer connect to WiFi, Ethernet, and other network features for stable internet access.',
      color: 'blue',
    },
  ];

  const hardwareItems = [
    {
      title: 'Storage Controller',
      content: 'Helps your system recognize and communicate with SSD or HDD storage so files and startup processes work smoothly.',
      color: 'orange',
    },
    {
      title: 'USB Driver',
      content: 'Helps USB devices connect, respond, transfer data, and work correctly when plugged into your computer.',
      color: 'orange',
    },
    {
      title: 'Bluetooth Driver',
      content: 'Helps wireless devices like headphones, keyboards, speakers, and accessories pair and stay connected.',
      color: 'orange',
    },
    {
      title: 'Keyboard / Touchpad Driver',
      content: 'Helps laptop keyboards, touchpads, gestures, clicks, and input controls respond the way they should.',
      color: 'orange',
    },
  ];

  const peripheralItems = [
    {
      title: 'Printer Driver',
      content: 'Helps your computer send the right print instructions so documents, images, and layouts print correctly.',
      color: 'emerald',
    },
    {
      title: 'Scanner Driver',
      content: 'Helps scanners connect with your system and capture documents or images in the right format.',
      color: 'emerald',
    },
    {
      title: 'Webcam Driver',
      content: 'Helps your camera work with video calls, apps, and recording tools with better stability.',
      color: 'emerald',
    },
    {
      title: 'Monitor Driver',
      content: 'Helps your display use the right resolution, refresh rate, and screen settings for clearer viewing.',
      color: 'emerald',
    },
  ];

  const advancedItems = [
    {
      title: 'BIOS / UEFI',
      content: 'Helps your computer start correctly and prepares the core hardware before the operating system loads.',
      color: 'purple',
    },
    {
      title: 'Security Driver',
      content: 'Helps support secure features such as trusted hardware communication, encryption, and safe system access.',
      color: 'purple',
    },
    {
      title: 'Power Management Driver',
      content: 'Helps control battery use, sleep mode, heat balance, and power behavior for smoother daily use.',
      color: 'purple',
    },
    {
      title: 'Advanced Display Support',
      content: 'Helps improve display stability, screen output, color behavior, and graphics coordination.',
      color: 'purple',
    },
  ];

  const driverTypes = useMemo(
    () => [
      {
        id: 'essential',
        label: 'Essential',
        icon: Cpu,
        items: essentialItems,
        color: 'blue',
      },
      {
        id: 'hardware',
        label: 'Hardware',
        icon: HardDrive,
        items: hardwareItems,
        color: 'orange',
      },
      {
        id: 'peripheral',
        label: 'Peripherals',
        icon: Printer,
        items: peripheralItems,
        color: 'emerald',
      },
      {
        id: 'advanced',
        label: 'Advanced',
        icon: ShieldCheck,
        items: advancedItems,
        color: 'purple',
      },
    ],
    []
  );

  const activeGroup = driverTypes.find((item) => item.id === activeType);

  const imageMap = {
    'Chipset Driver': '/chipset.avif',
    'Graphics Driver': '/graphics.avif',
    'Audio Driver': '/audio.avif',
    'Network Driver': '/network.avif',
    'Storage Controller': '/storage.avif',
    'USB Driver': '/usb.avif',
    'Bluetooth Driver': '/bluetooth.avif',
    'Keyboard / Touchpad Driver': '/keyboard.avif',
    'Printer Driver': '/printer.avif',
    'Scanner Driver': '/scanner.avif',
    'Webcam Driver': '/webcam.avif',
    'Monitor Driver': '/monitor.avif',
    'BIOS / UEFI': '/bios.avif',
    'Security Driver': '/security.avif',
    'Power Management Driver': '/power.avif',
    'Advanced Display Support': '/display.avif',
  };

  const getLinkPath = (title) => {
    const lowerTitle = title.toLowerCase();

    if (lowerTitle.includes('bios')) return '/drivers/bios';
    if (lowerTitle.includes('power management')) return '/drivers/power-management';
    if (lowerTitle.includes('keyboard') || lowerTitle.includes('touchpad')) return '/drivers/input';
    if (lowerTitle.includes('storage')) return '/drivers/storage';

    return `/drivers/${lowerTitle.split(' ')[0]}`;
  };

  return (
    <div className="bg-white font-['Poppins']">
      <AboutSection />

      {/* Why Drivers Matter */}
      <section className="w-full overflow-hidden bg-[#eff7ff] px-6 py-24 font-['Poppins']">
        <div className="mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-16 lg:grid-cols-2">

          {/* Left Content */}
          <div className="max-w-[650px]">
            <p className="mb-4 inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-wide text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-700" />
              Why Drivers Matter
            </p>

            <h2 className="mb-6 text-[25px] leading-[1.15] tracking-[-1px] text-[#10163A] md:text-[30px]">
              Learn How Drivers Help
              Your Devices Work <span className="text-blue-700">With Your Computer.</span>
            </h2>

            <p className="mb-10 max-w-[590px] text-[16px] leading-8 text-[#5b6474]">
              Swift Club Learn explains software driver topics in a simple learning format.
              You can understand how display, sound, network, printer, USB, and other
              drivers help the operating system communicate with connected hardware.
            </p>

            <div className="relative mb-10 space-y-8">
              {[
                {
                  title: "Driver Basics",
                  text: "Learn what drivers do and why they are needed for hardware communication.",
                },
                {
                  title: "Common Device Topics",
                  text: "Explore simple notes for graphics, audio, WiFi, printer, USB, and Bluetooth drivers.",
                },
                {
                  title: "Clear Learning Approach",
                  text: "Read educational content written without confusing technical wording.",
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-5">
                  <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-700 shadow-[0_12px_30px_rgba(37,99,235,0.12)]">
                    <Check size={24} />
                  </div>

                  <div>
                    <h3 className="mb-2 text-[21px] text-[#10163A]">
                      {item.title}
                    </h3>
                    <p className="max-w-[470px] text-[16px] leading-7 text-[#5b6474]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="/about"
              aria-label="Learn more about why drivers matter"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-blue-700 px-8 py-4 text-[15px] font-semibold text-white shadow-[0_18px_35px_rgba(29,78,216,0.28)] transition-all hover:-translate-y-1 hover:bg-blue-800"
            >
              Learn More
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Right Image Design */}
          <div className="relative mx-auto min-h-[610px] w-full max-w-[690px]">
            <div className="absolute left-[2%] top-[0px] h-[430px] w-[380px] -rotate-3 overflow-hidden rounded-[18px] border-[10px] border-white shadow-[0_25px_60px_rgba(15,23,42,0.16)]">
              <img
                src="/why-driver-man.avif"
                alt="Learning why software drivers matter"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-[20px] right-[0px] z-20 h-[350px] w-[430px] overflow-hidden rounded-[18px] border-[10px] border-white shadow-[0_25px_60px_rgba(15,23,42,0.16)]">
              <img
                src="/about-driver-learning.avif"
                alt="People learning software driver topics"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute left-[54%] top-[95px] z-30 flex h-[92px] w-[92px] items-center justify-center rounded-full border border-blue-200 bg-white shadow-[0_16px_40px_rgba(37,99,235,0.16)]">
              <div className="flex h-[66px] w-[66px] items-center justify-center rounded-full bg-blue-700 text-white">
                <BookOpen size={28} />
              </div>
            </div>

            <div className="absolute bottom-[45px] left-[8%] h-[240px] w-[240px] rounded-full border border-blue-200" />
            <div className="absolute bottom-[80px] left-[13%] h-[170px] w-[170px] rounded-full border border-blue-200" />
            <div className="absolute bottom-[115px] left-[18%] h-[100px] w-[100px] rounded-full border border-blue-200" />

            <div className="absolute right-[5%] top-[20px] h-24 w-24 rounded-full bg-blue-100" />
          </div>
        </div>
      </section>
      <CategoryOverview onAction={() => { }} />

      {/* Driver Categories */}
      <section
        id="category"
        className="relative overflow-hidden bg-white px-6 py-20 font-['Poppins']"
      >
        <div className="absolute -right-32 -top-40 h-[360px] w-[360px] rounded-full bg-[#f3f6fb]" />

        <div className="relative z-10 mx-auto max-w-[1450px] text-center">
          <div className="mb-14">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-2 text-[14px] font-semibold uppercase tracking-wide text-blue-700">
              <BookOpen size={16} />
              Driver Categories
            </p>

            <h2 className="mx-auto max-w-[760px] text-[25px] leading-[1.25] text-[#171821] md:text-[30px]">
              Explore Simple{" "}
              <span className="text-blue-700">Driver Learning Topics</span>
            </h2>
          </div>

          <div className="mx-auto flex max-w-[1250px] flex-wrap justify-center gap-5">
            {driverTypes
              .flatMap((group) => group.items)
              .slice(0, 12)
              .map((item, index) => {
                const softColors = [
                  "bg-blue-100 text-blue-700",
                  "bg-sky-100 text-sky-700",
                  "bg-indigo-100 text-indigo-700",
                  "bg-cyan-100 text-cyan-700",
                  "bg-violet-100 text-violet-700",
                  "bg-emerald-100 text-emerald-700",
                  "bg-teal-100 text-teal-700",
                  "bg-slate-100 text-slate-700",
                  "bg-blue-50 text-blue-700",
                  "bg-sky-50 text-sky-700",
                  "bg-indigo-50 text-indigo-700",
                  "bg-cyan-50 text-cyan-700",
                ];

                return (
                  <Link
                    key={index}
                    to={getLinkPath(item.title)}
                    className={`group inline-flex items-center gap-4 rounded-full px-5 py-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:text-white hover:shadow-[0_16px_35px_rgba(37,99,235,0.22)] ${softColors[index % softColors.length]
                      }`}
                  >
                    <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white text-blue-700 transition-all duration-300 group-hover:text-blue-700">
                      <ArrowRight size={18} />
                    </span>

                    <span className="whitespace-nowrap text-[16px] font-semibold">
                      {item.title}
                    </span>
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      <FAQSection />


    </div>
  );
};

export default AllAboutDrivers;