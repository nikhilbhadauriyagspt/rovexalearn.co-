import React from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = React.useState(0);

  const faqs = [
    {
      title: "What does Swift Club Learn explain about drivers?",
      text: "Swift Club Learn explains software driver topics in simple words, including how drivers help a computer work with hardware like display, sound, network, printer, USB, and Bluetooth devices.",
    },
    {
      title: "Is this website for driver learning only?",
      text: "Yes. The content is created for educational reading only. It helps users understand driver basics without presenting services, support claims, or repair promises.",
    },
    {
      title: "Which driver topics can I read about here?",
      text: "You can explore common topics such as graphics drivers, audio drivers, WiFi and network drivers, printer drivers, USB drivers, Bluetooth drivers, chipset drivers, monitor drivers, and storage drivers.",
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
    <section className="relative w-full overflow-hidden bg-[#f3f7ff] px-6 py-24 font-['Poppins']">
      <div className="absolute -left-32 top-20 h-[300px] w-[300px] rounded-full bg-blue-100 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-[340px] w-[340px] rounded-full bg-sky-100 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <div className="mb-14 text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[14px] font-semibold uppercase tracking-wide text-blue-700 shadow-sm">
            <HelpCircle size={16} />
            Driver FAQ
          </p>

          <h2 className="text-[25px] leading-tight text-[#10163A] md:text-[30px]">
            Simple Questions About{" "}
            <span className="text-blue-700">Software Drivers</span>
          </h2>

          <p className="mx-auto mt-4 max-w-[680px] text-[16px] leading-7 text-[#5f6b7a]">
            Clear answers for users who want to understand driver basics,
            device communication, and common computer driver topics.
          </p>
        </div>

        <div className="mx-auto max-w-[980px] space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-[18px] border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-blue-200 shadow-[0_20px_50px_rgba(37,99,235,0.14)]"
                    : "border-white shadow-[0_14px_35px_rgba(15,23,42,0.06)]"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left md:px-8"
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[14px] font-semibold ${
                        isOpen
                          ? "bg-blue-700 text-white"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="pt-2 text-[19px] leading-snug text-[#10163A] md:text-[22px]">
                      {item.title}
                    </h3>
                  </div>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
                      isOpen
                        ? "bg-blue-700 text-white"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {isOpen ? <Minus size={21} /> : <Plus size={21} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-7 md:px-8">
                    <p className="ml-0 max-w-[780px] text-[15px] leading-7 text-[#5d6b7c] md:ml-16">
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