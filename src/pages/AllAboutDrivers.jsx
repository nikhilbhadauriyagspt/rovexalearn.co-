import React, { useMemo, useState } from 'react';
import CategoryOverview from '../components/drivers/CategoryOverview';
import Process from '../components/drivers/Process';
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
      title: 'Power Driver',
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
    'Power  Driver': '/power.avif',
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
      <CategoryOverview onAction={() => { }} />

      <AboutSection />



      <section className="relative w-full overflow-hidden bg-white font-['Poppins']">
        <img
          src="/why-driver-man.avif"
          alt="Software driver learning illustration"
          className="block h-full max-h-[850px] w-full object-contain"
          loading="lazy"
        />
      </section>




      {/* Driver Categories */}
      <section
        id="category"
        className="relative overflow-hidden bg-white px-6 py-24 font-['Poppins']"
      >
        <div className="mx-auto max-w-[1900px]">
          <div className="mb-16 text-center">
            <p className="mb-4 text-[13px]  uppercase tracking-[0.35em] text-blue-600">
              Driver Topics
            </p>

            <h2 className="text-[30px]  leading-[1.15] tracking-[-1px] text-[#061735] md:text-[45px]">
              Simple Driver Learning Categories
            </h2>

            <p className="mx-auto mt-5 max-w-[760px] text-[16px] leading-8 text-[#52617d]">
              Learn about common computer driver topics like graphics, audio, Wi-Fi,
              printer, USB, Bluetooth, chipset, display, and more.
            </p>
          </div>

          <div className="mx-auto flex max-w-[1700px] flex-wrap justify-center gap-x-8 gap-y-6">
            {driverTypes
              .flatMap((group) => group.items)
              .slice(0, 15)
              .map((item, index) => {
                const Icon = getCategoryIcon(item.title);

                return (
                  <Link
                    key={index}
                    to={getLinkPath(item.title)}
                    className="group flex min-h-[72px] w-full items-center gap-4 border-b border-[#dbe4f1] px-2 pb-5 transition-all duration-300 hover:border-blue-500 sm:w-[45%] lg:w-[30%] xl:w-[18%]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eef5ff] text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>

                    <h3 className="text-[15px] font-semibold leading-snug text-[#061735] transition-all duration-300 group-hover:text-blue-600">
                      {item.title}
                    </h3>
                  </Link>
                );
              })}
          </div>
        </div>
      </section>
      <Process />

      <FAQSection />

      {/* Latest Blog Section */}
      <section className="relative overflow-hidden bg-[#f4f8ff] px-6 py-24 font-['Poppins']">
        
        
        <div className="relative z-10 mx-auto max-w-[1580px]">
          <div className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-[13px]  uppercase tracking-wide text-blue-700">
              <BookOpen size={16} />
              Driver Learning Hub
            </div>

            <h2 className="text-[32px]  leading-[1.15] tracking-tight text-[#061735] md:text-[40px]">
              Latest Driver Learning Articles
            </h2>

            <p className="mx-auto mt-5 max-w-[700px] text-[16px] leading-8 text-[#52617d]">
              Stay updated with simple, beginner-friendly articles and guides about software drivers and hardware communication.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {latestBlogs.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="group flex flex-col h-full bg-white border border-slate-200/60 p-5 shadow-[0_15px_45px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-[0_25px_70px_rgba(37,99,235,0.12)]"
              >
                <div className="mb-5 overflow-hidden bg-slate-50">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mb-4 flex items-center gap-4 text-[12px] font-semibold text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-blue-600" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} className="text-blue-600" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mb-3 text-[21px]  leading-snug text-[#061735] transition group-hover:text-blue-600">
                  {post.title}
                </h3>

                <p className="mb-6 line-clamp-3 text-[14px] leading-relaxed text-[#52617d]">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center gap-2 text-[13px]  uppercase tracking-wider text-blue-600">
                  Read Article
                  <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-3 rounded-full bg-[#061735] px-9 py-4 text-[15px]  text-white transition hover:bg-blue-600"
            >
              View All Articles
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default AllAboutDrivers;