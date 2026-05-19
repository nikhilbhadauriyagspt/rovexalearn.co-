import React from "react";
import { Link } from "react-router-dom";
import {
  Monitor,
  ArrowRight,
  BookOpen,
  GraduationCap,
} from "lucide-react";

const AboutSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#f4fbff] px-5 py-20 font-['Poppins'] lg:py-28">
      <div className="relative z-10 mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
        
        {/* LEFT CONTENT */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[3px] w-12 bg-yellow-400" />
            <span className="text-[15px]  text-blue-600">
              About Us
            </span>
          </div>

          <h2 className="mb-7 max-w-[640px] text-[42px]  leading-[1.12] tracking-[-1.5px] text-[#08104d] md:text-[45px]">
            Easy Guides to Software  <span className="text-blue-600">Driver Topics</span>
          </h2>

          <p className="mb-9 max-w-[620px] text-[17px] leading-8 text-[#5b6785]">
            Rovexa Learn explains common computer driver topics with clean,
            beginner-friendly content. The goal is to help users understand how
            drivers connect hardware, system features, and everyday device
            behavior.
          </p>

          <div className="space-y-7">
            <div className="flex gap-5">
              <div className="flex h-[66px] w-[66px] shrink-0 items-center justify-center bg-white text-blue-600 shadow-[0_15px_35px_rgba(37,99,235,0.10)]">
                <GraduationCap size={36} strokeWidth={1.6} />
              </div>

              <div>
                <h3 className="mb-2 text-[21px] text-[#08104d]">
                  Clear Driver Learning Guides
                </h3>
                <p className="max-w-[560px] text-[15px] leading-7 text-[#5b6785]">
                  Read easy explanations about display, audio, WiFi, USB,
                  printer, chipset, Bluetooth, and other driver categories.
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="flex h-[66px] w-[66px] shrink-0 items-center justify-center bg-white text-blue-600 shadow-[0_15px_35px_rgba(37,99,235,0.10)]">
                <Monitor size={34} strokeWidth={1.6} />
              </div>

              <div>
                <h3 className="mb-2 text-[21px] text-[#08104d]">
                  Practical Device Concepts
                </h3>
                <p className="max-w-[560px] text-[15px] leading-7 text-[#5b6785]">
                  Understand how drivers support screens, sound, network
                  connection, printing, ports, storage, and input devices.
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/about"
            className="mt-10 inline-flex h-[58px] items-center gap-3 bg-blue-600 px-9 text-[14px]  uppercase text-white shadow-[0_18px_40px_rgba(37,99,235,0.25)] transition hover:bg-blue-700"
          >
            About Us
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* RIGHT IMAGE ONLY */}
        <div className="relative mx-auto flex w-full max-w-[720px] items-center justify-center lg:justify-end">
         

          <div className="relative overflow-hidden">
            <img
              src="/about-driver-learning.avif"
              alt="Software driver learning"
              className="h-[620px] w-full max-w-[620px] object-cover max-md:h-[430px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;