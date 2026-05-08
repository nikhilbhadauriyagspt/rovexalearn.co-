import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Cookie } from 'lucide-react';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white border-t border-[#eeeeee] shadow-[0_-10px_40px_rgba(0,0,0,0.08)] animate-in fade-in slide-in-from-bottom-full duration-700">
      <div className="max-w-[1700px] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex w-10 h-10 rounded-full bg-[#f4f9ff] text-[#0f23d8] items-center justify-center shrink-0">
            <Cookie size={20} />
          </div>
          <p className="text-[14px] text-[#526477] leading-relaxed max-w-[900px]">
            We use cookies to enhance your experience and analyze our traffic. By clicking "Accept All", you consent to our use of cookies. Learn more in our <Link to="/cookie-policy" className="text-[#0f23d8] font-medium hover:underline">Cookie Policy</Link>.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsVisible(false)}
            className="px-6 py-2.5 text-[14px] font-semibold text-[#526477] hover:text-[#1f2937] transition"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            className="px-8 py-2.5 bg-[#0f23d8] text-white rounded-full text-[14px] font-bold hover:bg-[#005bb5] transition-all shadow-md active:scale-95"
          >
            Accept All
          </button>
          <button 
            onClick={() => setIsVisible(false)}
            className="p-2 text-[#7b8794] hover:text-[#1f2937] transition ml-2 border-l border-[#eeeeee] pl-4"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;