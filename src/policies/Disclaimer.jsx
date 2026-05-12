import React, { useEffect } from 'react';
import { ShieldAlert } from 'lucide-react';

const Disclaimer = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen font-['Poppins']">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#1a1a2e] pt-32 pb-24 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4d5ef6] via-[#2b4ce0] to-[#2023d2] opacity-90" />
        <div className="absolute -left-44 -top-52 h-[520px] w-[520px] rounded-full bg-white/5" />
        <div className="absolute right-[10%] top-[-100px] h-[400px] w-[400px] rounded-full bg-white/5" />
        
        <div className="relative z-10 mx-auto max-w-[1200px] px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-md">
            <ShieldAlert size={16} className="text-cyan-300" />
            <span className="text-xs font-bold uppercase tracking-widest">Legal Notice</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Disclaimer
          </h1>
          <p className="mt-8 text-sm text-white/50 font-medium">Last updated: May 12, 2026</p>
        </div>
      </section>

      {/* Original Content Section */}
      <div className="max-w-4xl mx-auto px-6 py-20 font-sans text-zinc-600">
        <div className="space-y-12 leading-relaxed text-[15px]">
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">General Disclaimer</h2>
            <p>
              The information provided by <strong>Civic Bright Branch</strong> ("we," "us," or "our") on <a href="http://civicbrightbranch.co" className="text-[#0074d9] font-semibold hover:underline">http://civicbrightbranch.co</a> (the "Site") is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability or completeness of any information on the Site.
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

          <section className="p-10 bg-blue-700 rounded-3xl text-white">
            <h2 className="text-xl font-semibold mb-6">Learn More</h2>
            <p className="text-zinc-100 mb-8 text-sm leading-loose">
              If you require any more information or have any questions about our site's disclaimer, please feel free to Learn More by email at:
            </p>
            <p className="text-2xl font-semibold mb-8">
              <a href="mailto:info@civicbrightbranch.co" className="text-white hover:text-blue-400 transition-colors underline">info@civicbrightbranch.co</a>
            </p>
            <p className="text-zinc-100 text-[10px] font-medium uppercase tracking-[0.2em]">
              Civic Bright Branch &bull; Information Compliance Team
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;