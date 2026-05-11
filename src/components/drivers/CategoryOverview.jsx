import React from "react";
import { MonitorCog, Wifi, Printer, Volume2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CategoryOverview = () => {
  const items = [
    {
      icon: <MonitorCog size={42} />,
      title: "Display Driver Learning",
      text: "Understand how graphics drivers support screen clarity, resolution, brightness, smooth visuals, and regular display performance.",
    },
    {
      icon: <Wifi size={42} />,
      title: "Network Driver Topics",
      text: "Learn how WiFi, Ethernet, and Bluetooth drivers help a computer communicate with routers, networks, and wireless devices.",
    },
    {
      icon: <Printer size={42} />,
      title: "Printer Driver Basics",
      text: "Explore how printer drivers help your system recognize printers and prepare print commands in a readable format.",
    },
    {
      icon: <Volume2 size={42} />,
      title: "Audio Driver Notes",
      text: "Read simple explanations about sound drivers used for speakers, headphones, microphones, volume, and daily audio functions.",
    },
  ];

  return (
    <section
      id="category"
      className="w-full overflow-hidden bg-white px-6 py-20 font-['Poppins']"
    >
      <div className="mx-auto max-w-[1450px]">
        <div className="mb-16 text-center">
          <p className="mb-3 text-[14px] font-semibold uppercase tracking-wide text-blue-700 underline decoration-blue-200 underline-offset-4">
            Driver Learning
          </p>

          <h2 className="text-[25px] leading-[1.2] text-[#171821] md:text-[30px]">
            Swift Club Learn Provides{" "}
            <span className="text-blue-700">Simple Driver Topics</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="group h-full rounded-[16px] border border-blue-300 bg-white p-[10px] transition-all duration-300 hover:-translate-y-2 hover:bg-blue-700"
            >
              <div className="flex min-h-[385px] h-full flex-col rounded-[12px] bg-blue-50 px-9 py-11 text-[#171821] transition-all duration-300 group-hover:bg-blue-700 group-hover:text-white">
                <div className="mb-8 text-blue-700 transition-all duration-300 group-hover:text-white">
                  {item.icon}
                </div>

                <div className="mb-7 h-px w-full bg-blue-100 transition-all duration-300 group-hover:bg-white/35">
                  <span className="mx-auto block h-px w-20 bg-blue-700 transition-all duration-300 group-hover:bg-white" />
                </div>

                <h3 className="mb-5 min-h-[62px] text-[21px] leading-[1.25]">
                  {item.title}
                </h3>

                <p className="min-h-[128px] text-[15px] leading-8 text-[#5f6b7a] transition-all duration-300 group-hover:text-white/90">
                  {item.text}
                </p>

                <Link 
                  to="/about"
                  className="mt-auto inline-flex items-center gap-3 pt-8 text-[14px] font-semibold text-blue-700 transition-all duration-300 group-hover:text-white"
                >
                  <ArrowRight size={19} />
                  <span className="opacity-0 transition-all duration-300 group-hover:opacity-100">
                    READ MORE
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryOverview;

