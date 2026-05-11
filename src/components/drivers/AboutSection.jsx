import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Monitor,
  Volume2,
  Wifi,
} from "lucide-react";

const AboutSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white px-5 py-20 font-['Poppins'] lg:py-24">
      <div className="relative z-10 mx-auto grid max-w-[1800px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
        
        {/* Left Image Design */}
        <div className="relative mx-auto w-full max-w-[720px]">
          <div className="relative min-h-[560px]">
            <div className="absolute left-0 top-0 h-[530px] w-[88%] rounded-tl-[8px] rounded-tr-[280px] rounded-br-[280px] rounded-bl-[8px] bg-[#dbeafe]" />

            <div className="absolute left-0 top-0 z-10 h-[500px] w-[82%] overflow-hidden rounded-tl-[6px] rounded-tr-[250px] rounded-br-[250px] rounded-bl-[6px] border-[14px] border-white shadow-[0_25px_70px_rgba(30,64,175,0.16)]">
              <img
                src="/about-driver-learning.avif"
                alt="People learning about software drivers"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-[20px] left-[0px] h-[190px] w-[70%] rounded-bl-[26px] rounded-br-[260px] bg-blue-700" />

            <div className="absolute right-[40px] top-[95px] z-20 flex h-[82px] w-[82px] items-center justify-center rounded-full bg-white shadow-[0_18px_40px_rgba(30,64,175,0.22)]">
              <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-blue-700 text-white">
                <BookOpen size={28} />
              </div>
            </div>

            <div className="absolute right-[0px] bottom-[70px] z-30 w-[310px] rounded-[24px] bg-white p-5 shadow-[0_24px_55px_rgba(15,23,42,0.16)]">
              <p className="mb-2 text-[13px] text-gray-500">Start with basics</p>
              <h3 className="text-[17px] leading-snug text-[#10163A]">
                Understand drivers before you update, connect, or use devices.
              </h3>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="relative text-center lg:text-left">
          <span className="mb-5 inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-wide text-blue-700">
            <span className="h-2 w-2 rounded-sm bg-blue-700" />
            About Swift Club Learn
          </span>

          <h2 className="mb-6 text-[36px] leading-[1.16] tracking-[-1px] text-[#171821] md:text-[25px] lg:text-[30px]">
            Learn Software 
            Drivers With Clear <span className="text-blue-700">Simple Lessons.</span>
          </h2>

          <p className="mx-auto mb-8 max-w-[610px] text-[16px] leading-8 text-[#626b78] lg:mx-0">
            Swift Club Learn helps users understand driver topics in a simple way.
            Learn how display, audio, WiFi, printer, USB, and Bluetooth drivers
            help your computer communicate with hardware.
          </p>

          <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              {
                icon: Monitor,
                title: "Display Drivers",
                bg: "bg-blue-50",
              },
              {
                icon: Volume2,
                title: "Audio Drivers",
                bg: "bg-sky-50",
              },
              {
                icon: Wifi,
                title: "Network Drivers",
                bg: "bg-indigo-50",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className={`${item.bg} rounded-[18px] px-5 py-8 text-center`}
                >
                  <Icon className="mx-auto mb-5 text-blue-700" size={38} />
                  <h3 className="text-[16px] leading-snug text-[#171821]">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>

          <div className="mb-9 grid gap-4">
            {[
              "Beginner-friendly driver learning content.",
              "Simple topics for graphics, audio, WiFi, printer, and USB.",
              "Educational guides only, written in clear language.",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start justify-center gap-3 lg:justify-start"
              >
                <CheckCircle2 size={21} className="mt-1 shrink-0 text-blue-700" />
                <p className="text-[15px] leading-7 text-[#26364a]">{item}</p>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            aria-label="Learn more about Swift Club Learn driver guides"
            className="inline-flex items-center gap-3 rounded-full bg-blue-700 px-8 py-4 text-[15px] font-semibold text-white shadow-[0_18px_35px_rgba(37,99,235,0.25)] transition hover:-translate-y-1 hover:bg-blue-800"
          >
            Learn More
            <ArrowRight size={18} />
          </Link>

          <div className="absolute -right-10 -top-10 hidden h-24 w-24 rounded-full border-[14px] border-blue-100 lg:block" />
          <div className="absolute bottom-6 right-4 hidden h-16 w-16 rounded-full border-[10px] border-blue-200 lg:block" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;