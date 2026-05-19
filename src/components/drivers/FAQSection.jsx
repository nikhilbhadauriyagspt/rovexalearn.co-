import React from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = React.useState(0);

  const faqs = [
    {
      title: "What does Rovexa Learn explain about drivers?",
      text: "Rovexa Learn explains software driver topics in simple words, including how drivers help a computer work with hardware like display, sound, network, printer, USB, and Bluetooth devices.",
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
    <section className="relative w-full overflow-hidden bg-white px-6 py-24 font-['Poppins'] lg:py-28">
     

      <div className="relative z-10 mx-auto grid max-w-[1350px] grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[3px] w-14 bg-yellow-400" />
            <span className="text-[14px]  uppercase tracking-[0.28em] text-blue-600">
              Common Questions
            </span>
          </div>

          <h2 className="max-w-[560px] text-[30px]  leading-[1.12] tracking-[-1.5px] text-[#08104d] md:text-[40px]">
            Driver Learning <span className="text-blue-600">FAQs</span>
          </h2>

          <p className="mt-6 max-w-[520px] text-[17px] leading-8 text-[#5b6785]">
            Simple answers about software driver learning, written for beginners
            without confusing technical language.
          </p>

          <div className="mt-10 flex h-[90px] w-[90px] items-center justify-center bg-blue-50 text-blue-600">
            <HelpCircle size={42} strokeWidth={1.7} />
          </div>
        </div>

        <div className="grid gap-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-blue-200 shadow-[0_24px_70px_rgba(37,99,235,0.12)]"
                    : "border-[#e8eefb] shadow-[0_14px_40px_rgba(15,23,42,0.04)]"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-5 px-7 py-6 text-left"
                >
                  <div className="flex items-center gap-5">
                    <span
                      className={`hidden h-11 w-11 shrink-0 items-center justify-center text-[14px] font-extrabold md:flex ${
                        isOpen
                          ? "bg-blue-600 text-white"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="text-[18px]  leading-snug text-[#08104d] md:text-[20px]">
                      {item.title}
                    </h3>
                  </div>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-blue-600 text-white"
                        : "bg-[#eef5ff] text-blue-600"
                    }`}
                  >
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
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
                    <div className="border-t border-[#e8eefb] px-7 pb-7 pt-5 md:pl-[92px]">
                      <p className="text-[15px] leading-8 text-[#5b6785]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>

                <span
                  className={`block h-[4px] origin-left bg-blue-600 transition-transform duration-500 ${
                    isOpen ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;