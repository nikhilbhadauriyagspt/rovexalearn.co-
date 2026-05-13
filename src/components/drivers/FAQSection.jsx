import React from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = React.useState(0);

  const faqs = [
    {
      title: "What does Nexlear Town explain about drivers?",
      text: "Nexlear Town explains software driver topics in simple words, including how drivers help a computer work with hardware like display, sound, network, printer, USB, and Bluetooth devices.",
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
    <section className="relative w-full overflow-hidden bg-[#f4f8ff] px-6 py-24 font-['Poppins'] lg:py-28">
      <div className="absolute -left-24 top-20 h-[260px] w-[260px] rounded-full bg-blue-100" />
      <div className="absolute -right-24 bottom-10 h-[320px] w-[320px] rounded-full bg-cyan-100/70" />

      <div className="relative z-10 mx-auto grid max-w-[1250px] grid-cols-1 items-stretch gap-14 lg:grid-cols-2">
        {/* LEFT */}
        <div className="flex flex-col h-full rounded-[34px] bg-white p-8 shadow-[0_24px_70px_rgba(15,23,42,0.07)] md:p-10">
          <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-[24px] bg-blue-600 text-white">
            <HelpCircle size={38} />
          </div>

          <p className="mb-4 text-[14px] font-semibold uppercase tracking-wide text-blue-600">
            Common Questions
          </p>

          <h2 className="mb-6 max-w-[470px] text-[34px] font-semibold leading-[1.18] text-[#061735] md:text-[44px]">
            Frequently Asked Questions
          </h2>

          <p className="mb-10 max-w-[480px] text-[16px] leading-8 text-[#525d7a]">
            Simple answers about driver learning, device communication, and
            common software driver topics explained in an easy format.
          </p>

          <div className="grid grid-cols-2 gap-3">
            {[
              "Driver Basics",
              "Software Bridge",
              "Educational Only",
              "Easy Language",
              "Device Behavior",
              "Device Learning",
            ].map((tag, i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-xl bg-[#f4f8ff] px-4 py-3 text-[13px] font-semibold text-[#061735] border border-blue-50"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT FAQ */}
        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-[22px] border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-blue-200 shadow-[0_22px_55px_rgba(37,99,235,0.12)]"
                    : "border-slate-100 shadow-[0_12px_35px_rgba(15,23,42,0.04)]"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left md:px-8"
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold transition ${
                        isOpen
                          ? "bg-blue-600 text-white"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="text-[18px] font-semibold leading-snug text-[#061735] md:text-[20px]">
                      {item.title}
                    </h3>
                  </span>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
                      isOpen
                        ? "bg-blue-600 text-white"
                        : "bg-[#f3f6fb] text-blue-600"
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
                    <div className="border-t border-slate-100 px-6 pb-7 pt-5 md:px-8">
                      <p className="max-w-[780px] text-[15px] leading-8 text-[#525d7a]">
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