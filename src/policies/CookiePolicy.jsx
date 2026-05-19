import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Database } from 'lucide-react';

const CookiePolicy = () => {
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
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-50/50 blur-[120px]" />
          <div className="absolute top-[20%] right-[15%] w-24 h-24 rounded-full border border-blue-100/50" />
          <div className="absolute bottom-[20%] left-[15%] w-32 h-32 rounded-full border border-cyan-100/50" />
          
          <div 
            className="absolute inset-0 opacity-[0.03]" 
            style={{ backgroundImage: `radial-gradient(#2563eb 1px, transparent 1px)`, backgroundSize: '40px 40px' }}
          />
        </div>

        <div className="relative z-10 max-w-[1250px] mx-auto px-6 text-center">
          {/* Floating Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-slate-200 shadow-sm mb-8">
            <div className="p-1 rounded-full bg-blue-600 text-white">
              <Database size={14} />
            </div>
            <span className="text-[13px]  text-slate-600 uppercase tracking-widest leading-none">
              Tracking Policy
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl  text-slate-900 tracking-tight mb-8">
            How We Use <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600">Cookies</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Ensuring transparency and clarity in our cookie usage to protect your privacy and provide a seamless browsing experience.
          </p>

          <div className="mt-12 flex items-center justify-center gap-4 text-sm font-semibold text-slate-400">
            <span className="px-3 py-1 rounded-md bg-slate-50 border border-slate-100 text-slate-500">Last updated: May 12, 2026</span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span>Reading time: 4 mins</span>
          </div>
        </div>
      </section>

      {/* Original Content Section */}
      <div className="max-w-4xl mx-auto px-6 py-20 font-sans text-zinc-600">
        <div className="space-y-12 leading-relaxed text-[15px]">
          <section className="space-y-6">
            <p>
              This Cookie Policy explains how <strong>Rovexa Learn</strong> (“Company,” “we,” “us,” or “our”) uses cookies and similar tracking technologies when you visit our website <a href="http://rovexalearn.co/" className="text-[#0074d9] font-semibold hover:underline">http://rovexalearn.co/</a> (the “Website”). This policy should be read together with our <Link to="/privacy-policy" className="text-[#0074d9] font-semibold hover:underline">Privacy Policy</Link> and <Link to="/terms-of-service" className="text-[#0074d9] font-semibold hover:underline">Terms of Service</Link>.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files that are placed on your device (computer, smartphone, tablet) when you visit a website. Cookies help websites function efficiently, enhance user experience, and provide information to website owners about how visitors interact with the site.
            </p>
            <p>Cookies do not give us access to your device or personal files.</p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">2. How We Use Cookies</h2>
            <p>Rovexa Learn uses cookies and similar technologies to:</p>
            <ul className="list-disc pl-10 space-y-4">
              <li>Ensure the Website functions properly</li>
              <li>Maintain security and prevent fraudulent activity</li>
              <li>Remember user preferences and settings</li>
              <li>Analyze Website performance and usage patterns</li>
              <li>Improve our services and user experience</li>
            </ul>
            <p>
              Cookies may collect technical information such as IP address, browser type, device information, and browsing behavior, as described in our <Link to="/privacy-policy" className="text-[#0074d9] font-semibold hover:underline">Privacy Policy</Link>.
            </p>
          </section>

          <section className="space-y-8">
            <h2 className="text-2xl font-semibold text-zinc-800">3. Types of Cookies We Use</h2>
            <div className="space-y-8">
              <div className="space-y-3">
                <p className="font-semibold text-zinc-800 text-sm tracking-wide">a) Essential Cookies</p>
                <p>These cookies are strictly necessary for the Website to operate correctly. They enable core functionality such as security, page navigation, and access to essential features. Without these cookies, the Website may not function properly.</p>
              </div>

              <div className="space-y-3">
                <p className="font-semibold text-zinc-800 text-sm tracking-wide">b) Performance and Analytics Cookies</p>
                <p>These cookies help us understand how visitors interact with our Website by collecting aggregated and anonymized information. This allows us to measure performance, identify errors, and improve Website functionality.</p>
              </div>

              <div className="space-y-3">
                <p className="font-semibold text-zinc-800 text-sm tracking-wide">c) Functional Cookies</p>
                <p>Functional cookies allow the Website to remember choices you make, such as language preferences or region, to provide a more personalized experience.</p>
              </div>

              <div className="space-y-3">
                <p className="font-semibold text-zinc-800 text-sm tracking-wide">d) Advertising and Third-Party Cookies</p>
                <p>
                  We may allow trusted third-party service providers to place cookies on our Website for analytics or advertising purposes. These cookies may be used to deliver relevant advertisements and measure campaign effectiveness, subject to applicable laws and user consent where required as per our <Link to="/privacy-policy" className="text-[#0074d9] font-semibold hover:underline">Privacy Policy</Link>.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">4. Third-Party Tracking Technologies</h2>
            <p>
              We may use third-party services such as Google Analytics to analyze Website usage and traffic patterns. These third parties may use cookies or similar technologies to collect information about your online activities across different websites.
            </p>
            <p>
              You can learn more about Google’s data practices by visiting Google’s Privacy & Terms page or opt out using Google’s opt-out tools, as referenced in our <Link to="/privacy-policy" className="text-[#0074d9] font-semibold hover:underline">Privacy Policy</Link>.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">5. Your Cookie Choices and Controls</h2>
            <p>
              You have the right to accept or reject cookies. Most web browsers automatically accept cookies, but you can usually modify your browser settings to decline cookies or alert you when cookies are being sent.
            </p>
            <p>Please note that disabling cookies may affect certain features or functionality of the Website.</p>
            <p>For more information on managing cookies, visit your browser’s help section.</p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">6. Do Not Track Signals</h2>
            <p>
              Some browsers offer a “Do Not Track” (DNT) feature. At this time, there is no uniform industry standard for recognizing DNT signals, and Rovexa Learn does not currently respond to such signals as detailed in our <Link to="/privacy-policy" className="text-[#0074d9] font-semibold hover:underline">Privacy Policy</Link>.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-semibold text-zinc-800">7. Updates to This Cookie Policy</h2>
            <p>
              We may update this Cookie Policy from time to time to reflect changes in technology, legal requirements, or our practices. Any updates will be indicated by a revised “Last Updated” date at the top of this policy.
            </p>
          </section>

          <section className="p-10 bg-blue-100 rounded-3xl text-black">
            <h2 className="text-xl font-semibold mb-6">8. Learn More</h2>
            <p className=" mb-8 text-sm leading-loose">
              If you have questions or concerns about this Cookie Policy or our use of cookies, you may Learn More at:
            </p>
            <p className="text-2xl font-semibold mb-8">
              <a href="mailto:info@rovexalearn.co" className=" hover:text-blue-400 transition-colors underline">info@rovexalearn.co</a>
            </p>
            <p className=" text-[10px] font-medium uppercase tracking-[0.2em]">
              Rovexa Learn &bull; User Privacy Division
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;