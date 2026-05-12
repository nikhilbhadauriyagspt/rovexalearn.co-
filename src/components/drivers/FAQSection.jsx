import React from "react";
import { Plus, Minus } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = React.useState(0);

  const faqs = [
    {
      title: "What does Civic Bright Branch explain about drivers?",
      text: "Civic Bright Branch explains software driver topics in simple words, including how drivers help a computer work with hardware like display, sound, network, printer, USB, and Bluetooth devices.",
    },
    {
      title: "Is this website for driver learning only?",
      text: "Yes. The content is created for educational reading only. It helps users understand driver basics without presenting services, support claims, or repair promises.",
    },
    {
      title: "Which driver topics can I read about here?",
      text: "You can explore graphics drivers, audio drivers, WiFi and network drivers, printer drivers, USB drivers, Bluetooth drivers, chipset drivers, monitor drivers, and storage drivers.",
    },
    {
      title: "Why are drivers important for a computer?",
      text: "Drivers act like a communication bridge between the operating system and hardware. They help devices respond properly and allow features like sound, display, printing, wireless connection, and USB detection to work correctly.",
    },
    {
      title: "Do I need technical knowledge to read these guides?",
      text: "No. The guides are written in a beginner-friendly style so readers can understand driver topics without complex technical language.",
    },
  ];

  return (
    <section className="w-full overflow-hidden bg-[#f4f4f6] px-6 py-24 font-['Poppins']">
      <div className="mx-auto grid max-w-[1250px] grid-cols-1 items-start gap-16 lg:grid-cols-[0.78fr_1.22fr]">

        {/* Left Side */}
        <div className="text-left">
          <div className="mb-8 ">
            <img
              src="/faq.png"
              alt="Software driver FAQ illustration"
              className="h-[280px] w-[280px] object-contain"
            />
          </div>

          <h2 className="mb-7 max-w-[420px] text-[38px] font-semibold leading-[1.18] text-[#061735] md:text-[46px]">
            Frequently Asked Questions
          </h2>

          <p className="max-w-[420px] text-[17px] leading-8 text-[#747da0]">
            Simple answers about driver learning, device communication, and
            common software driver topics explained in an easy format.
          </p>
        </div>

        {/* FAQ Right Side */}
        <div className="space-y-5">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-[6px] bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)]"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-6 px-7 py-6 text-left"
                >
                  <h3 className="text-[21px] font-medium leading-snug text-[#061735] md:text-[22px]">
                    {item.title}
                  </h3>

                  <span className="shrink-0 text-cyan-400">
                    {isOpen ? <Minus size={22} /> : <Plus size={22} />}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-7 pb-7">
                      <p className="max-w-[760px] text-[16px] leading-8 text-[#747da0]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;