import React, { useEffect } from 'react';
import { ShieldAlert } from 'lucide-react';

const Disclaimer = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen font-['Poppins']">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#f4f8ff] px-6 pb-24 pt-24 lg:pb-28 lg:pt-32">
        <div className="absolute left-[-140px] top-20 h-[320px] w-[320px] rounded-full bg-blue-100" />
        <div className="absolute right-[-120px] bottom-[-120px] h-[340px] w-[340px] rounded-full bg-cyan-100/70" />
        <div className="absolute top-10 right-10 h-[220px] w-[220px] rounded-full border-[35px] border-blue-600/5" />

        <div className="relative z-10 mx-auto max-w-[1250px] text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-[13px] font-semibold uppercase tracking-wide text-blue-700">
            <ShieldAlert size={16} />
            Legal Notice
          </div>

          <h1 className="mx-auto max-w-[800px] text-[40px] font-semibold leading-[1.12] tracking-[-0.5px] text-[#061735] md:text-[56px]">
            Our <span className="text-blue-600">Disclaimer</span>
          </h1>

          <p className="mt-8 text-[15px] font-medium text-[#475467]">
            Last updated: May 12, 2026
          </p>
        </div>
      </section>

      {/* Original Content Section */}
      <div className="max-w-4xl mx-auto px-6 py-20 font-sans text-zinc-600">
        <div className="space-y-12 leading-relaxed text-[15px]">
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">General Disclaimer</h2>
            <p>
              The information provided by <strong>Nexlear Town</strong> ("we," "us," or "our") on <a href="http://nexleartown.co" className="text-[#0074d9] font-semibold hover:underline">http://nexleartown.co</a> (the "Site") is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability or completeness of any information on the Site.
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
              <a href="mailto:info@nexleartown.co" className="text-black hover:text-blue-400 transition-colors underline">info@nexleartown.co</a>
            </p>
            <p className=" text-[10px] font-medium uppercase tracking-[0.2em]">
              Nexlear Town &bull; Information Compliance Team
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;