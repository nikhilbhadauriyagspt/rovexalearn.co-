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
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const values = [
    {
      title: "Built for Easy Reading",
      text: "Driver topics are explained in simple language so beginners can understand the basics without technical pressure.",
      icon: BookOpen,
    },
    {
      title: "Covers Everyday Devices",
      text: "Learn about display, audio, WiFi, printer, USB, Bluetooth, chipset, and other common driver categories.",
      icon: Layers,
    },
    {
      title: "Information Only",
      text: "Swift Club Learn is an educational website. We do not provide downloads, repair work, remote support, or installation services.",
      icon: ShieldCheck,
    },
  ];

  const topics = [
    {
      title: "Display & Graphics",
      text: "Understand how graphics drivers support resolution, screen clarity, display output, and visual performance.",
      icon: Monitor,
    },
    {
      title: "Audio & Sound",
      text: "Learn how sound drivers help speakers, headphones, microphones, and volume controls work properly.",
      icon: Volume2,
    },
    {
      title: "WiFi & Network",
      text: "Explore how network drivers help computers connect with WiFi, routers, Ethernet, and wireless devices.",
      icon: Wifi,
    },
    {
      title: "Printer Drivers",
      text: "Read how printer drivers help your computer recognize printers and prepare print commands.",
      icon: Printer,
    },
    {
      title: "USB & Bluetooth",
      text: "Learn how connection drivers support wired devices, wireless pairing, and everyday device detection.",
      icon: Usb,
    },
    {
      title: "Chipset & System",
      text: "Understand core driver topics that help internal computer parts communicate with the operating system.",
      icon: Cpu,
    },
  ];

  return (
    <div className="overflow-hidden bg-white font-['Poppins'] text-[#10163A]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#f3f7ff] px-6 py-24 lg:py-28">
        <div className="absolute -left-28 top-20 h-72 w-72 rounded-full bg-blue-100 blur-2xl" />
        <div className="absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-sky-100 blur-2xl" />

        <div className="relative z-10 mx-auto grid max-w-[1750px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[14px] font-medium text-blue-700 shadow-sm">
              About Swift Club Learn
            </span>

            <h1 className="max-w-[720px] text-[35px] leading-[1.08] tracking-[-1px] text-[#10163A] md:text-[50px]">
              A Clear Place to Learn About Software Drivers.
            </h1>

            <p className="mt-6 max-w-[650px] text-[17px] leading-8 text-[#526070]">
              Swift Club Learn helps everyday users understand how software drivers
              connect computers with hardware. Our content keeps driver learning
              simple, calm, and easy to follow.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {["Display", "Audio", "Network", "Printer", "USB",].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-blue-100 bg-white px-5 py-2 text-[14px] text-[#26364a] shadow-sm"
                  >
                    {item} Learning
                  </span>
                )
              )}
            </div>

            <div className="mt-10">
              <Link
                to="/ask"
                className="inline-flex items-center gap-3 rounded-full bg-blue-700 px-8 py-4 text-[15px] font-semibold text-white shadow-[0_18px_35px_rgba(37,99,235,0.25)] transition hover:-translate-y-1 hover:bg-blue-800"
              >
Learn More                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto min-h-[560px] w-full max-w-[650px]">
            <div className="absolute right-0 top-0 h-[470px] w-[78%] rounded-[34px] bg-blue-700" />

            <div className="absolute left-0 top-16 z-10 h-[390px] w-[72%] overflow-hidden rounded-[34px] border-[10px] border-white shadow-[0_30px_70px_rgba(15,23,42,0.18)]">
              <img
                src="/why-driver-man.avif"
                alt="Learning about software drivers"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-8 right-5 z-20 w-[330px] rounded-[26px] bg-white p-6 shadow-[0_25px_60px_rgba(15,23,42,0.16)]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                <BookOpen size={22} />
              </div>
              <h3 className="text-[20px] leading-snug text-[#10163A]">
                Learn the role of drivers before changing device settings.
              </h3>
              <p className="mt-3 text-[14px] leading-6 text-[#5d6b7c]">
                Simple driver education for common computer hardware topics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO / PURPOSE */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-[1750px] grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[30px] bg-[#10163A] p-9 text-white md:p-12">
            <p className="mb-4 text-[14px] font-semibold uppercase tracking-wide text-blue-200">
              Why this site exists
            </p>

            <h2 className="mb-6 text-[34px] leading-[1.18] md:text-[44px]">
              Driver terms should not feel difficult to understand.
            </h2>

            <p className="text-[16px] leading-8 text-white/75">
              Many users hear words like graphics driver, chipset driver, or
              network driver without knowing what they actually do. Swift Club Learn was
              created to explain these topics in a more human and readable way.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-[28px] border border-blue-100 bg-[#f3f7ff] p-7 transition hover:-translate-y-2 hover:bg-white hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
                >
                  <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-white">
                    <Icon size={26} />
                  </div>

                  <h3 className="mb-4 text-[21px] leading-snug text-[#10163A]">
                    {item.title}
                  </h3>

                  <p className="text-[15px] leading-7 text-[#5d6b7c]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING FLOW */}
      <section className="bg-[#f3f7ff] px-6 py-24">
        <div className="mx-auto max-w-[1750px]">
          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-4 text-[14px] font-semibold uppercase tracking-wide text-blue-700">
                How Swift Club Learn explains drivers
              </p>

              <h2 className="max-w-[720px] text-[36px] leading-[1.15] text-[#10163A] md:text-[46px]">
                Simple learning steps for common driver topics.
              </h2>
            </div>

            <p className="max-w-[520px] text-[16px] leading-8 text-[#5d6b7c]">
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
                title: "Read common examples",
                text: "Explore simple everyday examples without service claims, downloads, or technical confusion.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-[28px] bg-white p-8 shadow-[0_16px_45px_rgba(15,23,42,0.06)]"
              >
                <span className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[16px] font-semibold text-blue-700">
                  {item.step}
                </span>

                <h3 className="mb-4 text-[24px] leading-snug text-[#10163A]">
                  {item.title}
                </h3>

                <p className="text-[15px] leading-7 text-[#5d6b7c]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOPICS */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-[1750px]">
          <div className="mb-14 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-2 text-[14px] font-medium text-blue-700">
              <BookOpen size={16} />
              Driver Topics
            </span>

            <h2 className="text-[34px] leading-tight text-[#10163A] md:text-[44px]">
              Topics You Can Learn on Swift Club Learn
            </h2>

            <p className="mx-auto mt-4 max-w-[680px] text-[16px] leading-7 text-[#5f6b7a]">
              A clean overview of common driver categories explained for normal
              computer users.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {topics.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group flex min-h-[210px] gap-6 rounded-[28px] border border-blue-100 bg-white p-7 shadow-[0_14px_40px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-2 hover:bg-blue-700"
                >
                  <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition group-hover:bg-white">
                    <Icon size={30} />
                  </div>

                  <div>
                    <h3 className="mb-3 text-[22px] leading-snug text-[#10163A] transition group-hover:text-white">
                      {item.title}
                    </h3>

                    <p className="text-[15px] leading-7 text-[#5d6b7c] transition group-hover:text-white/85">
                      {item.text}
                    </p>
                  </div>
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