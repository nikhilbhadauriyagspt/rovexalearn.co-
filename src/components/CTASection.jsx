import React from "react";
import { ArrowRight, BookOpen, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="relative w-full px-6 py-20 font-['Poppins']">
      <div className="mx-auto max-w-[1250px] overflow-hidden rounded-[40px] bg-[#071126] shadow-[0_30px_80px_rgba(15,23,42,0.25)]">
        <div className="relative px-8 py-16 md:px-16 md:py-24">
          
          {/* Decorative Elements */}
          <div className="absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-blue-600/20 blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-[100px]" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
                  <BookOpen size={20} />
                </span>
                <span className="text-[14px] font-semibold uppercase tracking-widest text-blue-400">
                  Start Your Learning Journey
                </span>
              </div>

              <h2 className="text-[36px] font-bold leading-[1.15] text-white md:text-[40px]">
                Ready to understand how your <br className="hidden md:block" />
                devices communicate?
              </h2>

              <p className="mt-6 max-w-[620px] text-[17px] leading-8 text-blue-50 md:text-[18px]">
                Explore our simple educational guides and build your basic 
                knowledge about graphics, audio, network, and system drivers. 
                Learning is easy when it's explained simply.
              </p>

              <div className="mt-10 flex flex-wrap gap-5">
                <Link
                  to="/about"
                  className="flex h-[60px] items-center gap-3 rounded-2xl bg-blue-600 px-10 text-[16px] font-bold text-white transition hover:bg-blue-500 hover:shadow-[0_20px_40px_rgba(37,99,235,0.3)] active:scale-95"
                >
                  Learn More
                  <ArrowRight size={20} />
                </Link>

                <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-[14px] font-medium text-white/80 backdrop-blur-sm">
                  <ShieldCheck size={18} className="text-cyan-400" />
                   Educational Content Only
                </div>
              </div>
            </div>

            <div className="hidden items-center justify-center lg:flex">
              <div className="relative h-[240px] w-[240px]">
                <div className="absolute inset-0 animate-pulse rounded-full border-2 border-blue-500/20" />
                <div className="absolute inset-4 animate-pulse rounded-full border-2 border-blue-500/40 [animation-delay:0.5s]" />
                <div className="absolute inset-8 animate-pulse rounded-full border-2 border-blue-500/60 [animation-delay:1s]" />
                <div className="flex h-full w-full items-center justify-center text-blue-500">
                  <BookOpen size={80} strokeWidth={1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
