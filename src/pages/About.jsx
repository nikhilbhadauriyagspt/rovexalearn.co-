import {
  ArrowRight,
  BookOpen,
  Cpu,
  Monitor,
  Wifi,
  Printer,
  Volume2,
  Usb,
  ShieldCheck,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const cards = [
    {
      title: "Why We Started",
      text: "Nexevonix was created to make software driver learning simple for everyday computer users.",
      icon: BookOpen,
    },
    {
      title: "What We Explain",
      text: "We explain display, audio, WiFi, printer, USB, storage, and system driver topics in easy words.",
      icon: Layers,
    },
    {
      title: "Educational Only",
      text: "Our content is only for learning. We do not offer downloads, repairs, remote help, or installation services.",
      icon: ShieldCheck,
    },
  ];

  const topics = [
    {
      title: "Display & Graphics",
      text: "Learn how graphics drivers support screen resolution, visuals, and display behavior.",
      icon: Monitor,
    },
    {
      title: "Audio & Sound",
      text: "Understand how audio drivers help speakers, headphones, and microphones work.",
      icon: Volume2,
    },
    {
      title: "WiFi & Network",
      text: "Explore how network drivers help your computer connect with internet and routers.",
      icon: Wifi,
    },
    {
      title: "Printer Drivers",
      text: "Know how printer drivers help your system recognize printers and print commands.",
      icon: Printer,
    },
    {
      title: "USB & Bluetooth",
      text: "Learn how connection drivers support wired and wireless devices.",
      icon: Usb,
    },
    {
      title: "Chipset & System",
      text: "Read about core drivers that help parts of your computer communicate properly.",
      icon: Cpu,
    },
  ];

  return (
    <div className="overflow-hidden bg-white font-['Poppins'] text-[#10163A]">
      {/* HERO */}
      <section className="relative overflow-hidden h-[800px] bg-[#CDEFF4] px-6 py-24 font-['Poppins']">
        <div className="absolute left-[-90px] top-[45%] h-48 w-48 rounded-full bg-[#5ac6c4]/60" />
        <div className="absolute right-[-70px] top-[35%] h-36 w-36 rounded-full border-[8px] border-blue-500/30" />
        <div className="absolute left-[8%] top-[18%] h-10 w-10 rounded-full bg-pink-400/80" />

        <div className="relative z-10 mx-auto max-w-[1050px] text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-2 text-[14px] font-medium text-blue-700 shadow-sm">
            <BookOpen size={17} />
            About Nexevonix
          </span>

          <h1 className="mx-auto max-w-[900px] text-[40px]  leading-[1.1] tracking-[-1px] text-[#10163A] md:text-[62px]">
            Driver Learning Made <br />
            Simple for Everyday Users
          </h1>

          <p className="mx-auto mt-6 max-w-[760px] text-[16px] leading-8 text-[#33415f] md:text-[18px]">
            Nexevonix explains software driver topics in clear, simple language.
            Learn how display, audio, WiFi, printer, USB, Bluetooth, and system
            drivers help your computer work with hardware.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {["Display", "Audio", "WiFi", "Printer", "USB", "Bluetooth"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/85 px-5 py-2 text-[14px] font-medium text-[#17213f] shadow-sm"
                >
                  {item} Drivers
                </span>
              )
            )}
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/ask"
              className="inline-flex items-center gap-3 rounded-md bg-blue-700 px-8 py-4 text-[15px] font-semibold text-white shadow-[0_18px_35px_rgba(37,99,235,0.25)] transition hover:-translate-y-1 hover:bg-blue-800"
            >
              Learn More
              <ArrowRight size={18} />
            </Link>

           
          </div>
        </div>
      </section>
      {/* WHY STARTED */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-[1450px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="relative mx-auto min-h-[520px] w-full max-w-[620px]">
           

            <div className="absolute left-[12%] top-0 h-[430px] w-[380px] overflow-hidden rounded-md shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
              <img
                src="/why-driver-man.avif"
                alt="Why driver learning matters"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-[20px] left-[2%] z-20 w-[300px] rounded-md bg-blue-700 p-8 text-white shadow-[0_25px_55px_rgba(37,99,235,0.28)]">
              <span className="mb-5 inline-block rounded-full bg-white/20 px-5 py-2 text-[13px]">
                Why We Started
              </span>

              <h3 className="mb-4 text-[32px] font-bold leading-[1.15]">
                Learn Before You Update
              </h3>

              <p className="text-[15px] leading-7 text-white/85">
                Understand what drivers do before changing device settings.
              </p>
            </div>
          </div>

          <div className="max-w-[660px]">
            <h2 className="mb-5 text-[38px]  leading-[1.14] tracking-[-1px] md:text-[45px]">
              Helping Users <br />
              Understand Drivers <br />
              <span className="text-blue-700">Without Confusion.</span>
            </h2>

            <p className="mb-8 text-[16px] leading-8 text-[#5b6474]">
              Many people use computers every day, but driver topics often feel
              too technical. Nexevonix explains the basics in a clear and
              friendly way so users can understand how hardware and software work
              together.
            </p>

            <div className="space-y-4">
              {[
                "Clear explanations for common driver topics.",
                "Simple learning for display, audio, network, printer, and USB drivers.",
                "Educational content only, written for beginner understanding.",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-1 shrink-0 text-green-600"
                  />
                  <p className="text-[16px] font-medium leading-7 text-[#10163A]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TOPICS */}
      <section className="bg-[#f3f6fb] px-6 py-24">
        <div className="mx-auto max-w-[1450px]">
          <div className="mb-12 text-center">
            <h2 className="text-[34px]  leading-tight md:text-[42px]">
              Explore Driver Learning Topics
            </h2>
            <p className="mx-auto mt-3 max-w-[650px] text-[16px] leading-7 text-[#5f6b7a]">
              Simple educational topics to understand common software drivers in
              a clean and easy way.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {topics.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex gap-5 rounded-[10px] bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.07)]"
                >
                  <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[16px] bg-blue-700 text-white">
                    <Icon size={27} />
                  </div>

                  <div>
                    <h3 className="mb-2 text-[20px] ">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-7 text-[#5d6b7c]">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto mb-14 max-w-[900px] text-center">
          <h2 className="text-[34px]  leading-tight md:text-[42px]">
            Clear Driver Education,{" "}
            <span className="text-blue-700">Made for Everyone</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[650px] text-[16px] leading-7 text-[#5f6b7a]">
            Our goal is to make driver knowledge easier to read, easier to
            understand, and useful for everyday computer users.
          </p>
        </div>

        <div className="mx-auto grid max-w-[1250px] grid-cols-1 gap-7 md:grid-cols-3">
          {cards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-[8px] bg-blue-700 px-8 py-9 text-white shadow-[0_28px_55px_rgba(37,99,235,0.22)]"
              >
                <div className="mb-10 text-white">
                  <Icon size={38} />
                </div>

                <h3 className="mb-4 text-[22px]  leading-snug">
                  {item.title}
                </h3>

                <p className="text-[15px] leading-7 text-white/85">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>


    </div>
  );
};

export default About;