import React from "react";
import { Link } from "react-router-dom";
import {
  MonitorCog,
  Wifi,
  Printer,
  Volume2,
  Cpu,
  Usb,
} from "lucide-react";

const CategoryOverview = () => {
  const items = [
    {
      icon: MonitorCog,
      title: "Display Driver Concepts",
      path: "/drivers/graphics",
      text: "Learn how display-related drivers help manage visuals, screen resolution, colors, refresh behavior, and monitor communication.",
    },
    {
      icon: Wifi,
      title: "Network Driver Learning",
      path: "/drivers/network",
      text: "Understand how WiFi, Ethernet, and Bluetooth drivers support basic connectivity between your computer and nearby devices.",
    },
    {
      icon: Printer,
      title: "Printer Driver Basics",
      path: "/drivers/printer",
      text: "Explore how printer drivers allow a computer to recognize printing devices and prepare print instructions correctly.",
    },
    {
      icon: Volume2,
      title: "Audio Driver Topics",
      path: "/drivers/audio",
      text: "Read simple notes about how sound drivers support speakers, headphones, microphones, and everyday audio output.",
    },
    {
      icon: Cpu,
      title: "Chipset Driver Guide",
      path: "/drivers/chipset",
      text: "Understand how chipset drivers support communication between the processor, motherboard, storage, and connected hardware.",
    },
    {
      icon: Usb,
      title: "USB Driver Notes",
      path: "/drivers/usb",
      text: "Learn how USB drivers help ports detect, read, and communicate with accessories, storage devices, and peripherals.",
    },
  ];

  return (
    <section
      id="category"
      className="w-full overflow-hidden bg-white px-6 py-24 font-['Poppins']"
    >
      <div className="mx-auto max-w-[1250px]">
        <div className="mb-20 text-center">
          <h2 className="text-[32px] font-semibold leading-[1.2] text-[#061735] md:text-[42px]">
            Explore Software Driver Topics
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-14 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link to={item.path} key={index} className="text-center group block">
                <div className="mb-8 flex justify-center">
                  <Icon size={56} strokeWidth={1.7} className="text-cyan-400 transition-transform duration-300 group-hover:scale-110" />
                </div>

                <h3 className="mb-5 text-[21px] font-semibold text-[#061735] transition-colors duration-300 group-hover:text-cyan-600">
                  {item.title}
                </h3>

                <p className="mx-auto max-w-[350px] text-[16px] leading-8 text-[#747da0]">
                  {item.text}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryOverview;