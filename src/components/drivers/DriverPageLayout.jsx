import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  ArrowRight,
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
    <div className="overflow-hidden bg-white font-['Poppins'] text-[#061735]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#5B2BE0] px-6 py-24 lg:py-35">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4d5ef6] via-[#2b4ce0] to-[#2023d2]" />
        <div className="absolute -left-44 -top-52 h-[620px] w-[620px] rounded-full bg-white/5" />
        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_42%,rgba(0,0,0,0.08)_42%,rgba(0,0,0,0.03)_100%)]" />

        <div className="relative z-10 mx-auto grid max-w-[1350px] grid-cols-1 items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <div>


            <h1 className="max-w-[720px] text-[38px] font-semibold leading-[1.1] tracking-[-1px] text-white md:text-[40px]">
              Learn About <span className="text-cyan-300">{title}</span>
            </h1>

            <p className="mt-6 max-w-[620px] text-[16px] leading-8 text-white/70">
              {description}
            </p>



            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/ask"
                className="inline-flex items-center gap-3 rounded-full bg-cyan-400 px-8 py-4 text-[15px] font-semibold text-white transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                Learn More
                <ArrowRight size={17} />
              </Link>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-4 text-[14px] text-white">
                <ShieldCheck size={17} className="text-cyan-300" />
                Educational Content Only
              </span>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute right-8 top-8 h-[320px] w-[320px] rounded-full bg-cyan-300/20 blur-3xl" />

            <img
              src={image}
              alt={title}
              className="relative z-10 w-full max-w-[560px] object-contain drop-shadow-2xl"
            />

            <div className="absolute bottom-0 left-6 z-20 hidden w-[300px] rounded-[26px] bg-white p-6 shadow-[0_25px_70px_rgba(15,23,42,0.18)] md:block">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                <MainIcon size={24} />
              </div>

              <h3 className="text-[19px] font-semibold leading-snug text-[#061735]">
                Simple driver learning for everyday users.
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-16 text-center">
            <span className="mb-4 inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-wide text-cyan-500">
              <BookOpen size={16} />
              Learning Overview
            </span>

            <h2 className="text-[34px] font-semibold leading-tight text-[#061735] md:text-[42px]">
              Understand the Basics of {title}
            </h2>

            <p className="mx-auto mt-5 max-w-[680px] text-[16px] leading-8 text-[#747da0]">
              Clear educational sections created to explain driver concepts in
              a clean, simple, and beginner-friendly format.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item, index) => {
              const BenefitIcon = item.icon || MainIcon;

              return (
                <div key={index} className="text-center">
                  <div className="mb-7 flex justify-center">
                    <BenefitIcon
                      size={58}
                      strokeWidth={1.7}
                      className="text-cyan-400"
                    />
                  </div>

                  <h3 className="mb-4 text-[22px] font-semibold text-[#061735]">
                    {item.title}
                  </h3>

                  <p className="mx-auto max-w-[350px] text-[16px] leading-8 text-[#747da0]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* INFORMATION */}
      <section className="relative overflow-hidden bg-[#F6F8FC] px-6 py-24">
        <div className="absolute left-[-120px] top-20 h-[280px] w-[280px] rounded-full bg-cyan-200/30 blur-[80px]" />
        <div className="absolute bottom-10 right-[-120px] h-[320px] w-[320px] rounded-full bg-[#5B2BE0]/20 blur-[90px]" />

        <div className="relative mx-auto max-w-[1250px]">
          <div className="mb-14 max-w-[720px]">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[13px] font-semibold uppercase tracking-wide text-cyan-600 shadow-sm">
              <BookOpen size={15} />
              Driver Knowledge
            </span>

            <h2 className="text-[34px] font-semibold leading-tight text-[#061735] md:text-[46px]">
              {whyItMatters.title || `Why ${title} Matters`}
            </h2>

            <p className="mt-5 text-[16px] leading-8 text-[#747da0]">
              {whyItMatters.text}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Left Highlight Cards */}
            <div className="grid gap-7">
              <div className="rounded-[34px] bg-[#061735] p-8 text-white shadow-[0_25px_70px_rgba(6,23,53,0.18)] md:p-10">
                <div className="mb-7 flex h-15 w-15 items-center justify-center rounded-[22px] bg-cyan-400/15 text-cyan-300">
                  <AlertTriangle size={28} />
                </div>

                <h3 className="mb-4 text-[28px] font-semibold leading-snug">
                  Why Learning Drivers Helps
                </h3>

                <p className="text-[15px] leading-8 text-white/75">
                  Driver topics become easier when they are explained through
                  basic hardware examples, clear terms, and everyday computer use.
                </p>
              </div>

              <div className="rounded-[34px] bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.07)] md:p-10">
                <div className="mb-7 flex h-15 w-15 items-center justify-center rounded-[22px] bg-[#5B2BE0]/10 text-[#5B2BE0]">
                  <CheckCircle2 size={28} />
                </div>

                <h3 className="mb-4 text-[28px] font-semibold leading-snug text-[#061735]">
                  What This Driver Supports
                </h3>

                <p className="text-[15px] leading-8 text-[#747da0]">
                  {whatItHelpsWith}
                </p>
              </div>
            </div>

            {/* Right Signs Box */}
            <div className="rounded-[38px] border border-white bg-white/80 p-6 shadow-[0_25px_80px_rgba(15,23,42,0.08)] backdrop-blur md:p-8">
              <div className="mb-8 flex items-center justify-between gap-5 rounded-[28px] bg-[#F0F7FF] p-5">
                <div>
                  <h3 className="text-[26px] font-semibold text-[#061735]">
                    Common Signs to Understand
                  </h3>
                  <p className="mt-2 text-[15px] leading-7 text-[#747da0]">
                    Simple points that help users understand this driver topic better.
                  </p>
                </div>

                <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-cyan-500 shadow-sm md:flex">
                  <BookOpen size={30} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {commonSigns.map((sign, idx) => (
                  <div
                    key={idx}
                    className="group rounded-[24px] border border-[#edf2fb] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-[0_18px_45px_rgba(14,165,233,0.12)]"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-500 transition-all duration-300 group-hover:bg-cyan-500 group-hover:text-white">
                      <CheckCircle2 size={20} />
                    </div>

                    <p className="text-[15px] leading-7 text-[#65708e]">
                      {sign}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DriverPageLayout;