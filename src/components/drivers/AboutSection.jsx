import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, BookOpen } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#f3f6fb] px-5 py-20 font-['Poppins'] lg:py-24">
      <div className="relative z-10 mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-14 lg:grid-cols-2">
        
        {/* Left Content */}
        <div className="text-center lg:text-left">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-medium text-blue-700 shadow-sm">
            <BookOpen size={17} />
            About Nexevonix
          </span>

          <h2 className="mb-6 text-[36px] leading-[1.12] tracking-[-1px] text-[#10163A] md:text-[52px] lg:text-[50px]">
            Learn Software <br />
            <span >Drivers With Clear</span> <br />
            <span className=" text-blue-700">Simple Lessons.</span>
          </h2>

          <p className="mx-auto mb-7 max-w-[590px] text-[16px] leading-8 text-[#4f5f73] lg:mx-0">
            Nexevonix helps users understand driver topics in a simple way.
            Learn how display, audio, WiFi, printer, USB, and Bluetooth drivers
            help your computer communicate with hardware.
          </p>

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
            className="inline-flex items-center gap-3 rounded-md bg-blue-700 px-7 py-4 text-[15px] font-semibold text-white shadow-[0_18px_35px_rgba(37,99,235,0.25)] transition hover:-translate-y-1 hover:bg-blue-800"
          >
            Learn More
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-[680px]">
          <div className="relative min-h-[520px] md:min-h-[600px]">
            
            {/* Decoration */}
            <div className="absolute right-[5%] -top-[10%] h-[170px] w-[170px] rounded-full bg-[#d9d9fb]" />
            <div className="absolute left-[65%] top-[30%] h-[300px] w-[300px] rounded-full border-[3px] border-pink-400 md:h-[360px] md:w-[360px]" />
            <div className="absolute -left-[10%] bottom-[12%] grid grid-cols-2 gap-3">
              {Array.from({ length: 10 }).map((_, i) => (
                <span
                  key={i}
                  className="h-[5px] w-[5px] rounded-full bg-green-500"
                />
              ))}
            </div>

            {/* Main Image */}
            <div className="absolute left-0 top-[70px] z-10 w-[78%] max-w-[470px] overflow-hidden rounded-[34px] bg-white p-3 shadow-[0_25px_60px_rgba(15,23,42,0.16)]">
              <img
                src="/about-driver-learning.avif"
                alt="People learning about software drivers"
                className="h-[330px] w-full rounded-[26px] object-cover md:h-[390px]"
              />
            </div>

            {/* Small Image */}
            <div className="absolute right-0 top-[25px] z-20 w-[42%] max-w-[260px] overflow-hidden rounded-[30px] bg-white p-3 shadow-[0_24px_55px_rgba(15,23,42,0.16)]">
              <img
                src="/about-student.avif"
                alt="Driver education learner"
                className="h-[190px] w-full rounded-[22px] object-cover md:h-[230px]"
              />
            </div>

            {/* Info Card */}
            <div className="absolute bottom-[35px] right-[3%] z-30 w-[82%] max-w-[380px] rounded-2xl bg-white px-6 py-5 shadow-[0_22px_55px_rgba(15,23,42,0.16)]">
              <p className="text-[14px] text-gray-500">Start with basics</p>
              <h3 className="mt-1 text-[17px] font-bold leading-snug text-[#10163A]">
                Understand drivers before you update, connect, or use devices.
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;