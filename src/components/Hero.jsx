import React from "react";
import { Link } from "react-router-dom";
import { Play, Cpu, Monitor, Wifi, Printer, Usb, Volume2 } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#a49ac0] font-['Poppins']">
      <div className="absolute inset-0 bg-gradient-to-br from-[#4d5ef6] via-[#2b4ce0] to-[#2023d2]" />
      <div className="absolute -left-44 -top-52 h-[620px] w-[620px] rounded-full bg-white/5" />
      <div className="absolute left-[28%] top-[-260px] h-[620px] w-[620px] rounded-full bg-white/5" />
      <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_42%,rgba(0,0,0,0.08)_42%,rgba(0,0,0,0.03)_100%)]" />

      <div className="relative z-10 mx-auto grid min-h-[660px] max-w-[1500px] grid-cols-1 items-center gap-8 px-6 pt-28 pb-36 lg:min-h-[650px] lg:grid-cols-[0.82fr_1.18fr] lg:px-16 2xl:min-h-[850px] 2xl:px-10">
        <div className="mx-auto w-full max-w-[1060px] text-white lg:ml-auto lg:mr-0">
          <h1 className="max-w-[1560px] text-[36px] font-bold leading-[1.18] sm:text-[44px] lg:text-[40px] 2xl:text-[60px]">
            A Smarter Way to Learn About Computer Drivers          </h1>

          <p className="mt-7 max-w-[860px] text-[16px] leading-8 text-white/70 lg:text-[18px]">
            Discover beginner-friendly information covering graphics, audio, network, USB, Bluetooth, printer, and system driver concepts in one place.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-7">
            <Link
              to="/about"
              className="flex items-center gap-4 text-[15px] font-medium text-white"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-cyan-500 shadow-xl">
                <Play size={18} fill="currentColor" />
              </span>
              Learn More
            </Link>
          </div>
        </div>

        <div className="relative hidden w-full items-center justify-end lg:flex">
          <img
            src="/hero.avif"
            alt="Software driver learning illustration"
            className="w-full max-w-[440px] translate-x-6 object-contain drop-shadow-2xl 2xl:max-w-[600px] 2xl:translate-x-10"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>

      <div className="absolute bottom-[-145px] left-[-10%] z-[2] h-[310px] w-[130%] -rotate-[7deg] bg-white" />

      {/* Bottom Cards */}
      <div className="relative z-20 mx-auto -mt-24 max-w-[1120px] px-6 pb-16">
        <div className="grid gap-3 rounded-xl bg-white p-5 shadow-[0_30px_80px_rgba(10,2,20,0.10)] grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {[
            { title: "Graphics", icon: Monitor, path: "/drivers/graphics" },
            { title: "Network", icon: Wifi, path: "/drivers/network" },
            { title: "Chipset", icon: Cpu, path: "/drivers/chipset" },
            { title: "Audio", icon: Volume2, path: "/drivers/audio" },
            { title: "Printer", icon: Printer, path: "/drivers/printer" },
            { title: "USB", icon: Usb, path: "/drivers/usb" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.path}
                className="flex flex-col items-center justify-center gap-3 rounded-xl p-3 text-center transition hover:bg-[#f4f7ff]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-white">
                  <Icon size={19} />
                </span>
                <span className="text-[14px] font-bold text-[#5427d9]">
                  {item.title} Drivers
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;