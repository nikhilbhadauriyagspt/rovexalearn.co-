import {
  ArrowRight,
  BookOpen,
  Cpu,
  Monitor,
  Wifi,
  Printer,
  Volume2,
  Usb,
  CheckCircle,
  AlertCircle,
  Lightbulb,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const problems = [
    {
      title: "Screen or Display Confusion",
      problem: "Users may see terms like resolution, refresh rate, or display output without knowing what they mean.",
      solution: "We explain how display and graphics drivers help the system understand screen behavior.",
      icon: Monitor,
    },
    {
      title: "Sound Device Basics",
      problem: "Speakers, headphones, or microphones can feel confusing when audio driver terms appear.",
      solution: "We explain audio driver topics in simple words, focused only on learning.",
      icon: Volume2,
    },
    {
      title: "WiFi and Network Topics",
      problem: "Network driver names can be unclear for WiFi, Ethernet, Bluetooth, and connection behavior.",
      solution: "We describe how network drivers help devices communicate with a computer.",
      icon: Wifi,
    },
    {
      title: "Printer Communication",
      problem: "Printer driver wording can be difficult for beginners to understand.",
      solution: "We explain how printer drivers help computers recognize printers and prepare print instructions.",
      icon: Printer,
    },
    {
      title: "USB Device Detection",
      problem: "USB driver topics often include ports, accessories, controllers, and connected devices.",
      solution: "We make these topics easier to read with clear examples and simple explanations.",
      icon: Usb,
    },
    {
      title: "Chipset and System Drivers",
      problem: "Chipset drivers sound technical because they relate to core system communication.",
      solution: "We break down chipset driver concepts into beginner-friendly learning points.",
      icon: Cpu,
    },
  ];

  const learningSteps = [
    {
      step: "01",
      title: "Start With the Problem",
      text: "Each guide begins with a common driver-related topic that everyday users may notice or read about.",
    },
    {
      step: "02",
      title: "Understand the Driver Role",
      text: "We explain what the driver does between the operating system and the hardware device.",
    },
    {
      step: "03",
      title: "Read the Simple Explanation",
      text: "The information stays educational, easy to understand, and free from confusing technical language.",
    },
  ];

  return (
    <div className="overflow-hidden bg-white font-['Poppins'] text-[#061735]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-white px-6 pb-24 pt-[150px] lg:pb-28 lg:pt-[170px]">
       

        <div className="relative z-10 mx-auto max-w-[1250px] text-center">
          <span className="mb-6 inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-wide text-blue-600">
            <BookOpen size={16} />
            About Rovexa Learn
          </span>

          <h1 className="mx-auto max-w-[880px] text-[35px]  leading-[1.1] tracking-[-1.5px] text-[#08104d] md:text-[50px]">
            Software Driver Learning With{" "}
            <span className="text-blue-600">Problems and Simple Answers</span>
          </h1>

          <p className="mx-auto mt-7 max-w-[760px] text-[16px] leading-8 text-[#5b6785]">
            Rovexa Learn helps everyday users understand software driver topics
            through clear educational explanations. The content focuses on what
            drivers do, why they matter, and how different devices communicate
            with a computer.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            {["Educational Only", "Beginner Friendly", "No Technical Confusion"].map(
              (item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 border border-blue-100 bg-white px-5 py-3 text-[14px] font-semibold text-[#17213a] shadow-[0_14px_35px_rgba(15,23,42,0.05)]"
                >
                  <CheckCircle size={16} className="text-blue-600" />
                  {item}
                </span>
              )
            )}
          </div>

          <Link
            to="/ask"
            className="mt-10 inline-flex h-[56px] items-center gap-3 bg-blue-600 px-9 text-[14px]  uppercase text-white transition hover:bg-blue-700"
          >
            Learn More
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* PROBLEMS + SOLUTIONS */}
      <section className="relative overflow-hidden bg-[#f8fbff] px-6 py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-16 text-center">
            <span className="mb-4 inline-flex text-[14px] font-semibold uppercase tracking-wide text-blue-600">
              Driver Learning Problems
            </span>

            <h2 className="mx-auto max-w-[780px] text-[34px]  leading-[1.18] text-[#08104d] md:text-[40px]">
              Common Driver Topics Explained With Simple Solutions
            </h2>

            <p className="mx-auto mt-5 max-w-[740px] text-[16px] leading-8 text-[#5b6785]">
              These cards explain common driver learning problems and the simple
              educational idea behind each topic.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {problems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group border border-[#e8eefb] bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_28px_70px_rgba(37,99,235,0.12)]"
                >
                  <div className="mb-7 flex h-[74px] w-[74px] items-center justify-center bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={34} strokeWidth={1.7} />
                  </div>

                  <h3 className="mb-5 text-[22px]  text-[#08104d]">
                    {item.title}
                  </h3>

                  <div className="space-y-5">
                    <div>
                      <p className="mb-2 flex items-center gap-2 text-[13px]  uppercase tracking-[0.18em] text-red-500">
                        <AlertCircle size={15} />
                        Problem
                      </p>
                      <p className="text-[15px] leading-8 text-[#5b6785]">
                        {item.problem}
                      </p>
                    </div>

                    <div>
                      <p className="mb-2 flex items-center gap-2 text-[13px]  uppercase tracking-[0.18em] text-blue-600">
                        <Lightbulb size={15} />
                        Simple Explanation
                      </p>
                      <p className="text-[15px] leading-8 text-[#5b6785]">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* DEVICE TOPIC GUIDE */}
      <section className="relative overflow-hidden bg-white px-6 py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-14">
            <span className="mb-4 inline-flex text-[14px] font-semibold uppercase tracking-wide text-blue-600">
              Device Topic Guide
            </span>

            <h2 className="max-w-[760px] text-[34px] leading-[1.18] text-[#08104d] md:text-[40px]">
              Different Devices Need Different Driver Knowledge
            </h2>

            <p className="mt-5 max-w-[760px] text-[16px] leading-8 text-[#5b6785]">
              Each device category has its own driver role. Rovexa Learn explains
              these differences in a simple educational format.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {[
              {
                title: "Display and Monitor Topics",
                text: "Learn how graphics and monitor drivers relate to screen size, color output, refresh behavior, and visual clarity.",
              },
              {
                title: "Sound and Audio Topics",
                text: "Understand how audio drivers help computers communicate with speakers, headphones, microphones, and sound controls.",
              },
              {
                title: "Wireless and Network Topics",
                text: "Read about WiFi, Ethernet, and Bluetooth driver concepts in easy language for everyday learning.",
              },
              {
                title: "Printer and USB Topics",
                text: "Explore how printer and USB drivers help computers recognize connected devices and exchange instructions.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="border border-[#e8eefb] bg-[#f8fbff] p-8 transition hover:border-blue-200 hover:bg-white hover:shadow-[0_20px_55px_rgba(37,99,235,0.10)]"
              >
                <span className="mb-5 flex h-12 w-12 items-center justify-center bg-blue-600 text-[18px]  text-white">
                  {index + 1}
                </span>

                <h3 className="mb-3 text-[23px]  text-[#08104d]">
                  {item.title}
                </h3>

                <p className="text-[15px] leading-8 text-[#5b6785]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING BENEFITS */}
      <section className="relative overflow-hidden bg-[#f8fbff] px-6 py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-14 text-center">
            <span className="mb-4 inline-flex text-[14px] font-semibold uppercase tracking-wide text-blue-600">
              Learning Benefits
            </span>

            <h2 className="mx-auto max-w-[760px] text-[34px]  leading-[1.18] text-[#08104d] md:text-[40px]">
              What Readers Can Understand From These Guides
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              "What a software driver means in basic computer language.",
              "Why hardware devices need drivers to communicate properly.",
              "How different driver categories support everyday device behavior.",
              "Why display, audio, printer, USB, and network drivers have different roles.",
              "How to read driver-related terms without confusion.",
              "How computer hardware and the operating system exchange instructions.",
            ].map((item, index) => (
              <div
                key={index}
                className="border border-[#e8eefb] bg-white p-7 shadow-[0_14px_40px_rgba(15,23,42,0.04)]"
              >
                <span className="mb-5 block text-[38px] font-black text-blue-100">
                  0{index + 1}
                </span>

                <p className="text-[16px] font-semibold leading-8 text-[#08104d]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METHOD */}
      <section className="relative overflow-hidden bg-white px-6 py-24">
        <div className="mx-auto grid max-w-[1250px] grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="mb-5 inline-flex text-[14px] font-semibold uppercase tracking-wide text-blue-600">
              Learning Method
            </span>

            <h2 className="max-w-[560px] text-[34px]  leading-[1.15] text-[#08104d] md:text-[40px]">
              How We Make Driver Topics Easier
            </h2>

            <p className="mt-6 max-w-[560px] text-[16px] leading-8 text-[#5b6785]">
              The goal is to keep driver education simple, structured, and easy
              to read for beginners.
            </p>
          </div>

          <div className="grid gap-5">
            {learningSteps.map((item) => (
              <div
                key={item.step}
                className="grid gap-5 border border-[#e8eefb] bg-white p-7 shadow-[0_14px_40px_rgba(15,23,42,0.04)] md:grid-cols-[90px_1fr]"
              >
                <span className="flex h-[70px] w-[70px] items-center justify-center bg-blue-600 text-[20px]  text-white">
                  {item.step}
                </span>

                <div>
                  <h3 className="mb-2 text-[23px]  text-[#08104d]">
                    {item.title}
                  </h3>

                  <p className="text-[15px] leading-8 text-[#5b6785]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAFE NOTE */}
      <section className="bg-blue-600 px-6 py-14 text-white">
        <div className="mx-auto flex max-w-[1250px] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
           
            <h2 className="mt-3 max-w-[860px] text-[20px]  leading-snug md:text-[25px]">
              Rovexa Learn explains driver concepts for learning purposes only.
            </h2>
          </div>

          <Link
            to="/ask"
            className="inline-flex h-[54px] shrink-0 items-center gap-3 bg-white px-8 text-[14px]  uppercase text-blue-600 transition hover:bg-blue-50"
          >
            Read More
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;