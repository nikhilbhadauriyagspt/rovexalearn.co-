import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Layers, ShieldCheck, ArrowRight } from "lucide-react";

const Process = () => {
  const steps = [
    {
      icon: BookOpen,
      title: "Start With Basics",
      text: "Learn what drivers are and why devices need them to communicate with your computer.",
    },
    {
      icon: Layers,
      title: "Explore Device Topics",
      text: "Understand audio, display, Wi-Fi, printer, USB, Bluetooth, chipset, and more.",
    },
    {
      icon: ShieldCheck,
      title: "Read Safe Information",
      text: "Educational content only — no repair claims, remote access, or installation service promises.",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white px-6 py-24 font-['Poppins']">
      

      <div className="relative z-10 mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-4 text-[13px]  uppercase tracking-[0.35em] text-blue-600">
            Learning Method
          </p>

          <h2 className="max-w-[620px] text-[30px]  leading-[1.12] tracking-[-1.5px] text-[#08104d] md:text-[40px]">
            A simple way to understand{" "}
            <span className="text-blue-600">driver topics.</span>
          </h2>

          <p className="mt-6 max-w-[600px] text-[17px] leading-8 text-[#5b6785]">
            We organize driver learning into clear steps, so everyday users can
            understand common device behavior without confusing technical words.
          </p>

          <Link
            to="/about"
            className="mt-9 inline-flex h-[58px] items-center gap-3 bg-blue-600 px-8 text-[14px]  uppercase text-white transition hover:bg-blue-700"
          >
            About us
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="relative">
         

          <div className="grid gap-5">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={index}
                  className="group grid grid-cols-[90px_1fr] items-start gap-5 border border-[#e6eefb] bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_22px_55px_rgba(37,99,235,0.12)]"
                >
                  <div className="flex h-[74px] w-[74px] items-center justify-center bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={32} strokeWidth={1.7} />
                  </div>

                  <div>
                    <p className="mb-1 text-[12px]  uppercase tracking-[0.22em] text-blue-600">
                      Step 0{index + 1}
                    </p>

                    <h3 className="mb-2 text-[22px]  text-[#08104d]">
                      {step.title}
                    </h3>

                    <p className="text-[15px] leading-7 text-[#5b6785]">
                      {step.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;