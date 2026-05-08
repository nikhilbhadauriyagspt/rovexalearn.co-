import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, MonitorCog, CheckCircle } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#CDEFF4] font-[Poppins]">
      {/* Mobile */}
      <div className="relative flex flex-col items-center px-5 pt-24 pb-10 lg:hidden">
        <HeroContent mobile />

        <div className="relative mt-8 w-full max-w-[380px]">
          <div className="absolute left-1/2 top-[25%] h-[230px] w-[230px] -translate-x-1/2 rounded-[40%] bg-[#7868F4]" />
          <img
            src="/hero.avif"
            alt="Driver learning"
            className="relative z-10 mx-auto max-h-[500px] -mb-10 w-full object-contain"
          />
        </div>
      </div>

      {/* Laptop */}
      <div className="relative mx-auto hidden min-h-[580px] max-w-[1400px] items-center px-8 pt-20 pb-8 lg:flex 2xl:hidden">
        <div className="relative z-20 w-[48%]">
          <HeroContent />
        </div>

        <div className="absolute bottom-0 right-[-1%] z-10 w-[54%]">
          <div className="relative">
            <div className="absolute left-[25%] top-[30%] h-[330px] w-[430px] rounded-[40%] bg-[#7868F4]" />

            <img
              src="/hero.avif"
              alt="Driver learning"
              className="relative z-10 ml-auto h-[460px] w-auto object-contain"
            />

            <HeroLabel className="left-[15%] top-[42%]" title="Driver Basics" text="Easy educational topics" />
            <HeroLabel className="left-[20%] bottom-[15%]" title="12+ Topics" text="Audio, WiFi, USB & more" />
            <HeroLabel className="right-[5%] top-[58%]" title="Simple Guides" text="For everyday users" />
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div className="relative mx-auto hidden min-h-[780px] max-w-[1700px] items-center px-20 pt-24 pb-10 2xl:flex">
        <div className="relative z-20 w-[45%]">
          <HeroContent desktop />
        </div>

        <div className="absolute bottom-0 right-[2%] z-10 w-[55%]">
          <div className="relative">
            <div className="absolute left-[25%] top-[30%] h-[440px] w-[540px] rounded-[40%] bg-[#7868F4]" />

            <img
              src="/hero.avif"
              alt="Driver learning"
              className="relative z-10 ml-auto h-[620px] w-auto object-contain"
            />

            <HeroLabel className="left-[15%] top-[42%]" title="Driver Basics" text="Learn how drivers work" />
            <HeroLabel className="left-[20%] bottom-[16%]" title="12+ Topics" text="Audio, USB, Printer & more" />
            <HeroLabel className="right-[5%] top-[58%]" title="Simple Guides" text="Easy explanations only" />
          </div>
        </div>
      </div>
    </section>
  );
};

const HeroContent = ({ mobile, desktop }) => {
  return (
    <div className={mobile ? "text-center" : "text-left"}>
      <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-[13px] font-medium text-[#10163A] shadow-sm">
        <BookOpen size={16} className="text-blue-700" />
        Driver Learning Space
      </span>

      <h1
        className={` leading-[1.08] tracking-[-1px] text-[#090F33] ${
          mobile ? "text-[34px]" : desktop ? "text-[48px]" : "text-[40px]"
        }`}
      >
        Everything About Drivers<br />
        Explained Clearly with Ease
      </h1>

      <p
        className={`mt-5 leading-[1.8] text-[#33415f] ${
          mobile
            ? "mx-auto max-w-[330px] text-[14px]"
            : desktop
            ? "max-w-[560px] text-[18px]"
            : "max-w-[500px] text-[16px]"
        }`}
      >
        Explore simple educational guides about audio, graphics, WiFi, printer,
        USB, Bluetooth, and other computer driver topics.
      </p>

      <div className={`mt-6 flex flex-wrap gap-3 ${mobile ? "justify-center" : ""}`}>
        {["Audio", "WiFi", "Printer", "USB"].map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-[13px] font-medium text-[#17213f] shadow-sm"
          >
            <CheckCircle size={14} className="text-blue-700" />
            {item} Drivers
          </span>
        ))}
      </div>

      <div className={`mt-8 flex gap-4 ${mobile ? "flex-col items-center" : "items-center"}`}>
        <Link
          to="/ask"
          className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-700 px-7 py-4 text-[15px] font-semibold text-white shadow-[0_18px_35px_rgba(29,78,216,0.28)] transition-all hover:-translate-y-1 hover:bg-blue-800"
        >
             Learn More
             <ArrowRight size={18} />
        </Link>

        {!mobile && (
          <div className="flex items-center gap-3 text-[#17213f]">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
              <MonitorCog size={20} className="text-blue-700" />
            </span>
            <span className="text-[14px] font-medium">Educational content only</span>
          </div>
        )}
      </div>
    </div>
  );
};

const HeroLabel = ({ className, title, text }) => (
  <div className={`absolute z-20 rounded-xl bg-white px-4 py-3 shadow-xl ${className}`}>
    <p className="text-[13px] font-semibold text-[#111827]">{title}</p>
    <p className="mt-1 text-[11px] text-gray-500">{text}</p>
  </div>
);

export default Hero;