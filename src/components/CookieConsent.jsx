import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { X, Cookie, ShieldCheck } from "lucide-react";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");

    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-[9999] w-[calc(100%-32px)] max-w-[1180px] -translate-x-1/2 font-['Poppins']">
      <div className="relative overflow-hidden border border-[#e8eefb] bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.14)] md:p-6">
        <div className="absolute right-[-90px] top-[-90px] h-[220px] w-[220px] rounded-full bg-blue-50" />

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-blue-600 text-white">
              <Cookie size={26} />
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2">
                <ShieldCheck size={16} className="text-blue-600" />
                <h3 className="text-[17px]  text-[#08104d]">
                  Cookie Notice
                </h3>
              </div>

              <p className="max-w-[760px] text-[14px] leading-7 text-[#5b6785]">
                We use cookies to enhance your experience and analyze our
                traffic. By clicking “Accept All”, you consent to our use of
                cookies. Learn more in our{" "}
                <Link
                  to="/cookie-policy"
                  className=" text-blue-600 hover:text-blue-700"
                >
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <button
              onClick={handleDecline}
              className="h-11 border border-[#dce3ee] bg-white px-6 text-[13px]  uppercase text-[#5b6785] transition hover:border-blue-200 hover:text-blue-600"
            >
              Decline
            </button>

            <button
              onClick={handleAccept}
              className="h-11 bg-blue-600 px-7 text-[13px]  uppercase text-white transition hover:bg-blue-700"
            >
              Accept All
            </button>

           
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;