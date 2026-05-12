import React from "react";

const FeatureBanners = () => {
  return (
    <section className="w-full bg-white px-6 py-24 font-['Poppins']">
      <div className="mx-auto grid max-w-[1250px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
        
        {/* Left Content */}
        <div>
          <h2 className="mb-7 max-w-[560px] text-[34px] font-semibold leading-[1.18] text-[#061735] md:text-[40px]">
            Learn Driver Topics With Simple Everyday Examples
          </h2>

          <p className="mb-6 max-w-[620px] text-[16px] leading-8 text-[#6b7596]">
            Software drivers can feel confusing at first, but they are simply
            small programs that help your computer understand connected
            hardware. Civic Bright Branch explains these topics in a clear and
            beginner-friendly way.
          </p>

          <p className="max-w-[620px] text-[16px] leading-8 text-[#6b7596]">
            Explore easy learning content about graphics, audio, WiFi, printer,
            USB, Bluetooth, chipset, and other common driver categories without
            heavy technical language.
          </p>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center lg:justify-end">
          <img
            src="/ban1.avif"
            alt="Software driver learning illustration"
            className="w-full max-w-[560px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default FeatureBanners;