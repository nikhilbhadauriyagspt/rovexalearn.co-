import React from "react";
import { Link } from "react-router-dom";

const FeatureBanners = () => {
  const banners = [
    { image: "/ban1.avif" },
    { image: "/ban2.avif" },
    { image: "/ban3.avif" }
  ];

  return (
    <section className="w-full py-8 bg-white">
      <div className="mx-auto max-w-[1900px] px-5 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {banners.map((banner, index) => (
            <Link 
              key={index} 
              to="/about"
              className="relative overflow-hidden  shadow-sm block cursor-pointer transition-opacity hover:opacity-95"
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={banner.image}
                  alt="Feature Banner"
                  className="h-full w-full object-cover"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureBanners;


