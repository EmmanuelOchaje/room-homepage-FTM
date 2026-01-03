"use client";
import React, { useState } from "react";
import Nav from "./nav";
import Image from "next/image";
import mobile1 from "../../images/mobile-image-hero-1.jpg";
import mobile2 from "../../images/mobile-image-hero-2.jpg";
import mobile3 from "../../images/mobile-image-hero-3.jpg";
import desktop1 from "../../images/desktop-image-hero-1.jpg";
import desktop2 from "../../images/desktop-image-hero-2.jpg";
import desktop3 from "../../images/desktop-image-hero-3.jpg";
import right from "../../images/icon-angle-right.svg";
import left from "../../images/icon-angle-left.svg";
import Discover from "./discover";

const cars = [
  {
    mobile: mobile1,
    desktop: desktop1,
  },
  {
    mobile: mobile2,
    desktop: desktop2,
  },
  {
    mobile: mobile3,
    desktop: desktop3,
  },
];

const Hero = (props) => {
  const [slide, setSlide] = useState(0);

  function next() {
    setSlide((prev) => (prev + 1) % cars.length);
  }
  function prev() {
    setSlide((prev) => (prev - 1 + cars.length) % cars.length);
  }

  return (
    <div>
      <div className="relative md:flex">
        <Nav />
        {/* carousel */}
        <div className="max-w-full mdmax-w-xs relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in"
            style={{ transform: `translateX(-${slide * 100}%)` }}
          >
            {cars.map((item, index) => (
              <>
                <Image
                  key={index}
                  src={item.mobile}
                  alt=""
                  className="w-full block md:hidden object-cover shrink-0"
                />
                <Image
                  key={index}
                  src={item.desktop}
                  alt=""
                  className="w-full md:block hidden object-cover shrink-0"
                />
              </>
            ))}
          </div>

          {/* Navigation buttons */}
          <div className="absolute md:hidden bottom-0 right-0 flex">
            <button
              className="bg-black py-5 px-7 cursor-pointer hover:bg-gray-800 focus:outline-none"
              onClick={prev}
            >
              <Image src={left} alt="Previous" />
            </button>
            <button
              className="bg-black py-5 px-7 cursor-pointer hover:bg-gray-800 focus:outline-none"
              onClick={next}
            >
              <Image src={right} alt="Next" />
            </button>
          </div>
        </div>
        <Discover next={next} prev={prev} />
      </div>
    </div>
  );
};

export default Hero;
