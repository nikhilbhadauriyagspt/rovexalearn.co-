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
      <CategoryOverview onAction={() => { }} />
      <AboutSection />

      {/* Why Drivers Matter */}
      <section className="w-full overflow-hidden bg-white px-6 py-24 font-['Poppins']">
        <div className="mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-16 lg:grid-cols-2">

          {/* Left Image */}
          <div className="relative mx-auto min-h-[560px] w-full max-w-[620px]">


            <div className="absolute left-[12%] top-0 h-[430px] w-[380px] overflow-hidden rounded-md shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
              <img
                src="/why-driver-man.avif"
                alt="Learning why software drivers matter"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-[25px] left-[2%] z-20 w-[300px] rounded-md bg-blue-700 p-8 text-white shadow-[0_25px_55px_rgba(37,99,235,0.28)]">
              <span className="mb-5 inline-block rounded-full bg-white/20 px-5 py-2 text-[13px]">
                Driver Basics
              </span>

              <h3 className="mb-4 text-[34px] font-bold leading-[1.15]">
                Learn Before You Update
              </h3>

              <p className="text-[15px] leading-7 text-white/85">
                Understand what drivers do before changing device settings.
              </p>
            </div>
          </div>

          {/* Right Content */}
          <div className="max-w-[600px]">
            <h2 className="mb-5 text-[38px]  leading-[1.14] tracking-[-1px] text-[#10163A] md:text-[45px]">
              Drivers Help Your <br />
              Computer Work With <br />
              Hardware.
            </h2>

            <p className="mb-8 text-[16px] leading-8 text-[#5b6474]">
              Software drivers help your operating system understand connected
              hardware. They make it easier for your computer to work with the
              screen, speakers, printer, WiFi adapter, USB devices, storage, and
              other important parts.
            </p>

            <div className="mb-10 space-y-4">
              {[
                "Learn how drivers connect hardware and your operating system.",
                "Understand common driver topics without confusing technical words.",
                "Explore display, sound, network, printer, USB, and storage basics.",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check size={19} className="mt-1 shrink-0 text-green-600" />
                  <p className="text-[16px] font-medium leading-7 text-[#10163A]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="/about"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-700 px-7 py-4 text-[15px] font-semibold text-white shadow-[0_18px_35px_rgba(29,78,216,0.28)] transition-all hover:-translate-y-1 hover:bg-blue-800"
            >
              Learn More
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Driver Categories */}
      <section
        id="category"
        className="relative overflow-hidden bg-[#f3f6fb] px-6 py-20 font-['Poppins']"
      >
        <div className="relative z-10 mx-auto max-w-[1500px]">
          <div className="mb-10">
            <h2 className="text-[34px]  leading-tight text-[#10163A] md:text-[42px]">
              Explore Driver Learning Topics
            </h2>
            <p className="mt-3 max-w-[650px] text-[16px] leading-7 text-[#5f6b7a]">
              Simple educational topics to understand common software drivers in a
              clean and easy way.
            </p>
          </div>

          {/* 12 Cards: 6 + 6 on large screens */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
            {driverTypes
              .flatMap((group) => group.items)
              .slice(0, 12)
              .map((item, index) => (
                <Link
                  key={index}
                  to={getLinkPath(item.title)}
                  className="group overflow-hidden rounded-[8px] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(15,23,42,0.11)]"
                >
                  <div className="h-[135px] w-full overflow-hidden bg-[#eaf0f8]">
                    <img
                      src={imageMap[item.title]}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="min-h-[45px] text-[16px] font-semibold leading-snug text-[#07152f]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[13px] leading-6 text-[#5d6b7c]">
                      Learn this driver topic in simple, beginner-friendly words.
                    </p>

                    <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-blue-700">
                      Know Details
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <FAQSection />

     
    </div>
  );
};

export default AllAboutDrivers;