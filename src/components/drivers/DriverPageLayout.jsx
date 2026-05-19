import React from "react";
import {
  CheckCircle2,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Lightbulb,
} from "lucide-react";
import { Link } from "react-router-dom";

const DriverPageLayout = ({
  title,
  description,
  icon: MainIcon,
  benefits,
  whyItMatters,
  commonSigns,
  whatItHelpsWith,
}) => {
  return (
    <div className="overflow-hidden bg-white font-['Poppins'] text-[#061735]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-white px-6 pb-24 pt-[150px] lg:pb-28 lg:pt-[170px]">
       

        <div className="relative z-10 mx-auto max-w-[1250px] text-center">
          <span className="mb-6 inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-wide text-blue-600">
            <BookOpen size={16} />
            Driver Learning Topic
          </span>

          <h1 className="mx-auto max-w-[880px] text-[35px]  leading-[1.08] tracking-[-1.5px] text-[#08104d] md:text-[50px]">
            Learn About{" "}
            <span className="text-blue-600">{title}</span>
          </h1>

          <p className="mx-auto mt-7 max-w-[760px] text-[16px] leading-8 text-[#5b6785]">
            {description}
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            {[
              "Educational Only",
              "Simple Explanations",
              "Beginner Friendly",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 border border-blue-100 bg-white px-5 py-3 text-[14px] font-semibold text-[#17213a] shadow-[0_14px_35px_rgba(15,23,42,0.05)]"
              >
                <ShieldCheck size={16} className="text-blue-600" />
                {item}
              </span>
            ))}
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

      {/* OVERVIEW */}
      <section className="relative overflow-hidden bg-[#f8fbff] px-6 py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-16 text-center">
            <span className="mb-4 inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-wide text-blue-600">
              <BookOpen size={16} />
              Learning Overview
            </span>

            <h2 className="mx-auto max-w-[860px] text-[36px] leading-[1.15] text-[#08104d] md:text-[40px]">
              Understand the Basics of {title}
            </h2>

            <p className="mx-auto mt-5 max-w-[720px] text-[16px] leading-8 text-[#5b6785]">
              Educational sections designed to explain this driver topic in a
              clear and beginner-friendly format.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {benefits.map((item, index) => {
              const BenefitIcon = item.icon || MainIcon;

              return (
                <div
                  key={index}
                  className="group border border-[#e8eefb] bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_28px_70px_rgba(37,99,235,0.12)]"
                >
                  <div className="mb-7 flex h-[74px] w-[74px] items-center justify-center bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <BenefitIcon size={34} strokeWidth={1.7} />
                  </div>

                  <h3 className="mb-4 text-[24px]  text-[#08104d]">
                    {item.title}
                  </h3>

                  <p className="text-[15px] leading-8 text-[#5b6785]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className="relative overflow-hidden bg-white px-6 py-24">
        <div className="mx-auto grid max-w-[1250px] grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="mb-5 inline-flex text-[14px] font-semibold uppercase tracking-wide text-blue-600">
              Why It Matters
            </span>

            <h2 className="max-w-[560px] text-[36px]  leading-[1.15] text-[#08104d] md:text-[40px]">
              {whyItMatters.title || `Why ${title} Matters`}
            </h2>

            <p className="mt-6 max-w-[560px] text-[16px] leading-8 text-[#5b6785]">
              {whyItMatters.text}
            </p>
          </div>

          <div className="grid gap-5">
            <div className="border border-[#e8eefb] bg-[#f8fbff] p-8">
              <p className="mb-3 flex items-center gap-2 text-[13px]  uppercase tracking-[0.18em] text-blue-600">
                <Lightbulb size={15} />
                What This Driver Supports
              </p>

              <p className="text-[16px] leading-8 text-[#5b6785]">
                {whatItHelpsWith}
              </p>
            </div>

            <div className="border border-[#e8eefb] bg-white p-8">
              <p className="mb-5 flex items-center gap-2 text-[13px]  uppercase tracking-[0.18em] text-red-500">
                <AlertCircle size={15} />
                Common Signs to Understand
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {commonSigns.map((sign, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 border border-[#eef3fb] bg-[#f8fbff] p-5"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-1 shrink-0 text-blue-600"
                    />

                    <p className="text-[15px] leading-7 text-[#5b6785]">
                      {sign}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DRIVER LEARNING FLOW */}
      <section className="relative overflow-hidden bg-[#f8fbff] px-6 py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-16 text-center">
            <span className="mb-4 inline-flex text-[14px] font-semibold uppercase tracking-wide text-blue-600">
              Learning Flow
            </span>

            <h2 className="mx-auto max-w-[860px] text-[34px]  leading-[1.15] text-[#08104d] md:text-[35px]">
              A Simple Way to Understand {title}
            </h2>

            <p className="mx-auto mt-5 max-w-[760px] text-[16px] leading-8 text-[#5b6785]">
              These learning steps help readers understand the role of drivers
              without complicated technical wording.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Identify the Device",
                text: "Start by understanding which hardware device uses this driver category.",
              },
              {
                step: "02",
                title: "Understand the Driver",
                text: "Learn how the driver helps the operating system communicate with the hardware.",
              },
              {
                step: "03",
                title: "Read Simple Examples",
                text: "Explore beginner-friendly explanations about everyday device behavior.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="border border-[#e8eefb] bg-white p-8 shadow-[0_14px_40px_rgba(15,23,42,0.04)]"
              >
                <span className="mb-6 flex h-[68px] w-[68px] items-center justify-center bg-blue-600 text-[20px]  text-white">
                  {item.step}
                </span>

                <h3 className="mb-3 text-[24px]  text-[#08104d]">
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

      {/* EDUCATIONAL NOTE */}
      <section className="bg-blue-600 px-6 py-14 text-white">
        <div className="mx-auto flex max-w-[1250px] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            

            <h2 className="mt-3 max-w-[860px] text-[20px]  leading-snug md:text-[23px]">
              This page explains {title} concepts for learning purposes only.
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

export default DriverPageLayout;