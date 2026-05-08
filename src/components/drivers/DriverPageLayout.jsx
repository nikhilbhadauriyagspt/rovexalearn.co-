import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  ArrowRight,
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
      <section className="relative overflow-hidden bg-[#CDEFF4] px-6 py-24">
        <div className="absolute left-[-90px] top-[45%] h-48 w-48 rounded-full bg-[#5ac6c4]/60" />
        <div className="absolute right-[-70px] top-[35%] h-36 w-36 rounded-full border-[8px] border-blue-500/30" />
        <div className="absolute left-[8%] top-[18%] h-10 w-10 rounded-full bg-pink-400/80" />

        <div className="relative z-10 mx-auto max-w-[1050px] text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-2 text-[14px] font-medium text-blue-700 shadow-sm">
            <BookOpen size={17} />
            Driver Learning Topic
          </span>

          <h1 className="mx-auto max-w-[900px] text-[40px]  leading-[1.1] tracking-[-1px] text-[#10163A] md:text-[62px]">
            Learn About <br />
            <span className="text-blue-700">{title}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-[760px] text-[16px] leading-8 text-[#33415f] md:text-[18px]">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {["Basics", "Device Use", "Hardware Link", "Easy Guide"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/85 px-5 py-2 text-[14px] font-medium text-[#17213f] shadow-sm"
                >
                  {item}
                </span>
              )
            )}
          </div>

          <div className="mt-10">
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

      {/* BENEFITS */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-[1450px]">
          <div className="mb-12 text-center">
            <h2 className="text-[34px]  leading-tight md:text-[42px]">
              What You Can Learn
            </h2>
            <p className="mx-auto mt-3 max-w-[650px] text-[16px] leading-7 text-[#5f6b7a]">
              Simple points that explain this driver topic in a clean and
              beginner-friendly way.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {benefits.map((item, index) => {
              const BenefitIcon = item.icon || MainIcon;

              return (
                <div
                  key={index}
                  className="rounded-[8px] bg-blue-700 px-8 py-9 text-white shadow-[0_28px_55px_rgba(37,99,235,0.22)]"
                >
                  <div className="mb-10 text-white">
                    <BenefitIcon size={38} />
                  </div>

                  <h3 className="mb-4 text-[22px] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-[15px] leading-7 text-white/85">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DETAIL */}
      <section className="bg-[#f3f6fb] px-6 py-24">
        <div className="mx-auto grid max-w-[1450px] grid-cols-1 gap-8 lg:grid-cols-[42%_58%]">
          
          {/* Left */}
          <div className="rounded-[10px] bg-white p-8 shadow-[0_14px_35px_rgba(15,23,42,0.07)] md:p-10">
            <div className="mb-7 flex h-[64px] w-[64px] items-center justify-center rounded-[16px] bg-blue-700 text-white">
              <BookOpen size={30} />
            </div>

            <h2 className="mb-5 text-[30px]  leading-[1.15] md:text-[35px]">
              {whyItMatters.title || `Why ${title} Matters`}
            </h2>

            <p className="text-[16px] leading-8 text-[#5b6474]">
              {whyItMatters.text}
            </p>
          </div>

          {/* Right */}
          <div className="grid grid-cols-1 gap-7">
            <div className="rounded-[10px] bg-white p-8 shadow-[0_14px_35px_rgba(15,23,42,0.07)]">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-[58px] w-[58px] items-center justify-center rounded-[16px] bg-[#fff4e8] text-orange-500">
                  <AlertTriangle size={28} />
                </div>

                <h3 className="text-[28px]  text-[#10163A]">
                  Common Signs
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {commonSigns.map((sign, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-[8px] bg-[#f3f6fb] px-5 py-4"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-green-600"
                    />
                    <p className="text-[15px] leading-7 text-[#526477]">
                      {sign}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[10px] bg-white p-8 shadow-[0_14px_35px_rgba(15,23,42,0.07)]">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-[58px] w-[58px] items-center justify-center rounded-[16px] bg-blue-700 text-white">
                  <CheckCircle2 size={28} />
                </div>

                <h3 className="text-[28px]  text-[#10163A]">
                  What It Helps With
                </h3>
              </div>

              <p className="text-[16px] leading-8 text-[#526477]">
                {whatItHelpsWith}
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default DriverPageLayout;