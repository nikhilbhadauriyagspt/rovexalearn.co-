import {
  Mail,
  ArrowRight,
  CheckCircle2,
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
      site_origin: "nexleartown.co",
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
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white">
            <CheckCircle2 size={18} />
          </span>
          <div>
            <p className="text-[14px] font-semibold text-[#061735]">
              Question Sent
            </p>
            <p className="text-[12px] text-[#475467]">
              Your learning topic has been received.
            </p>
          </div>
        </div>
      </div>

      {/* SIMPLE HERO */}
      <section className="relative bg-[#f4f8ff] px-6 pb-20 pt-36 text-center">
        <div className="absolute left-[-120px] top-20 h-[280px] w-[280px] rounded-full bg-blue-100/80" />
        <div className="absolute right-[-120px] bottom-[-90px] h-[300px] w-[300px] rounded-full bg-cyan-100/70" />

        <div className="relative z-10 mx-auto max-w-[850px]">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-[13px] font-semibold uppercase tracking-wide text-blue-700">
            <BookOpen size={16} />
            Ask a Learning Question
          </span>

          <h1 className="text-[36px] font-semibold leading-[1.15] tracking-[-0.5px] text-[#061735] md:text-[52px]">
            Have Questions About Software Drivers?
          </h1>

          <p className="mx-auto mt-6 max-w-[720px] text-[16px] leading-8 text-[#475467]">
            Share a simple educational question about driver basics, device
            communication, or common hardware-related software topics.
          </p>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-[980px]">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wide text-blue-600">
              <Send size={15} />
              Question Form
            </span>

            <h2 className="text-[32px] font-semibold leading-tight text-[#061735] md:text-[42px]">
              Send Your Question
            </h2>

            <p className="mx-auto mt-4 max-w-[640px] text-[15px] leading-7 text-[#475467]">
              This form is only for learning-based questions about software
              drivers and device communication topics.
            </p>
          </div>

          <div className="rounded-[30px] border border-slate-100 bg-white p-7 shadow-[0_24px_70px_rgba(15,23,42,0.07)] md:p-10">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <input
                  required
                  name="firstName"
                  type="text"
                  placeholder="First name"
                  className="h-[56px] w-full rounded-2xl border border-[#dce3ee] bg-[#f8fbff] px-5 text-[14px] outline-none transition focus:border-blue-600"
                />

                <input
                  required
                  name="lastName"
                  type="text"
                  placeholder="Last name"
                  className="h-[56px] w-full rounded-2xl border border-[#dce3ee] bg-[#f8fbff] px-5 text-[14px] outline-none transition focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="Email address"
                  className="h-[56px] w-full rounded-2xl border border-[#dce3ee] bg-[#f8fbff] px-5 text-[14px] outline-none transition focus:border-blue-600"
                />

                <select
                  required
                  name="category"
                  defaultValue=""
                  className="h-[56px] w-full rounded-2xl border border-[#dce3ee] bg-[#f8fbff] px-5 text-[14px] outline-none transition focus:border-blue-600"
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
                  <option value="Other Driver Topic">Other Driver Topic</option>
                </select>
              </div>

              <textarea
                required
                name="message"
                rows="6"
                placeholder="Example: I want to understand what a graphics driver does..."
                className="w-full resize-none rounded-2xl border border-[#dce3ee] bg-[#f8fbff] px-5 py-5 text-[14px] outline-none transition focus:border-blue-600"
              />

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-2 text-[13px] text-[#475467]">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  Educational questions only.
                </p>

                <button
                  disabled={isSubmitting}
                  aria-label="send driver learning question"
                  className="inline-flex h-[54px] items-center justify-center gap-3 rounded-full bg-blue-600 px-8 text-[15px] font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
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
              </div>
            </form>
          </div>

          <div className="mt-8 text-center">
            <a
              href="mailto:info@nexleartown.co"
              className="inline-flex items-center gap-2 text-[14px] font-semibold p-5 bg-white rounded-2xl border-2 text-blue-600 hover:text-blue-700"
            >
              <Mail size={16} />
              info@nexleartown.co
            </a>
          </div>
        </div>
      </section>
    </section>
  );
};

export default AskSection;