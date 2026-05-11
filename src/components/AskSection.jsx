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
      site_origin: "swiftclublearn.co",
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
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-white">
            <CheckCircle2 size={18} />
          </span>
          <div>
            <p className="text-[14px] font-semibold text-[#10163A]">
              Question Sent
            </p>
            <p className="text-[12px] text-[#5f6470]">
              Your learning topic has been received.
            </p>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="relative bg-[#f3f7ff] px-6 py-18">
        <div className="mx-auto grid max-w-[1350px] grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-medium text-blue-700 shadow-sm">
              <MessageSquare size={14} />
              Ask Swift Club Learn
            </span>

            <h1 className="max-w-[620px] text-[34px] leading-[1.1] text-[#10163A] md:text-[52px]">
              Have a Question About{" "}
              <span className="text-blue-700">Driver Topics?</span>
            </h1>

            <p className="mt-5 max-w-[610px] text-[15px] leading-8 text-[#526070]">
              Send us a simple learning question about software drivers,
              hardware connection basics, or common device driver topics.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {["Display", "Audio", "Network", "Printer"].map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-white px-5 py-6 text-center shadow-[0_14px_35px_rgba(15,23,42,0.05)]"
              >
                <BookOpen className="mx-auto mb-3 text-blue-700" size={24} />
                <p className="text-[14px] font-medium text-[#10163A]">
                  {item}
                </p>
                <p className="mt-1 text-[12px] text-[#6b7280]">Drivers</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Area */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-[1350px] grid-cols-1 gap-8 lg:grid-cols-[35%_65%]">
          {/* Left Info */}
          <div className="rounded-[26px] bg-[#10163A] p-8 text-white">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <MessageSquare size={26} />
            </div>

            <h2 className="mb-4 text-[26px] leading-snug">
              What to Ask About
            </h2>

            <p className="mb-7 text-[14px] leading-7 text-white/75">
              This form is for educational driver questions only. Keep your
              message focused on what you want to understand.
            </p>

            <div className="space-y-3">
              {[
                "What a specific driver does",
                "How devices connect with your computer",
                "Basic meaning of driver categories",
                "General learning topics only",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-blue-300"
                  />
                  <span className="text-[13px] leading-6 text-white/85">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="mailto:info@swiftclublearn.co"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-[13px] font-semibold text-blue-700"
            >
              <Mail size={15} />
              info@swiftclublearn.co
            </a>
          </div>

          {/* Form */}
          <div className="rounded-[26px] border border-blue-100 bg-[#f8fbff] p-7 md:p-10">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="mb-3 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wide text-blue-700">
                  <Send size={14} />
                  Question Form
                </span>

                <h2 className="text-[30px] leading-tight text-[#10163A] md:text-[38px]">
                  Send Your Topic
                </h2>
              </div>

              <p className="max-w-[420px] text-[14px] leading-7 text-[#526477]">
                Share a clear question about software driver learning.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <input
                  required
                  name="firstName"
                  type="text"
                  placeholder="First name"
                  className="h-[52px] w-full rounded-xl border border-[#dce3ee] bg-white px-5 text-[14px] outline-none transition focus:border-blue-700"
                />

                <input
                  required
                  name="lastName"
                  type="text"
                  placeholder="Last name"
                  className="h-[52px] w-full rounded-xl border border-[#dce3ee] bg-white px-5 text-[14px] outline-none transition focus:border-blue-700"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="Email address"
                  className="h-[52px] w-full rounded-xl border border-[#dce3ee] bg-white px-5 text-[14px] outline-none transition focus:border-blue-700"
                />

                <select
                  required
                  name="category"
                  defaultValue=""
                  className="h-[52px] w-full rounded-xl border border-[#dce3ee] bg-white px-5 text-[14px] outline-none transition focus:border-blue-700"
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
                rows="5"
                placeholder="Example: I want to understand what a graphics driver does..."
                className="w-full resize-none rounded-xl border border-[#dce3ee] bg-white px-5 py-4 text-[14px] outline-none transition focus:border-blue-700"
              />

              <button
                disabled={isSubmitting}
                aria-label="send driver learning question"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-3.5 text-[14px] font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <>
                    Submit Question
                    <ArrowRight size={16} />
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