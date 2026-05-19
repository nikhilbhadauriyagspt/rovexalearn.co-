import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";

const CTASection = () => {
  return (
    <section className="w-full bg-blue-600 font-['Poppins']">
      <div className="mx-auto flex min-h-[80px] max-w-[1600px] flex-col items-center justify-between gap-4 px-6 py-4 md:flex-row">
        <div className="flex items-center gap-4 text-center md:text-left">
          <span className="hidden h-11 w-11 shrink-0 items-center justify-center bg-white/15 text-white md:flex">
            <BookOpen size={22} />
          </span>

          <p className="text-[15px] font-semibold leading-6 text-white md:text-[16px]">
            Discover easy-to-understand software driver learnings for display, audio,
            network, printer, USB, and chipset basics.
          </p>
        </div>

        <Link
          to="/about"
          className="inline-flex h-[44px] shrink-0 items-center gap-2 bg-white px-6 text-[13px]  uppercase text-blue-600 transition hover:bg-blue-50"
        >
          Start Learning
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
};

export default CTASection;