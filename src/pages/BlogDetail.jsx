import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../blogData";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Share2,
  CheckCircle2,
  ChevronLeft,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { useEffect, useState } from "react";

const BlogDetail = () => {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === parseInt(id));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);

    setTimeout(() => setCopied(false), 3000);
  };

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white pt-44 font-['Poppins']">
        <h2 className="mb-4 text-3xl  text-[#08104d]">
          Article not found
        </h2>

        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-[13px]  uppercase tracking-[0.15em] text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to articles
        </Link>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-white pb-24 pt-32 font-['Poppins']">
      
      {/* Toast */}
      <div
        className={`fixed bottom-6 right-6 z-[100] transition-all duration-500 ${
          copied
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-12 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 bg-white px-5 py-4 shadow-[0_18px_45px_rgba(15,23,42,0.12)]">
          <span className="flex h-10 w-10 items-center justify-center bg-blue-600 text-white">
            <CheckCircle2 size={18} />
          </span>

          <div>
            <p className="text-[14px] font-semibold text-[#08104d]">
              Link copied
            </p>

            <p className="text-[12px] text-[#64748b]">
              Ready to share
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1150px] px-6">
        {/* Back */}
        <Link
          to="/blog"
          className="mb-10 inline-flex items-center gap-2 text-[13px]  uppercase tracking-[0.12em] text-blue-600 transition hover:gap-3"
        >
          <ChevronLeft size={16} />
          Back to Articles
        </Link>

        {/* Header Card */}
        <div className="border border-[#e8eefb] bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.05)] md:p-12">
          <div className="mb-5 inline-flex items-center gap-2 bg-blue-50 px-5 py-2 text-[13px]  uppercase tracking-wide text-blue-600">
            <BookOpen size={16} />
            Driver Learning Article
          </div>

          <div className="mb-7 flex flex-wrap items-center gap-5 text-[13px] font-semibold text-[#64748b]">
            <span className="flex items-center gap-2">
              <Calendar size={15} className="text-blue-600" />
              {post.date}
            </span>

            <span className="flex items-center gap-2">
              <Clock size={15} className="text-blue-600" />
              {post.readTime}
            </span>
          </div>

          <h1 className="max-w-[1000px] text-[38px]  leading-[1.1] tracking-[-1px] text-[#08104d] md:text-[40px]">
            {post.title}
          </h1>

          <p className="mt-7 max-w-[760px] text-[17px] leading-8 text-[#5b6785]">
            {post.excerpt}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-[#eef3fb] pt-7">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center bg-blue-50 text-[15px]  text-blue-600">
                {post.author?.charAt(0)}
              </div>

              <div>
                <p className="text-[15px]  text-[#08104d]">
                  {post.author}
                </p>

                <p className="text-[13px] text-[#64748b]">
                  Educational Content Writer
                </p>
              </div>
            </div>

            <button
              onClick={handleShare}
              className="flex h-12 w-12 items-center justify-center border border-[#dce3ee] bg-white text-[#64748b] transition hover:border-blue-600 hover:text-blue-600"
            >
              <Share2 size={18} />
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-10 overflow-hidden border border-[#e8eefb] bg-[#f8fbff] p-4 shadow-[0_18px_50px_rgba(15,23,42,0.05)]">
          <img
            loading="lazy"
            src={post.image}
            alt={post.title}
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="mx-auto mt-16 max-w-[900px]">
          <div
            className="blog-content prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Footer CTA */}
          <div className="mt-20 border border-[#e8eefb] bg-[#f8fbff] p-10 text-center shadow-[0_18px_50px_rgba(15,23,42,0.05)] md:p-14">
            <div className="mx-auto flex h-[74px] w-[74px] items-center justify-center bg-blue-600 text-white">
              <BookOpen size={34} />
            </div>

            <h2 className="mt-8 text-[32px]  leading-tight text-[#08104d] md:text-[35px]">
              Continue Learning About Software Drivers
            </h2>

            <p className="mx-auto mt-5 max-w-[620px] text-[16px] leading-8 text-[#5b6785]">
              Explore more beginner-friendly educational articles about device
              communication and software driver basics.
            </p>

            <Link
              to="/blog"
              className="mt-9 inline-flex h-[56px] items-center gap-3 bg-blue-600 px-9 text-[14px]  uppercase text-white transition hover:bg-blue-700"
            >
              Read More Articles
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>

      {/* BLOG CONTENT STYLING */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .blog-content h2 {
              font-size: 2rem;
              line-height: 1.2;
              font-weight: 700;
              color: #08104d;
              margin-top: 3.5rem;
              margin-bottom: 1.5rem;
            }

            .blog-content p {
              font-size: 1rem;
              line-height: 2;
              color: #5b6785;
              margin-bottom: 1.5rem;
            }

            .blog-content ul {
              margin-top: 1.5rem;
              margin-bottom: 2rem;
              padding-left: 0;
              list-style: none;
            }

            .blog-content li {
              position: relative;
              padding-left: 1.6rem;
              margin-bottom: 1rem;
              font-size: 1rem;
              line-height: 1.9;
              color: #5b6785;
            }

            .blog-content li::before {
              content: "";
              position: absolute;
              left: 0;
              top: 0.8rem;
              width: 7px;
              height: 7px;
              border-radius: 999px;
              background: #2563eb;
            }

            .blog-content strong {
              color: #08104d;
              font-weight: 700;
            }
          `,
        }}
      />
    </div>
  );
};

export default BlogDetail;