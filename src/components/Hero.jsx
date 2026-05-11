import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="w-full">
      <Link to="/about" className="block w-full cursor-pointer">
        <div className="w-full">
          <img
            src="/hero.avif"
            alt="Banner"
            className="w-full h-auto block"
            loading="eager"
          />
        </div>
      </Link>
    </section>
  );
};

export default Hero;