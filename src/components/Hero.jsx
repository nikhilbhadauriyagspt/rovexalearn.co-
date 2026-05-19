import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white font-['Poppins']">
      <Link to="/about" className="block w-full cursor-pointer">
        <div className="w-full">
          <img
            src="/ban_01.avif"
            alt="Software Driver Education Banner"
            className="block h-auto w-full object-contain"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </Link>
    </section>
  );
};

export default Hero;