import React from "react";
import { Link } from "react-router-dom";
import { Monitor, Volume2, Wifi, ArrowRight, BookOpen } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#eef3fa] px-5 py-20 font-['Poppins'] lg:py-28">
      {/* background line shape */}
      <div className="absolute bottom-[-120px] left-[-120px] h-[360px] w-[520px] rounded-[50%] border border-blue-300/60" />
      <div className="absolute bottom-[-150px] right-[8%] h-[220px] w-[420px] rotate-[-14deg] rounded-[50%] border border-blue-300/60" />

      <div className="relative z-10 mx-auto grid max-w-[1700px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
        {/* LEFT IMAGE */}
        <div className="relative mx-auto w-full max-w-[540px]">
          <div className="absolute right-[-45px] top-8 h-[190px] w-[190px]  rounded-full border-[34px] border-blue-700" />

          <img
            src="/about-driver-learning.avif"
            alt="Software driver learning illustration"
            className="relative z-10 h-[460px] w-[560px] border-[8px] border-white object-cover"
          />

          <div className="absolute right-[-45px] top-[300px] z-20 border-[8px] border-white bg-white shadow-[0_22px_50px_rgba(15,23,42,0.12)]">
            <img
              src="/about-driver-small.avif"
              alt="Computer driver learning"
              className="h-[245px] w-[250px] object-cover"
            />

            
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-[12px] w-[30px] items-center rounded-full bg-blue-600 p-[2px]">
              <span className="h-2 w-2 rounded-full bg-white" />
            </span>
            <span className="text-[14px] font-medium uppercase tracking-wide text-blue-600">
              About Nexlear Town
            </span>
          </div>

          <h2 className="mb-6 text-[34px] font-semibold leading-[1.22] text-[#061735] md:text-[42px]">
            A Simple Place to Learn About Software Drivers
          </h2>

          <p className="mb-5 max-w-[620px] text-[15px] leading-8 text-[#475467]">
            Nexlear Town is created for users who want to understand how
            computer drivers work without dealing with confusing technical
            language. Our content explains common driver topics in a calm,
            clear, and beginner-friendly way.
          </p>

          <p className="mb-9 max-w-[620px] text-[15px] leading-8 text-[#475467]">
            You can explore learning material about display, audio, wireless,
            printer, USB, Bluetooth, BIOS, and other device-related driver
            concepts. Everything is written for education only, so users can
            build better awareness before reading, comparing, or learning more.
          </p>

          <div className="mb-10 grid gap-6 sm:grid-cols-2">
            <div className="flex gap-4">
              <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center bg-blue-100 text-blue-600">
                <Monitor size={30} />
              </div>
              <div>
                <h3 className="mb-2 text-[18px] font-semibold text-[#061735]">
                  Display Topics
                </h3>
                <p className="text-[14px] leading-7 text-[#475467]">
                  Learn basic ideas about graphics and monitor drivers.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center bg-blue-100 text-blue-600">
                <Wifi size={30} />
              </div>
              <div>
                <h3 className="mb-2 text-[18px] font-semibold text-[#061735]">
                  Device Learning
                </h3>
                <p className="text-[14px] leading-7 text-[#475467]">
                  Explore audio, WiFi, USB, printer, and Bluetooth concepts.
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/about"
            className="inline-flex h-[54px] items-center gap-3 bg-blue-600 px-8 text-[15px] font-semibold text-white transition hover:bg-blue-700"
          >
            Learn More
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;