import React from "react";
import { Monitor, Volume2, Wifi } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="w-full bg-white px-5 py-20 font-['Poppins'] lg:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
        
        <div>
          <h2 className="mb-6 text-[34px] font-semibold leading-[1.2] text-[#061735] md:text-[42px]">
            A Simple Place to Learn About Software Drivers
          </h2>

          <p className="mb-6 max-w-[620px] text-[16px] leading-8 text-[#687395]">
            Civic Bright Branch is created for users who want to understand how
            computer drivers work without dealing with confusing technical
            language. Our content explains common driver topics in a calm,
            clear, and beginner-friendly way.
          </p>

          <p className="max-w-[620px] text-[16px] leading-8 text-[#687395]">
            You can explore learning material about display, audio, wireless,
            printer, USB, Bluetooth, BIOS, and other device-related driver
            concepts. Everything is written for education only, so users can
            build better awareness before reading, comparing, or learning more.
          </p>
        </div>

        <div className="relative flex justify-center">
          <img
            src="/about-driver-learning.avif"
            alt="Software driver learning illustration"
            className="w-full max-w-[560px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;