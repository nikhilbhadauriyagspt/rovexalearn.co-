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
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const values = [
    {
      title: "Easy to Read",
      text: "Driver topics are explained in simple words, so users can understand the basics without technical confusion.",
      icon: BookOpen,
    },
    {
      title: "Common Device Topics",
      text: "Learn about display, audio, WiFi, printer, USB, Bluetooth, chipset, and other everyday driver categories.",
      icon: Layers,
    },
    {
      title: "Educational Only",
      text: "Civic Bright Branch shares learning content only. We do not offer downloads, repairs, remote support, or installation services.",
      icon: ShieldCheck,
    },
  ];

  const topics = [
    {
      title: "Display & Graphics",
      text: "Understand how graphics drivers support screen clarity, resolution, display output, and visual behavior.",
      icon: Monitor,
    },
    {
      title: "Audio & Sound",
      text: "Learn how sound drivers help speakers, headphones, microphones, and volume controls work properly.",
      icon: Volume2,
    },
    {
      title: "WiFi & Network",
      text: "Explore how network drivers help computers communicate with WiFi, routers, Ethernet, and wireless devices.",
      icon: Wifi,
    },
    {
      title: "Printer Drivers",
      text: "Read how printer drivers help your computer recognize printers and prepare print commands.",
      icon: Printer,
    },
    {
      title: "USB & Bluetooth",
      text: "Learn how connection drivers support wired devices, wireless pairing, and device detection.",
      icon: Usb,
    },
    {
      title: "Chipset & System",
      text: "Understand core driver topics that help internal computer parts communicate with the operating system.",
      icon: Cpu,
    },
  ];

  return (
    <div className="overflow-hidden bg-white font-['Poppins'] text-[#061735]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#5B2BE0] px-6 py-28 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4d5ef6] via-[#2b4ce0] to-[#2023d2]" />
        <div className="absolute -left-44 -top-52 h-[620px] w-[620px] rounded-full bg-white/5" />
        <div className="absolute left-[30%] top-[-280px] h-[620px] w-[620px] rounded-full bg-white/5" />
        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_42%,rgba(0,0,0,0.08)_42%,rgba(0,0,0,0.03)_100%)]" />

        <div className="relative z-10 mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-[14px] font-semibold text-cyan-300">
              About Civic Bright Branch
            </span>

            <h1 className="max-w-[720px] text-[38px] font-semibold leading-[1.12] tracking-[-1px] text-white md:text-[40px]">
              A Clear Place to Learn About Software Drivers.
            </h1>

            <p className="mt-7 max-w-[650px] text-[17px] leading-8 text-white/70">
              Civic Bright Branch helps everyday users understand how software
              drivers connect computers with hardware. Our content keeps driver
              learning simple, calm, and easy to follow.
            </p>



            <Link
              to="/ask"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-cyan-400 px-8 py-4 text-[15px] font-semibold text-white transition hover:-translate-y-1 hover:bg-cyan-300"
            >
              Learn More
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <img
              src="/about-driver-learning.avif"
              alt="Software driver learning illustration"
              className="w-full max-w-[620px] object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-[1250px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 max-w-[560px] text-[34px] font-semibold leading-[1.2] text-[#061735] md:text-[42px]">
              Driver terms should feel easier to understand.
            </h2>

            <p className="mb-6 max-w-[620px] text-[16px] leading-8 text-[#687395]">
              Many users hear words like graphics driver, chipset driver, USB
              driver, or network driver without knowing what they actually do.
              Civic Bright Branch explains these ideas in a simple and readable
              format.
            </p>

            <p className="max-w-[620px] text-[16px] leading-8 text-[#687395]">
              The goal is to help users build basic knowledge about how devices
              communicate with a computer through driver software.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex gap-5 rounded-[22px] bg-[#f5f8ff] p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(15,23,42,0.08)]"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-700 text-white">
                    <Icon size={25} />
                  </div>

                  <div>
                    <h3 className="mb-2 text-[21px] font-semibold text-[#061735]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-7 text-[#687395]">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING FLOW */}
      <section className="bg-[#f4f4f6] px-6 py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-16 text-center">
            <h2 className="text-[34px] font-semibold leading-[1.2] text-[#061735] md:text-[42px]">
              How Civic Bright Branch Explains Drivers
            </h2>

            <p className="mx-auto mt-5 max-w-[680px] text-[16px] leading-8 text-[#747da0]">
              Each topic is written to help users understand what a driver does,
              where it is commonly used, and why it matters for daily computer
              use.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              {
                step: "01",
                title: "Understand the device",
                text: "Start with the hardware type, such as display, sound, printer, USB, or network connection.",
              },
              {
                step: "02",
                title: "Learn the driver role",
                text: "See how the driver helps the operating system communicate with that device.",
              },
              {
                step: "03",
                title: "Read simple examples",
                text: "Explore everyday examples without service claims, downloads, or technical confusion.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-[28px] bg-white p-8 shadow-[0_16px_45px_rgba(15,23,42,0.06)]"
              >
                <span className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-full bg-cyan-50 text-[16px] font-semibold text-cyan-500">
                  {item.step}
                </span>

                <h3 className="mb-4 text-[24px] font-semibold leading-snug text-[#061735]">
                  {item.title}
                </h3>

                <p className="text-[15px] leading-7 text-[#747da0]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* TOPICS */}
      <section className="bg-white px-6 py-24 font-['Poppins']">
        <div className="mx-auto max-w-[1250px]">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">

            {/* Left Heading */}
            <div>
              <span className="mb-4 inline-flex items-center gap-2 text-[15px] font-semibold text-cyan-500">
                <BookOpen size={17} />
                Driver Topics
              </span>

              <h2 className="max-w-[560px] text-[38px] font-semibold leading-[1.18] text-[#061735] md:text-[50px]">
                Learn common driver topics in a simple way.
              </h2>
            </div>

            {/* Right Text */}
            <div>
              <p className="text-[17px] leading-9 text-[#747da0]">
                Civic Bright Branch explains everyday driver categories using clear
                wording and beginner-friendly examples. You can explore how different
                drivers help your computer communicate with hardware such as screens,
                speakers, printers, USB devices, and network adapters.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-white px-6 py-5 shadow-[0_14px_40px_rgba(15,23,42,0.08)]">
                  <h3 className="text-[18px] font-semibold text-[#061735]">
                    Simple Learning
                  </h3>
                  <p className="mt-1 text-[14px] text-[#747da0]">
                    Clear driver explanations
                  </p>
                </div>

                <div className="rounded-xl bg-white px-6 py-5 shadow-[0_14px_40px_rgba(15,23,42,0.08)]">
                  <h3 className="text-[18px] font-semibold text-[#061735]">
                    Device Basics
                  </h3>
                  <p className="mt-1 text-[14px] text-[#747da0]">
                    Hardware communication
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Icon Circles */}
          <div className="mt-20 grid grid-cols-2 gap-10 md:grid-cols-3 lg:grid-cols-6">
            {topics.map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={index} className="text-center">
                  <div className="mx-auto mb-5 flex h-[150px] w-[150px] items-center justify-center rounded-full border-[3px] border-cyan-400/80 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
                    <div className="flex h-[118px] w-[118px] items-center justify-center rounded-full bg-[#f4fbff] text-cyan-500">
                      <Icon size={52} strokeWidth={1.6} />
                    </div>
                  </div>

                  <h3 className="text-[17px] font-semibold leading-snug text-[#061735]">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;