import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const DriverPageLayout = ({
  title,
  description,
  icon: MainIcon,
  image,
  benefits,
  whyItMatters,
  commonSigns,
  whatItHelpsWith,
}) => {
  return (
    <div className="overflow-hidden bg-white font-['Poppins'] text-[#10163A]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#eef7ff] px-6 py-16">
        <div className="absolute -left-28 top-0 h-[280px] w-[280px] rounded-full bg-blue-100 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-[300px] w-[300px] rounded-full bg-sky-100 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-[1350px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-[12px] font-medium text-blue-700 shadow-sm">
              Driver Learning Topic
            </span>

            <h1 className="max-w-[660px] text-[34px] leading-[1.08] tracking-[-1px] text-[#10163A] md:text-[54px]">
              Learn About <br />
              <span className="text-blue-700">{title}</span>
            </h1>

            <p className="mt-5 max-w-[600px] text-[15px] leading-7 text-[#566476]">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {[
                "Easy Reading",
                "Hardware Basics",
                "Simple Explanations",
                "Driver Knowledge",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-blue-100 bg-white px-4 py-2 text-[12px] text-[#26364a] shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/ask"
                className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 text-[13px] font-semibold text-white shadow-[0_14px_32px_rgba(37,99,235,0.25)] transition hover:-translate-y-1 hover:bg-blue-800"
              >
                Learn More
                <ArrowRight size={16} />
              </Link>

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-3 text-[13px] text-[#4d5d70] shadow-sm">
                <ShieldCheck size={16} className="text-blue-700" />
                Educational Content Only
              </div>
            </div>
          </div>

          <div className="relative mx-auto min-h-[470px] w-full max-w-[560px]">
            <div className="absolute right-0 top-0 h-[390px] w-[80%] rounded-[30px] bg-blue-700" />

            <div className="absolute left-0 top-12 z-10 h-[320px] w-[72%] overflow-hidden rounded-[28px] border-[9px] border-white shadow-[0_25px_60px_rgba(15,23,42,0.16)]">
              <img
                src={image}
                alt={title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-[45px] right-[10px] z-20 w-[285px] rounded-[24px] bg-white p-5 shadow-[0_20px_55px_rgba(15,23,42,0.13)]">
              <div className="mb-4 flex h-[48px] w-[48px] items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <MainIcon size={22} />
              </div>

              <h3 className="text-[18px] leading-snug text-[#10163A]">
                Simple explanations for everyday computer users.
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-[#5d6b7c]">
                Learn how drivers connect hardware and operating systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE BLOCKS */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-[1350px]">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-[12px] font-medium text-blue-700">
              <BookOpen size={14} />
              Learning Overview
            </span>

            <h2 className="text-[30px] leading-tight text-[#10163A] md:text-[40px]">
              Understand the Basics of {title}
            </h2>

            <p className="mx-auto mt-4 max-w-[650px] text-[14px] leading-7 text-[#5f6b7a]">
              Clean educational sections designed to explain driver concepts in
              a simple and beginner-friendly format.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {benefits.map((item, index) => {
              const BenefitIcon = item.icon || MainIcon;

              return (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-[24px] border border-blue-100 bg-white p-7 shadow-[0_14px_35px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
                >
                  <div className="absolute right-[-35px] top-[-35px] h-[110px] w-[110px] rounded-full bg-blue-50 transition group-hover:bg-white/10" />

                  <div className="relative z-10">
                    <div className="mb-6 flex h-[58px] w-[58px] items-center justify-center rounded-xl bg-blue-700 text-white transition group-hover:bg-white group-hover:text-blue-700">
                      <BenefitIcon size={26} />
                    </div>

                    <h3 className="mb-4 text-[21px] leading-snug text-[#10163A] transition group-hover:text-white">
                      {item.title}
                    </h3>

                    <p className="text-[14px] leading-7 text-[#5d6b7c] transition group-hover:text-white/85">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INFORMATION */}
      <section className="bg-[#f5f9ff] px-6 py-16">
        <div className="mx-auto grid max-w-[1350px] grid-cols-1 gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative overflow-hidden rounded-[28px] bg-[#10163A] p-8 text-white md:p-10">
            <div className="absolute right-[-70px] top-[-70px] h-[200px] w-[200px] rounded-full border border-white/10" />

            <div className="relative z-10">
              <div className="mb-6 flex h-[60px] w-[60px] items-center justify-center rounded-xl bg-white/10 text-white">
                <BookOpen size={28} />
              </div>

              <h2 className="mb-5 text-[30px] leading-[1.15] md:text-[40px]">
                {whyItMatters.title || `Why ${title} Matters`}
              </h2>

              <p className="text-[15px] leading-8 text-white/75">
                {whyItMatters.text}
              </p>

              <div className="mt-7 space-y-3">
                {commonSigns.map((sign, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-blue-300"
                    />

                    <p className="text-[14px] leading-6 text-white/80">
                      {sign}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5">
            <div className="rounded-[26px] bg-white p-8 shadow-[0_14px_38px_rgba(15,23,42,0.06)]">
              <div className="mb-5 flex h-[58px] w-[58px] items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                <AlertTriangle size={26} />
              </div>

              <h3 className="mb-4 text-[26px] leading-snug text-[#10163A]">
                Why Learning Drivers Helps
              </h3>

              <p className="text-[15px] leading-7 text-[#5d6b7c]">
                Driver topics become easier to understand when explained through
                hardware examples, basic concepts, and clear educational writing.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[26px] bg-blue-700 p-8 text-white shadow-[0_18px_50px_rgba(37,99,235,0.20)]">
              <div className="absolute right-[-65px] bottom-[-65px] h-[180px] w-[180px] rounded-full border border-white/10" />

              <div className="relative z-10">
                <div className="mb-5 flex h-[58px] w-[58px] items-center justify-center rounded-xl bg-white/15 text-white">
                  <CheckCircle2 size={26} />
                </div>

                <h3 className="mb-4 text-[26px] leading-snug">
                  What This Driver Supports
                </h3>

                <p className="text-[15px] leading-7 text-white/85">
                  {whatItHelpsWith}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DriverPageLayout;