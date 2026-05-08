import { Mail, ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { useState } from "react";
import { CONTACT_API_URL } from "../config";

const AskSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    const payload = {
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      category: data.category,
      message: data.message,
      site_origin: "nexevonix.com",
    };

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && (result.status === "success" || result.success)) {
        setIsSuccess(true);
        e.target.reset();
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        alert("Submission failed. Please try again.");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="ask" className="overflow-hidden bg-white font-['Poppins']">
      {/* Toast */}
      <div
        className={`fixed bottom-8 right-8 z-[100] transition-all duration-500 ${
          isSuccess
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-12 opacity-0"
        }`}
      >
        <div className="flex items-center gap-4 rounded-xl border border-[#e5e7eb] bg-white px-6 py-5 text-[#10163A] shadow-xl">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-700 text-white">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold">Question Received</p>
            <p className="text-xs text-[#5f6470]">
              Thank you for sharing your learning topic.
            </p>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#CDEFF4] px-6 py-24">
        <div className="absolute left-[-90px] top-[45%] h-48 w-48 rounded-full bg-[#5ac6c4]/60" />
        <div className="absolute right-[-70px] top-[35%] h-36 w-36 rounded-full border-[8px] border-blue-500/30" />
        <div className="absolute left-[8%] top-[18%] h-10 w-10 rounded-full bg-pink-400/80" />

        <div className="relative z-10 mx-auto max-w-[1050px] text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-2 text-[14px] font-medium text-blue-700 shadow-sm">
            <MessageSquare size={17} />
            Driver Learning Questions
          </span>

          <h1 className="mx-auto max-w-[900px] text-[40px]  leading-[1.1] tracking-[-1px] text-[#10163A] md:text-[62px]">
            Ask a Simple Question <br />
            About <span className="text-blue-700">Software Drivers</span>
          </h1>

          <p className="mx-auto mt-6 max-w-[760px] text-[16px] leading-8 text-[#33415f] md:text-[18px]">
            Share the driver topic you want to understand. You can ask about
            display, sound, WiFi, printer, USB, storage, or general device
            connection basics.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {["Display", "Audio", "WiFi", "Printer", "USB", "Storage"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/85 px-5 py-2 text-[14px] font-medium text-[#17213f] shadow-sm"
                >
                  {item} Drivers
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 lg:grid-cols-[38%_62%]">
          {/* Left Info */}
          <div className="rounded-[10px] bg-blue-700 px-8 py-9 text-white shadow-[0_28px_55px_rgba(37,99,235,0.22)] md:p-10">
            <div className="mb-8">
              <MessageSquare size={42} />
            </div>

            <h2 className="mb-5 text-[32px] leading-[1.15]">
              Share Your Learning Topic
            </h2>

            <p className="mb-8 text-[15px] leading-8 text-white/85">
              This page is for educational questions only. Write the driver topic
              you want to learn about, and keep your message simple and clear.
            </p>

            <div className="space-y-4">
              {[
                "Understand what a driver does",
                "Learn common device topics",
                "Ask beginner-friendly questions",
                "Keep the message educational",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 size={19} className="mt-1 shrink-0" />
                  <span className="text-[15px] leading-6 text-white/90">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="mailto:info@nexevonix.com"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-white px-6 py-4 text-[14px] font-semibold text-blue-700"
            >
              <Mail size={17} />
              info@nexevonix.com
            </a>
          </div>

          {/* Form */}
          <div className="rounded-[10px] bg-[#f3f6fb] p-6 shadow-[0_14px_35px_rgba(15,23,42,0.07)] md:p-10 lg:p-12">
            <div className="mb-9">
              <h2 className="mb-4 text-[34px]  text-[#10163A]">
                Send a Question
              </h2>

              <p className="max-w-[650px] text-[16px] leading-7 text-[#526477]">
                Fill out the form with your driver learning topic. This is for
                general education, not software download or installation help.
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <input
                  required
                  name="firstName"
                  type="text"
                  placeholder="First name"
                  className="w-full rounded-md border border-[#dce3ee] bg-white px-5 py-4 outline-none transition focus:border-blue-700"
                />

                <input
                  required
                  name="lastName"
                  type="text"
                  placeholder="Last name"
                  className="w-full rounded-md border border-[#dce3ee] bg-white px-5 py-4 outline-none transition focus:border-blue-700"
                />
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="Email address"
                  className="w-full rounded-md border border-[#dce3ee] bg-white px-5 py-4 outline-none transition focus:border-blue-700"
                />

                <select
                  required
                  name="category"
                  defaultValue=""
                  className="w-full rounded-md border border-[#dce3ee] bg-white px-5 py-4 outline-none transition focus:border-blue-700"
                >
                  <option value="" disabled>
                    Select a topic
                  </option>
                  <option value="Driver Basics">Driver Basics</option>
                  <option value="Display Drivers">Display Drivers</option>
                  <option value="Audio Drivers">Audio Drivers</option>
                  <option value="Network Drivers">Network Drivers</option>
                  <option value="Printer Drivers">Printer Drivers</option>
                  <option value="USB Drivers">USB Drivers</option>
                  <option value="Storage Drivers">Storage Drivers</option>
                  <option value="Other Driver Topic">Other Driver Topic</option>
                </select>
              </div>

              <textarea
                required
                name="message"
                rows="5"
                placeholder="Write the driver topic you want to learn about..."
                className="w-full resize-none rounded-md border border-[#dce3ee] bg-white px-5 py-4 outline-none transition focus:border-blue-700"
              />

              <button
                disabled={isSubmitting}
                aria-label="send driver learning question"
                className="inline-flex items-center justify-center gap-3 rounded-md bg-blue-700 px-9 py-4 text-[15px] font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <>
                    Send Question
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </section>
  );
};

export default AskSection;