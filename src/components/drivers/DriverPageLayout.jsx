import React from "react";
import {
  CheckCircle2,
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
      <section className="relative overflow-hidden bg-[#f4f8ff] px-6 pb-24 pt-20 lg:pb-28 lg:pt-20">
        <div className="absolute left-[-140px] top-20 h-[320px] w-[320px] rounded-full bg-blue-100" />
        <div className="absolute right-[-120px] bottom-[-120px] h-[340px] w-[340px] rounded-full bg-cyan-100/70" />

        <div className="relative z-10 mx-auto grid max-w-[1250px] grid-cols-1 items-center gap-16 lg:grid-cols-[0.95fr_1.05fr]">
          {/* LEFT CONTENT */}
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-[13px] font-semibold uppercase tracking-wide text-blue-700">
              <BookOpen size={16} />
              Driver Learning Topic
            </span>

            <h1 className="max-w-[720px] text-[38px] font-semibold leading-[1.12] tracking-[-0.5px] text-[#061735] md:text-[40px]">
              Learn About <span className="text-blue-600">{title}</span>
            </h1>

            <p className="mt-6 max-w-[650px] text-[16px] leading-8 text-[#000]">
              {description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/ask"
                className="inline-flex h-[54px] items-center gap-3 rounded-full bg-blue-600 px-8 text-[15px] font-semibold text-white transition hover:bg-blue-700"
              >
                Learn More
                <ArrowRight size={17} />
              </Link>

              <span className="inline-flex h-[54px] items-center gap-2 rounded-full border border-blue-100 bg-white px-6 text-[14px] font-semibold text-[#061735]">
                <ShieldCheck size={17} className="text-blue-600" />
                Educational Content Only
              </span>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute left-6 top-10 h-[330px] w-[330px] rounded-full border-[45px] border-blue-600" />

            <div className="relative z-10 rounded-[34px] bg-white p-5 shadow-[0_28px_80px_rgba(15,23,42,0.10)]">
              <img
                src={image}
                alt={title}
                className="h-[440px] w-full max-w-[520px] rounded-[26px] object-cover"
              />

             
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW - Circle Style */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-16 text-center">
            <span className="mb-4 inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-wide text-blue-600">
              <BookOpen size={16} />
              Learning Overview
            </span>

            <h2 className="text-[34px] font-semibold leading-tight text-[#061735] md:text-[42px]">
              Understand the Basics of {title}
            </h2>

            <p className="mx-auto mt-5 max-w-[680px] text-[16px] leading-8 text-[#525d7a]">
              Clear educational points created to explain this driver topic in a
              simple and beginner-friendly format.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {benefits.map((item, index) => {
              const BenefitIcon = item.icon || MainIcon;

              return (
                <div key={index} className="group text-center">
                  <div className="relative mx-auto mb-7 flex h-[210px] w-[210px] items-center justify-center rounded-full border border-dashed border-blue-300 bg-[#f8fbff] transition duration-300 group-hover:border-blue-600">
                    <div className="flex h-[155px] w-[155px] items-center justify-center rounded-full bg-white shadow-[0_20px_55px_rgba(37,99,235,0.12)] transition duration-300 group-hover:bg-blue-600">
                      <BenefitIcon
                        size={54}
                        strokeWidth={1.6}
                        className="text-blue-600 transition duration-300 group-hover:text-white"
                      />
                    </div>
                  </div>

                  <h3 className="mb-4 text-[22px] font-semibold text-[#061735]">
                    {item.title}
                  </h3>

                  <p className="mx-auto max-w-[330px] text-[15px] leading-8 text-[#525d7a]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INFORMATION - Different Layout */}
      <section className="relative overflow-hidden bg-[#071126] px-6 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.35),transparent_38%)]" />

        <div className="relative z-10 mx-auto max-w-[1250px]">
          <div className="mb-14 max-w-[760px]">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-[13px] font-semibold uppercase tracking-wide text-blue-300">
              <BookOpen size={15} />
              Driver Knowledge
            </span>

            <h2 className="text-[34px] font-semibold leading-tight text-white md:text-[44px]">
              {whyItMatters.title || `Why ${title} Matters`}
            </h2>

            <p className="mt-6 text-[16px] leading-8 text-blue-50">
              {whyItMatters.text}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-[30px] bg-blue-600 p-8 text-white md:p-10">
              <h3 className="mb-4 text-[28px] font-semibold">
                What This Driver Supports
              </h3>

              <p className="text-[15px] leading-8 text-white/80">
                {whatItHelpsWith}
              </p>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/[0.06] p-8 backdrop-blur md:p-10">
              <h3 className="mb-7 text-[28px] font-semibold text-white">
                Common Signs to Understand
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                {commonSigns.map((sign, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl bg-white/10 p-5 transition hover:bg-white/15"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-1 shrink-0 text-blue-300"
                    />

                    <p className="text-[15px] leading-7 text-white/75">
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