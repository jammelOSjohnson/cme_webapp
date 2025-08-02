import React from "react";
import Image from "next/image";
import HeroImage from "../images/Hero Image.jpg";

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src={HeroImage}
        alt="Delivery background"
        className="absolute inset-0 h-full w-full object-cover z-0"
        height={1079}
        width={1920}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-30 z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-center h-full px-6 md:px-8 text-white max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight max-w-2xl">
          Fastest, safest and best delivery for your goods
        </h1>
        <p className="text-lg mb-8 max-w-xl text-gray-200">
          The best choice for the delivery of your package that require speed,
          security during delivery and has many other features
        </p>

        {/* Input + Button */}
        <div className="bg-white rounded-md flex flex-col sm:flex-row items-center py-3 px-2 gap-4 w-full max-w-lg">
          <input
            name="trackingNumber"
            type="text"
            placeholder="Track your package now!"
            className="w-full px-4 py-3 rounded-md text-black outline-none"
          />
          <button className="w-3/6 bg-indigo-700 hover:bg-indigo-700 hover:cursor-pointer text-white font-semibold px-6 py-3 rounded-md transition">
            Track now
          </button>
        </div>

        {/* Stats */}
        <div className="flex gap-10 mt-10 text-white font-medium text-sm sm:text-base">
          <div>
            <span className="text-2xl font-bold">2500+</span>
            <p>People trust us</p>
          </div>
          <div>
            <span className="text-2xl font-bold">35K+</span>
            <p>delivery was successful</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
