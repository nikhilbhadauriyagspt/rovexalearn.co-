import {
  Mail,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  BookOpen,
  Send,
} from "lucide-react";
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
      site_origin: "civicbrightbranch.co",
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
        setTimeout(() => setIsSuccess(false), 4000);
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
    <section className="overflow-hidden bg-white font-['Poppins']">
      {/* Toast */}
      <div
        className={`fixed bottom-6 right-6 z-[100] transition-all duration-500 ${
          isSuccess
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-12 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_18px_45px_rgba(15,23,42,0.12)]">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400 text-white">
            <CheckCircle2 size={18} />
          </span>

          <div>
            <p className="text-[14px] font-semibold text-[#061735]">
              Question Sent
            </p>

            <p className="text-[12px] text-[#6b7596]">
              Your learning topic has been received.
            </p>
          </div>
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#5B2BE0] px-6 py-40">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4d5ef6] via-[#2b4ce0] to-[#2023d2]" />
        <div className="absolute -left-44 -top-52 h-[620px] w-[620px] rounded-full bg-white/5" />
        <div className="absolute left-[30%] top-[-260px] h-[620px] w-[620px] rounded-full bg-white/5" />
        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_42%,rgba(0,0,0,0.08)_42%,rgba(0,0,0,0.03)_100%)]" />

        <div className="relative z-10 mx-auto grid max-w-[1150px] grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left */}
          <div>
           

            <h1 className="max-w-[700px] text-[38px] font-semibold leading-[1.1] tracking-[-1px] text-white md:text-[40px]">
              Have Questions About Software Drivers?
            </h1>

            <p className="mt-6 max-w-[620px] text-[16px] leading-8 text-white/70">
              Share your learning question about driver topics, device
              communication, or common hardware-related software concepts.
            </p>

            
          </div>

          {/* Right */}
          <div className="relative flex justify-center lg:justify-end">
            <img
              src="/faq.png"
              alt="Ask about software drivers"
              className="w-full max-w-[420px] object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="bg-[#f4f4f6] px-6 py-24">
        <div className="mx-auto grid max-w-[1350px] grid-cols-1 gap-8 lg:grid-cols-[34%_66%]">
          {/* LEFT INFO */}
          <div className="rounded-[30px] bg-[#061735] p-9 text-white">
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
              <BookOpen size={30} />
            </div>

            <h2 className="mb-5 text-[32px] font-semibold leading-snug">
              What You Can Ask About
            </h2>

            <p className="mb-8 text-[15px] leading-8 text-white/70">
              This form is designed for educational questions related to
              software drivers and common hardware communication topics.
            </p>

            <div className="space-y-4">
              {[
                "Understanding what a driver does",
                "Learning how devices connect with a computer",
                "Simple explanations for driver categories",
                "General educational questions only",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-1 shrink-0 text-cyan-300"
                  />

                  <span className="text-[14px] leading-7 text-white/85">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="mailto:info@civicbrightbranch.co"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-blue-700"
            >
              <Mail size={16} />
              info@civicbrightbranch.co
            </a>
          </div>

          {/* FORM */}
          <div className="rounded-[30px] bg-white p-8 shadow-[0_22px_60px_rgba(15,23,42,0.06)] md:p-12">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="mb-3 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wide text-cyan-500">
                  <Send size={15} />
                  Question Form
                </span>

                <h2 className="text-[34px] font-semibold leading-tight text-[#061735] md:text-[44px]">
                  Send Your Question
                </h2>
              </div>

              <p className="max-w-[420px] text-[15px] leading-7 text-[#6b7596]">
                Share a simple learning question about software driver topics.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <input
                  required
                  name="firstName"
                  type="text"
                  placeholder="First name"
                  className="h-[56px] w-full rounded-2xl border border-[#dce3ee] bg-[#f8fbff] px-5 text-[14px] outline-none transition focus:border-blue-700"
                />

                <input
                  required
                  name="lastName"
                  type="text"
                  placeholder="Last name"
                  className="h-[56px] w-full rounded-2xl border border-[#dce3ee] bg-[#f8fbff] px-5 text-[14px] outline-none transition focus:border-blue-700"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="Email address"
                  className="h-[56px] w-full rounded-2xl border border-[#dce3ee] bg-[#f8fbff] px-5 text-[14px] outline-none transition focus:border-blue-700"
                />

                <select
                  required
                  name="category"
                  defaultValue=""
                  className="h-[56px] w-full rounded-2xl border border-[#dce3ee] bg-[#f8fbff] px-5 text-[14px] outline-none transition focus:border-blue-700"
                >
                  <option value="" disabled>
                    Select driver topic
                  </option>

                  <option value="Driver Basics">Driver Basics</option>
                  <option value="Display Drivers">Display Drivers</option>
                  <option value="Audio Drivers">Audio Drivers</option>
                  <option value="Network Drivers">Network Drivers</option>
                  <option value="Printer Drivers">Printer Drivers</option>
                  <option value="USB Drivers">USB Drivers</option>
                  <option value="Storage Drivers">Storage Drivers</option>
                  <option value="Other Driver Topic">
                    Other Driver Topic
                  </option>
                </select>
              </div>

              <textarea
                required
                name="message"
                rows="6"
                placeholder="Example: I want to understand what a graphics driver does..."
                className="w-full resize-none rounded-2xl border border-[#dce3ee] bg-[#f8fbff] px-5 py-5 text-[14px] outline-none transition focus:border-blue-700"
              />

              <button
                disabled={isSubmitting}
                aria-label="send driver learning question"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-cyan-400 px-8 py-4 text-[15px] font-semibold text-white transition hover:bg-cyan-300 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <>
                    Submit Question
                    <ArrowRight size={17} />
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