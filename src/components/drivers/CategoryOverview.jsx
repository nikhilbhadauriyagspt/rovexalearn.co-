import React from "react";
import { Link } from "react-router-dom";
import {
  MonitorCog,
  Wifi,
  Printer,
  Volume2,
  Cpu,
  Usb,
  ArrowRight,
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
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-20 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="flex h-[12px] w-[30px] items-center rounded-full bg-blue-600 p-[2px]">
              <span className="h-2 w-2 rounded-full bg-white" />
            </span>
            <span className="text-[14px] font-medium uppercase tracking-wide text-blue-600">
              Driver Topics
            </span>
          </div>

          <h2 className="text-[34px] font-semibold leading-[1.2] text-[#061735] md:text-[42px]">
            Explore Software Driver Topics
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                key={index}
                className="group relative block px-6 text-center"
              >
                <div className="relative mx-auto mb-8 flex h-[150px] w-[150px] items-center justify-center rounded-full border border-dashed border-blue-400/70 bg-white transition duration-300 group-hover:border-blue-600">
                  <div className="flex h-[118px] w-[118px] items-center justify-center rounded-full bg-[#f2f6ff] transition duration-300 group-hover:bg-blue-600">
                    <Icon
                      size={50}
                      strokeWidth={1.7}
                      className="text-blue-600 transition duration-300 group-hover:text-white"
                    />
                  </div>
                </div>

                <h3 className="mb-4 text-[20px] font-semibold text-[#061735] transition-colors duration-300 group-hover:text-blue-600">
                  {item.title}
                </h3>

                <p className="mx-auto max-w-[350px] text-[15px] leading-8 text-[#525d7a]">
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