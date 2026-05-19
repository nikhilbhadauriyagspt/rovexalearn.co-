import React, { useEffect } from 'react';
import { ShieldAlert } from 'lucide-react';

const Disclaimer = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen font-['Poppins']">
      {/* Modern Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-50/50 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-50/50 blur-[120px]" />
          <div className="absolute top-[20%] right-[15%] w-24 h-24 rounded-full border border-blue-100/50" />
          <div className="absolute bottom-[20%] left-[15%] w-32 h-32 rounded-full border border-indigo-100/50" />
          
          <div 
            className="absolute inset-0 opacity-[0.03]" 
            style={{ backgroundImage: `radial-gradient(#4f46e5 1px, transparent 1px)`, backgroundSize: '40px 40px' }}
          />
        </div>

        <div className="relative z-10 max-w-[1250px] mx-auto px-6 text-center">
          {/* Floating Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-slate-200 shadow-sm mb-8">
            <div className="p-1 rounded-full bg-blue-600 text-white">
              <ShieldAlert size={14} />
            </div>
            <span className="text-[13px]  text-slate-600 uppercase tracking-widest leading-none">
              Legal Notice
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl  text-slate-900 tracking-tight mb-8">
            Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Disclaimer</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Important legal information and disclaimers regarding the use of our services, content, and professional advice.
          </p>

          <div className="mt-12 flex items-center justify-center gap-4 text-sm font-semibold text-slate-400">
            <span className="px-3 py-1 rounded-md bg-slate-50 border border-slate-100 text-slate-500">Last updated: May 12, 2026</span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span>Reading time: 3 mins</span>
          </div>
        </div>
      </section>

      {/* Original Content Section */}
      <div className="max-w-4xl mx-auto px-6 py-20 font-sans text-zinc-600">
        <div className="space-y-12 leading-relaxed text-[15px]">
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">General Disclaimer</h2>
            <p>
              The information provided by <strong>Rovexa Learn</strong> ("we," "us," or "our") on <a href="http://rovexalearn.co" className="text-[#0074d9] font-semibold hover:underline">http://rovexalearn.co</a> (the "Site") is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability or completeness of any information on the Site.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">Professional Disclaimer</h2>
            <p>
              The Site cannot and does not contain legal or medical advice. The information is provided for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">External Links Disclaimer</h2>
            <p>
              The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability or completeness by us.
            </p>
          </section>

          <section className="p-10 bg-blue-100 rounded-3xl text-black">
            <h2 className="text-xl font-semibold mb-6">Learn More</h2>
            <p className=" mb-8 text-sm leading-loose">
              If you require any more information or have any questions about our site's disclaimer, please feel free to Learn More by email at:
            </p>
            <p className="text-2xl font-semibold mb-8">
              <a href="mailto:info@rovexalearn.co" className="text-black hover:text-blue-400 transition-colors underline">info@rovexalearn.co</a>
            </p>
            <p className=" text-[10px] font-medium uppercase tracking-[0.2em]">
              Rovexa Learn &bull; Information Compliance Team
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;