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
  CheckCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const topics = [
    {
      title: "Display & Graphics",
      text: "Screen clarity, resolution, display output, and visual behavior.",
      icon: Monitor,
    },
    {
      title: "Audio & Sound",
      text: "Speakers, headphones, microphones, and sound controls.",
      icon: Volume2,
    },
    {
      title: "WiFi & Network",
      text: "WiFi, Ethernet, routers, and wireless communication.",
      icon: Wifi,
    },
    {
      title: "Printer Drivers",
      text: "Printer recognition and print command preparation.",
      icon: Printer,
    },
    {
      title: "USB & Bluetooth",
      text: "Connected accessories, pairing, and device detection.",
      icon: Usb,
    },
    {
      title: "Chipset & System",
      text: "Core communication between system parts and the operating system.",
      icon: Cpu,
    },
  ];

  return (
    <div className="overflow-hidden bg-white font-['Poppins'] text-[#061735]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#071126] px-6 pb-24 pt-36 lg:pb-28 lg:pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(37,99,235,0.35),transparent_35%)]" />
        <div className="absolute -left-32 top-16 h-[360px] w-[360px] rounded-full border-[55px] border-blue-600/25" />
        <div className="absolute right-[-120px] bottom-[-120px] h-[360px] w-[360px] rounded-full bg-blue-600/20" />

        <div className="relative z-10 mx-auto grid max-w-[1300px] grid-cols-1 items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <span className="mb-6 inline-flex items-center rounded-full bg-blue-600/15 px-5 py-2 text-[14px] font-semibold text-blue-300">
              About Nexlear Town
            </span>

            <h1 className="max-w-[720px] text-[40px] font-semibold leading-[1.12] tracking-[-1px] text-white md:text-[58px]">
              Learn Software Drivers in a Clear, Simple Way.
            </h1>

            <p className="mt-7 max-w-[660px] text-[16px] leading-8 text-white/70">
              Nexlear Town is built for people who want to understand how
              computer drivers connect hardware with the operating system,
              without confusing technical wording.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              {["Beginner Friendly", "Driver Topics", "Educational Only"].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[14px] text-white font-medium"
                  >
                    <CheckCircle size={16} className="text-blue-300" />
                    {item}
                  </span>
                )
              )}
            </div>

            <Link
              to="/ask"
              className="mt-10 inline-flex h-[54px] items-center gap-3 bg-blue-600 px-8 text-[15px] font-semibold text-white transition hover:bg-blue-500"
            >
              Learn More
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute left-0 top-12 h-[320px] w-[320px] rounded-full border-[44px] border-blue-600" />

            <div className="relative z-10 rounded-[34px] bg-white/10 p-4 backdrop-blur-sm">
              <img
                src="/about-driver-learning.avif"
                alt="Software driver learning illustration"
                className="h-[470px] w-full max-w-[560px] rounded-[26px] object-cover"
              />
            </div>

            <div className="absolute bottom-[-28px] left-6 z-20 rounded-3xl bg-white px-6 py-5 shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
              <p className="text-[13px] font-medium text-[#525d7a]">
                Learning Focus
              </p>
              <h3 className="mt-1 text-[22px] font-semibold text-[#061735]">
                Driver Basics
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* WHY WE CREATED THIS */}
      <section className="relative overflow-hidden bg-[#f4f8ff] px-6 py-24">
        <div className="mx-auto grid max-w-[1250px] grid-cols-1 items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative">
            <div className="absolute -left-8 top-10 h-[320px] w-[320px] rounded-full border-[42px] border-blue-600" />

            <img
              src="/why-driver-small.avif"
              alt="Driver learning"
              className="relative z-10 h-[450px] w-full max-w-[520px] rounded-[34px] object-cover shadow-[0_26px_70px_rgba(15,23,42,0.12)]"
            />

            <div className="absolute bottom-[-28px] right-4 z-20 rounded-3xl bg-white px-7 py-6 shadow-[0_22px_55px_rgba(15,23,42,0.14)]">
              <h3 className="text-[22px] font-semibold text-[#061735]">
                Education Only
              </h3>
              <p className="mt-2 max-w-[240px] text-[14px] leading-6 text-[#475467]">
                No downloads, repairs, remote support, or installation service
                claims.
              </p>
            </div>
          </div>

          <div>
            <span className="mb-5 inline-flex text-[14px] font-semibold uppercase tracking-wide text-blue-600">
              Why We Created This
            </span>

            <h2 className="mb-6 max-w-[620px] text-[34px] font-semibold leading-[1.2] text-[#061735] md:text-[44px]">
              Driver terms should feel easier to understand.
            </h2>

            <p className="mb-8 max-w-[660px] text-[16px] leading-8 text-[#475467]">
              Many users hear words like graphics driver, chipset driver, USB
              driver, or network driver without knowing what they actually do.
              Nexlear Town explains these ideas with simple examples,
              clear wording, and a learning-first approach.
            </p>

            <div className="space-y-5">
              {[
                {
                  title: "Simple Language",
                  text: "Driver topics are explained in a calm and beginner-friendly style.",
                },
                {
                  title: "Everyday Devices",
                  text: "Learn about display, audio, network, printer, USB, Bluetooth, chipset, and system topics.",
                },
                {
                  title: "Learning First",
                  text: "Every section helps readers build awareness about device communication.",
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[13px] font-semibold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-[18px] font-semibold text-[#061735]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-7 text-[#475467]">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LEARNING PROCESS */}
      <section className="relative overflow-hidden bg-white px-6 py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-16 text-center">
            <span className="mb-4 inline-flex text-[14px] font-semibold uppercase tracking-wide text-blue-600">
              Learning Process
            </span>

            <h2 className="text-[34px] font-semibold leading-[1.2] text-[#061735] md:text-[42px]">
              How Nexlear Town Explains Drivers
            </h2>

            <p className="mx-auto mt-5 max-w-[700px] text-[16px] leading-8 text-[#525d7a]">
              Each topic follows a simple path so readers can understand the
              device, the driver’s role, and the reason it matters in daily
              computer use.
            </p>
          </div>

          <div className="relative mt-20 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-[42px] hidden h-[2px] bg-blue-100 lg:block" />

            {[
              {
                step: "01",
                title: "Identify the device",
                text: "Start with the hardware area, such as display, audio, printer, USB, network, or chipset.",
              },
              {
                step: "02",
                title: "Understand its driver",
                text: "Learn how the driver helps the operating system recognize and communicate with that device.",
              },
              {
                step: "03",
                title: "Read simple examples",
                text: "See beginner-friendly explanations without downloads, support claims, or heavy technical language.",
              },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="relative z-10 mx-auto mb-7 flex h-[86px] w-[86px] items-center justify-center rounded-full bg-white shadow-[0_18px_45px_rgba(37,99,235,0.14)]">
                  <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-blue-600 text-[18px] font-semibold text-white">
                    {item.step}
                  </span>
                </div>

                <div className="rounded-[28px] bg-[#f8fbff] px-8 pb-8 pt-10 transition hover:-translate-y-2 hover:shadow-[0_24px_65px_rgba(15,23,42,0.08)]">
                  <h3 className="mb-4 text-[23px] font-semibold text-[#061735]">
                    {item.title}
                  </h3>

                  <p className="mx-auto max-w-[320px] text-[15px] leading-8 text-[#525d7a]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOPICS */}
      <section className="bg-[#071126] px-6 py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 text-[15px] font-semibold text-blue-400">
                <BookOpen size={17} />
                Driver Topics
              </span>

              <h2 className="max-w-[620px] text-[34px] font-semibold leading-[1.18] text-white md:text-[46px]">
                Learn common driver topics in a simple way.
              </h2>
            </div>

            <p className="text-[16px] leading-8 text-white/65">
              Explore everyday driver categories using clear wording and
              beginner-friendly examples. These topics help explain how screens,
              speakers, printers, USB devices, and network adapters communicate
              with a computer.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group rounded-[24px] border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-blue-500/60 hover:bg-blue-600"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white transition group-hover:bg-white group-hover:text-blue-600">
                    <Icon size={26} />
                  </div>

                  <h3 className="mb-3 text-[20px] font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="text-[14px] leading-7 text-white/60 transition group-hover:text-white/85">
                    {item.text}
                  </p>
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