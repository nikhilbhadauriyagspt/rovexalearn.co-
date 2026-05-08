import React from "react";
import { Plus, Minus } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = React.useState(0);

  const faqs = [
    {
      title: "What is a software driver?",
      text: "A software driver helps your computer communicate with hardware such as the screen, sound, WiFi, printers, USB devices, and storage.",
    },
    {
      title: "Why does my computer need drivers?",
      text: "Drivers help hardware work correctly with your system. Without them, some devices may not respond properly or may work with limited features.",
    },
    {
      title: "Which driver topics are commonly used?",
      text: "Common driver topics include graphics, audio, network, printer, Bluetooth, USB, storage, chipset, monitor, and security drivers.",
    },
    {
      title: "Can drivers affect computer performance?",
      text: "Yes. Drivers can affect display quality, sound output, internet connection, printer response, device detection, and overall system stability.",
    },
    {
      title: "Is Nexevonix only for learning?",
      text: "Yes. Nexevonix shares educational driver information in simple language for users who want to understand driver basics.",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white px-6 py-24 font-['Poppins']">
      <div className="absolute left-1/2 top-[28%] h-[560px] w-[760px] -translate-x-1/2 rounded-[45%] bg-pink-100/50 blur-2xl" />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <div className="mb-14 text-center">
          <h2 className="text-[38px]  leading-tight text-[#10163A] md:text-[46px]">
            Common Driver Questions
          </h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[16px] leading-7 text-[#5f6b7a]">
            Simple answers about software drivers, how they work, and why they
            matter for everyday computer use.
          </p>
        </div>

        <div className="mx-auto max-w-[980px] space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-[6px] bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] transition ${
                  isOpen ? "border-l-[4px] border-blue-700" : ""
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left md:px-10"
                >
                  <div>
                    <p className="mb-2 text-[14px] text-[#6b7280]">
                      Question {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-[20px]  leading-snug text-[#10163A] md:text-[23px]">
                      {item.title}
                    </h3>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f3f6fb] text-blue-700">
                    {isOpen ? <Minus size={21} /> : <Plus size={21} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 md:px-10">
                    <p className="max-w-[760px] text-[15px] leading-7 text-[#5d6b7c]">
                      {item.text}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;