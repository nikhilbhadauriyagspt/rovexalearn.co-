import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    image: "/banner_02.avif",
    alt: "Software drivers learning banner",
  },
  {
    image: "/banner_01.avif",
    alt: "Computer driver education banner",
  },
];

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-white">
      <div className="relative w-full h-auto">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`transition-opacity duration-[1200ms] ease-in-out ${
              activeSlide === index ? "relative z-10 opacity-100" : "absolute inset-0 z-0 opacity-0"
            }`}
          >
            <Link to="/about" className="block w-full cursor-pointer group">
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-auto block "
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </Link>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Hero;