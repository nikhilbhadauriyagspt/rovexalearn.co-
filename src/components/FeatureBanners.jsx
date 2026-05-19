import React from "react";
import { Cpu, Monitor, Wifi, Printer, Usb, Volume2 } from "lucide-react";

const FeatureBanners = () => {
  const topics = [
    { title: "Graphics", icon: Monitor },
    { title: "Audio", icon: Volume2 },
    { title: "Network", icon: Wifi },
    { title: "Printer", icon: Printer },
    { title: "USB", icon: Usb },
    { title: "Chipset", icon: Cpu },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#f4f8ff] px-6 py-24 font-['Poppins'] lg:py-28">
      <div className="absolute right-[-120px] top-[-120px] h-[320px] w-[320px] rounded-full bg-blue-100" />
      <div className="absolute bottom-[-160px] left-[-120px] h-[360px] w-[360px] rounded-full bg-cyan-100/60" />

      <div className="relative z-10 mx-auto grid max-w-[1580px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
        {/* LEFT IMAGE */}
        <div className="relative flex justify-center lg:justify-start">
          <div className="absolute left-4 top-10 h-[360px] w-[360px] rounded-full border-[45px] border-blue-600/90" />

          <div className="relative z-10 rounded-[36px] bg-white p-2 shadow-[0_30px_90px_rgba(15,23,42,0.12)]">
            <img
              src="/ban1.avif"
              alt="Software driver learning illustration"
              className="h-[440px] w-full max-w-[720px] rounded-[28px] object-cover"
            />

            <div className="absolute -bottom-8 left-8 rounded-3xl bg-white px-6 py-5 shadow-[0_20px_50px_rgba(15,23,42,0.14)]">
              <p className="text-[13px] font-medium text-[#475467]">
                Driver topics
              </p>
              <h3 className="mt-1 text-[22px] font-semibold text-[#061735]">
                Made easier to understand
              </h3>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div>
          

          <h2 className="mb-7 max-w-[620px] text-[34px] font-semibold leading-[1.18] text-[#061735] md:text-[42px]">
            Learn Driver Topics With Simple Everyday Examples
          </h2>

          <p className="mb-6 max-w-[650px] text-[16px] leading-8 text-[#475467]">
            Software drivers can feel confusing at first, but they are simply
            small programs that help your computer understand connected
            hardware. Rovexa Learn explains these topics in a clear and
            beginner-friendly way.
          </p>

          <p className="mb-9 max-w-[650px] text-[16px] leading-8 text-[#475467]">
            Explore easy learning content about graphics, audio, WiFi, printer,
            USB, Bluetooth, chipset, and other common driver categories without
            heavy technical language.
          </p>

          <div className="grid max-w-[620px] grid-cols-2 gap-4 sm:grid-cols-3">
            {topics.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 shadow-[0_16px_45px_rgba(15,23,42,0.06)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Icon size={18} />
                  </span>
                  <span className="text-[14px] font-semibold text-[#061735]">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureBanners;