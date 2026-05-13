import React, { useMemo, useState } from 'react';
import CategoryOverview from '../components/drivers/CategoryOverview';
import Troubleshooting from '../components/drivers/Troubleshooting';
import FeatureBanners from '../components/FeatureBanners';

import FAQSection from '../components/drivers/FAQSection';
import CTASection from '../components/CTASection';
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

  const getCategoryIcon = (title) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('chipset')) return Cpu;
    if (lowerTitle.includes('graphics')) return Monitor;
    if (lowerTitle.includes('audio')) return Volume2;
    if (lowerTitle.includes('network')) return Wifi;
    if (lowerTitle.includes('storage')) return HardDrive;
    if (lowerTitle.includes('usb')) return Usb;
    if (lowerTitle.includes('bluetooth')) return Bluetooth;
    if (lowerTitle.includes('keyboard')) return Keyboard;
    if (lowerTitle.includes('printer')) return Printer;
    if (lowerTitle.includes('scanner')) return ScanLine;
    if (lowerTitle.includes('webcam')) return Webcam;
    if (lowerTitle.includes('monitor')) return Monitor;
    if (lowerTitle.includes('bios')) return Settings;
    if (lowerTitle.includes('security')) return ShieldCheck;
    if (lowerTitle.includes('power')) return Zap;
    if (lowerTitle.includes('display')) return Monitor;
    return ArrowRight;
  };

  return (
    <div className="bg-white font-['Poppins']">
      <AboutSection />

      {/* Why Drivers Matter */}
      <section className="relative w-full overflow-hidden bg-white px-6 py-24 font-['Poppins'] lg:py-28">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-20 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div className="max-w-[650px]">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-[12px] w-[30px] items-center rounded-full bg-blue-600 p-[2px]">
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
              <span className="text-[14px] font-medium uppercase tracking-wide text-blue-600">
                Why Drivers Matter
              </span>
            </div>

            <h2 className="mb-7 text-[34px] font-semibold leading-[1.22] tracking-[-0.5px] text-[#061735] md:text-[42px]">
              Why Software Drivers Are Important For Every Device.
            </h2>

            <p className="mb-5 text-[16px] leading-8 text-[#475467]">
              Software drivers work like a communication layer between your computer
              and the hardware connected to it. They help the operating system
              understand how to use devices such as displays, speakers, printers,
              USB ports, wireless adapters, and other components.
            </p>

            <p className="mb-9 text-[16px] leading-8 text-[#475467]">
              Nexlear Town explains these topics in a simple educational
              way, so users can understand the role of different drivers without
              confusing technical language or service-based claims.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute left-20 top-16 h-[350px] w-[350px] rounded-full border-[48px] border-blue-700" />

            <div className="relative z-10">
              <img
                src="/why-driver-man.avif"
                alt="Software driver learning illustration"
                className="h-[460px] w-[350px] border-[8px] border-white bg-white shadow-[0_22px_55px_rgba(15,23,42,0.16)] object-cover"
              />


            </div>
          </div>
        </div>
      </section>
      <FeatureBanners />

      <CategoryOverview onAction={() => { }} />

      {/* Driver Categories */}
      <section
        id="category"
        className="relative overflow-hidden bg-[#0b0b1d] px-6 py-24 font-['Poppins']"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.25),transparent_48%)]" />

        <div className="relative z-10 mx-auto max-w-[1250px]">
          <div className="mb-20 text-center">
            <p className="mb-5 inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-wide text-blue-500">
              <BookOpen size={17} />
              Driver Categories
            </p>

            <h2 className="mx-auto max-w-[760px] text-[34px] font-semibold leading-[1.2] text-white md:text-[42px]">
              Explore Essential Software Driver Learning Modules
            </h2>

            <p className="mx-auto mt-5 max-w-[650px] text-[16px] leading-8 text-white/65">
              Explore common driver areas and understand how different parts of a
              computer communicate with connected hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {driverTypes
              .flatMap((group) => group.items)
              .slice(0, 12)
              .map((item, index) => {
                const Icon = getCategoryIcon(item.title);

                return (
                  <Link
                    key={index}
                    to={getLinkPath(item.title)}
                    className="group relative flex min-h-[150px] flex-col items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.04] px-5 pt-12 pb-7 text-center transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/80 hover:bg-blue-600 hover:shadow-[0_24px_70px_rgba(37,99,235,0.28)]"
                  >
                    <span className="absolute -top-8 z-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#071735] text-blue-400 ring-1 ring-blue-500/30 transition-all duration-500 group-hover:bg-white group-hover:text-blue-600 group-hover:shadow-[0_15px_35px_rgba(255,255,255,0.18)]">
                      <Icon size={30} strokeWidth={1.7} />
                    </span>

                    <h3 className="mt-5 text-[17px] font-semibold leading-6 text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[13px] leading-6 text-white/60 transition group-hover:text-white/85 line-clamp-2">
                      {item.content}
                    </p>
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      <FAQSection />

      <CTASection />
    </div>
  );
};

export default AllAboutDrivers;