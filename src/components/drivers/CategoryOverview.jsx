import React from "react";
import { Link } from "react-router-dom";
import {
  AlertOctagon,
  WifiOff,
  VolumeX,
  Printer,
  MonitorOff,
  Usb,
  Bluetooth,
  MousePointerClick,
} from "lucide-react";

const CategoryOverview = () => {
  const items = [
    {
      icon: AlertOctagon,
      title: "Blue Screen Errors",
      path: "/drivers/chipset",
      text: "Frequent system crashes or the Blue Screen of Death (BSOD) often indicate corrupted or outdated chipset drivers.",
    },
    {
      icon: WifiOff,
      title: "Wi-Fi Disconnecting",
      path: "/drivers/network",
      text: "If your internet cuts out or signal is weak, your Network Adapter drivers might need a quick update.",
    },
    {
      icon: VolumeX,
      title: "No Sound Output",
      path: "/drivers/audio",
      text: "When speakers or headphones stay silent, it's usually a conflict between the audio driver and the OS.",
    },
    {
      icon: Printer,
      title: "Printer Not Found",
      path: "/drivers/printer",
      text: "Unable to print? The computer might not be communicating with the printer due to an old driver.",
    },
    {
      icon: MonitorOff,
      title: "Screen Flickering",
      path: "/drivers/graphics",
      text: "Display glitches, low resolution, or flickering screens are classic signs of faulty graphics drivers.",
    },
    {
      icon: Usb,
      title: "USB Unrecognized",
      path: "/drivers/usb",
      text: "When your mouse, keyboard, or flash drive won't connect, the USB controller drivers are often to blame.",
    },
    {
      icon: Bluetooth,
      title: "Bluetooth Issues",
      path: "/drivers/bluetooth",
      text: "Struggling to pair your wireless earbuds? Bluetooth driver updates can often resolve pairing failures.",
    },
    {
      icon: MousePointerClick,
      title: "Touchpad Glitches",
      path: "/drivers/input",
      text: "Cursor jumping around or touchpad not responding? Input drivers manage how your laptop tracks touch.",
    },
  ];

  return (
    <section
      id="category"
      className="relative w-full overflow-hidden bg-white px-6 py-24 font-['Poppins']"
    >
      <div className="absolute inset-0 bg-[linear-gradient(120deg,#f8fbff_0%,#ffffff_48%,#eef6ff_100%)]" />
      <div className="absolute left-[-160px] top-[-160px] h-[420px] w-[420px] rounded-full bg-[#edf4ff]" />
      <div className="absolute right-[-180px] bottom-[-180px] h-[520px] w-[520px] rounded-full bg-[#edf4ff]" />

      <div className="relative z-10 mx-auto max-w-[1700px]">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-14 bg-yellow-400" />
              <span className="text-[15px]  text-blue-600">
                Common Driver Issues
              </span>
            </div>

            <h2 className="max-w-[1520px] text-[30px]  leading-[1.1] tracking-[-1.5px] text-[#08104d] md:text-[40px]">
              Identify Common <span className="text-blue-600">Driver Problems</span>
            </h2>
          </div>

          <p className="max-w-[520px] text-[17px] leading-8 text-[#5b6785]">
            Identifying driver-related symptoms is the first step in troubleshooting 
            computer performance and hardware connectivity issues.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                key={index}
                className={`group relative flex flex-col items-start overflow-hidden border border-[#e8eefb] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(37,99,235,0.08)] ${
                  index % 4 === 2
                    ? "bg-blue-600 text-white"
                    : "bg-white text-[#08104d]"
                }`}
              >
                <div
                  className={`mb-8 flex h-[64px] w-[64px] items-center justify-center rounded-xl ${
                    index % 4 === 2
                      ? "bg-white/15 text-white"
                      : "bg-[#eef5ff] text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
                  } transition-all duration-300`}
                >
                  <Icon size={32} strokeWidth={1.8} />
                </div>

                <h3
                  className={`mb-4 text-[20px]  leading-tight ${
                    index % 4 === 2 ? "text-white" : "text-[#08104d]"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`text-[14px] leading-6 ${
                    index % 4 === 2 ? "text-blue-50" : "text-[#5b6785]"
                  }`}
                >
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