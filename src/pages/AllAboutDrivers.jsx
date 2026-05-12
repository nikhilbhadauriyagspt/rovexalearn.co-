import React, { useMemo, useState } from 'react';
import CategoryOverview from '../components/drivers/CategoryOverview';
import Troubleshooting from '../components/drivers/Troubleshooting';
import FeatureBanners from '../components/FeatureBanners';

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
      <section className="w-full overflow-hidden bg-white px-6 py-24 font-['Poppins']">
        <div className="mx-auto grid max-w-[1250px] grid-cols-1 items-center gap-20 lg:grid-cols-2">

          {/* Left Image */}
          <div className="relative flex justify-center lg:justify-start">
            <img
              src="/why-driver-man.avif"
              alt="Software driver learning illustration"
              className="w-full max-w-[570px] object-contain"
            />
          </div>

          {/* Right Content */}
          <div className="max-w-[620px]">
            <h2 className="mb-8 text-[34px] font-semibold leading-[1.25] tracking-[-0.5px] text-[#061735] md:text-[42px]">
              Why Software Drivers Are Important For Every Device.
            </h2>

            <p className="mb-6 text-[16px] leading-8 text-[#6b7596]">
              Software drivers work like a communication layer between your computer
              and the hardware connected to it. They help the operating system
              understand how to use devices such as displays, speakers, printers,
              USB ports, wireless adapters, and other components.
            </p>

            <p className="text-[16px] leading-8 text-[#6b7596]">
              Civic Bright Branch explains these topics in a simple educational way, so
              users can understand the role of different drivers without confusing
              technical language or service-based claims.
            </p>
          </div>
        </div>
      </section>
      <FeatureBanners />

      <CategoryOverview onAction={() => { }} />

      {/* Driver Categories */}
      <section
        id="category"
        className="relative overflow-hidden bg-white px-6 py-24 font-['Poppins']"
      >
        <div className="absolute -left-32 top-20 h-[320px] w-[320px] rounded-full bg-blue-50" />
        <div className="absolute -right-36 -top-36 h-[380px] w-[380px] rounded-full bg-cyan-50" />

        <div className="relative z-10 mx-auto max-w-[1250px]">
          <div className="mb-16 text-center">
            <p className="mb-4 inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-wide text-cyan-500">
              <BookOpen size={17} />
              Driver Categories
            </p>

            <h2 className="mx-auto max-w-[760px] text-[32px] font-semibold leading-[1.2] text-[#061735] md:text-[42px]">
              Browse Driver Topics in a Simple Learning Format
            </h2>

            <p className="mx-auto mt-5 max-w-[650px] text-[16px] leading-8 text-[#747da0]">
              Explore common driver areas and understand how different parts of a
              computer communicate with connected hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {driverTypes
              .flatMap((group) => group.items)
              .slice(0, 12)
              .map((item, index) => {
                const softColors = [
                  "bg-blue-50 text-blue-700",
                  "bg-sky-50 text-sky-700",
                  "bg-indigo-50 text-indigo-700",
                  "bg-cyan-50 text-cyan-700",
                  "bg-violet-50 text-violet-700",
                  "bg-emerald-50 text-emerald-700",
                ];

                return (
                  <Link
                    key={index}
                    to={getLinkPath(item.title)}
                    className="group flex min-h-[96px] items-center gap-4 rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_24px_60px_rgba(37,99,235,0.14)]"
                  >
                    <span
                      className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl transition-all duration-300 group-hover:bg-blue-700 group-hover:text-white ${softColors[index % softColors.length]
                        }`}
                    >
                      <ArrowRight size={19} />
                    </span>

                    <div className="text-left">
                      <h3 className="text-[16px] font-semibold text-[#061735] transition group-hover:text-blue-700">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-6 text-[#747da0]">
                        Simple learning topic
                      </p>
                    </div>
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