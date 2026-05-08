import React from "react";
import { MonitorCog, Wifi, Printer, Volume2 } from "lucide-react";

const CategoryOverview = () => {
  const items = [
    {
      icon: <MonitorCog size={36} />,
      title: "Graphics Driver Basics",
      text: "Learn why display drivers matter for screen resolution, smooth visuals, brightness control, and everyday computer viewing.",
    },
    {
      icon: <Wifi size={36} />,
      title: "WiFi & Network Drivers",
      text: "Understand how network drivers help your laptop or desktop connect with WiFi, routers, Bluetooth, and internet devices.",
    },
    {
      icon: <Printer size={36} />,
      title: "Printer Driver Learning",
      text: "Explore how printer drivers allow your computer to recognize printers and send print commands in the right way.",
    },
    {
      icon: <Volume2 size={36} />,
      title: "Audio Driver Guides",
      text: "Read simple notes about sound drivers for speakers, headphones, microphones, volume controls, and daily audio use.",
    },
  ];

  return (
    <section
      id="category"
      className="w-full bg-white px-6 py-20 font-['Poppins'] overflow-hidden"
    >
      <div className="mx-auto max-w-[1450px]">
        
        {/* Heading */}
        <div className="mb-14 text-center">
          <h2 className="text-[34px] leading-[1.2] text-[#07152f] md:text-[42px] ">
            Learn Software Drivers{" "}
            <span className="relative inline-block">
              the Simple Way
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-[680px] text-[16px] leading-7 text-[#5f6b7a]">
            Clear, beginner-friendly topics that explain how common computer
            drivers work without making things feel technical or confusing.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="group min-h-[292px] rounded-[8px] bg-blue-600 px-8 py-9 text-white shadow-[0_28px_55px_rgba(37,99,235,0.22)] transition-all duration-300 hover:-translate-y-2 hover:bg-blue-700"
            >
              <div className="mb-12 text-white">
                {item.icon}
              </div>

              <h3 className="mb-5 text-[22px]  leading-[1.25]">
                {item.title}
              </h3>

              <p className="text-[15px] leading-7 text-white/85">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryOverview;