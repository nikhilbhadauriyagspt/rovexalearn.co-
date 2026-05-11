import React, { useEffect } from 'react';

const Disclaimer = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen pt-32 pb-24 font-sans text-zinc-600">
      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-semibold text-zinc-800 leading-tight mb-4">
            Disclaimer
          </h1>
          <p className="text-zinc-500 text-sm">Last updated: May 7, 2026</p>
        </div>

        <div className="space-y-12 leading-relaxed text-[15px]">
          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">General Disclaimer</h2>
            <p>
              The information provided by <strong>Swift Club Learn</strong> ("we," "us," or "our") on <a href="http://swiftclublearn.co" className="text-[#0074d9] font-semibold hover:underline">http://swiftclublearn.co</a> (the "Site") is for general informational purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability or completeness of any information on the Site.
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

          <section className="p-10 bg-zinc-900 rounded-3xl text-white">
            <h2 className="text-xl font-semibold mb-6">Learn More</h2>
            <p className="text-zinc-400 mb-8 text-sm leading-loose">
              If you require any more information or have any questions about our site's disclaimer, please feel free to Learn More by email at:
            </p>
            <p className="text-2xl font-semibold mb-8">
              <a href="mailto:info@swiftclublearn.co" className="text-white hover:text-blue-400 transition-colors underline">info@swiftclublearn.co</a>
            </p>
            <p className="text-zinc-500 text-[10px] font-medium uppercase tracking-[0.2em]">
              Swift Club Learn &bull; Information Compliance Team
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;
