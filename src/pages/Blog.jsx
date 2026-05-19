import {
  ArrowRight,
  Clock,
  Calendar,
  CheckCircle2,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../blogData";

const BlogCard = ({ post }) => {
  return (
    <Link
      to={`/blog/${post.id}`}
      className="group block h-full border border-[#e8eefb] bg-white p-5 shadow-[0_14px_40px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_24px_65px_rgba(37,99,235,0.12)]"
    >
      <div className="mb-5 overflow-hidden bg-[#f4f8ff]">
        <img
          loading="lazy"
          src={post.image}
          alt={post.title}
          className="h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-4 text-[12px] font-semibold text-[#64748b]">
        <span className="flex items-center gap-2">
          <Calendar size={14} className="text-blue-600" />
          {post.date}
        </span>

        <span className="flex items-center gap-2">
          <Clock size={14} className="text-blue-600" />
          {post.readTime}
        </span>
      </div>

      <h2 className="mb-4 text-[22px]  leading-snug text-[#08104d] transition group-hover:text-blue-600">
        {post.title}
      </h2>

      <p className="mb-6 line-clamp-3 text-[15px] leading-7 text-[#5b6785]">
        {post.excerpt}
      </p>

      <span className="inline-flex items-center gap-2 text-[13px]  uppercase tracking-[0.08em] text-blue-600">
        Read More
        <ArrowRight size={16} className="transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
};

const Blog = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setEmail("");
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1000);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-white pt-36 pb-24 font-['Poppins']">
      <section className="relative px-6">
        

        <div className="relative z-10 mx-auto max-w-[1450px]">
          <div className="mb-16 text-center">
            <div className="mb-5 inline-flex items-center gap-2 bg-blue-50 px-5 py-2 text-[13px]  uppercase tracking-wide text-blue-600">
              <BookOpen size={16} />
              Driver Learning Articles
            </div>

            <h1 className="mx-auto max-w-[950px] text-[42px]  leading-[1.1] tracking-[-1.5px] text-[#08104d] md:text-[40px]">
              Simple Software Driver Guides and Learning Notes
            </h1>

            <p className="mx-auto mt-6 max-w-[760px] text-[17px] leading-8 text-[#5b6785]">
              Read beginner-friendly articles about software drivers, device
              communication, hardware basics, and common driver learning topics.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          <div className="mt-20 border border-[#e8eefb] bg-[#f8fbff] p-8 shadow-[0_18px_50px_rgba(15,23,42,0.05)] md:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <div className="mb-5 inline-flex items-center gap-2 bg-white px-4 py-2 text-[12px]  uppercase tracking-wide text-blue-600">
                  Learning Updates
                </div>

                <h2 className="text-[32px] leading-tight text-[#08104d] md:text-[40px]">
                  Get Simple Driver Learning Notes
                </h2>

                <p className="mt-4 max-w-[560px] text-[16px] leading-8 text-[#5b6785]">
                  Educational updates only — simple articles about software
                  driver topics and computer device basics.
                </p>
              </div>

              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="flex flex-col gap-4 sm:flex-row">
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="h-[56px] flex-1 border border-[#dce3ee] bg-white px-5 text-[14px] outline-none transition focus:border-blue-600"
                  />

                  <button
                    disabled={isSubmitting}
                    className="h-[56px] bg-blue-600 px-8 text-[14px]  uppercase text-white transition hover:bg-blue-700 disabled:opacity-60"
                  >
                    {isSubmitting ? "..." : "Subscribe"}
                  </button>
                </div>

                {isSuccess && (
                  <p className="flex items-center gap-2 text-[13px]  text-blue-600">
                    <CheckCircle2 size={16} />
                    Successfully subscribed.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;