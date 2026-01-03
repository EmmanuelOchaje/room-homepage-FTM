import React from "react";
import arrow from "../../images/icon-arrow.svg";
import Image from "next/image";
import right from "../../images/icon-angle-right.svg";
import left from "../../images/icon-angle-left.svg";

const Discover = ({ prev, next }) => {
  return (
    <div className="flex justify-center relative items-center">
      <div className="py-10 px-6 md:px-20">
        <h1 className="text-4xl font-extrabold md:text-balance leading-8 text-left">
          Discover innovative ways to decorate
        </h1>
        <p className="text-[#a1a1a1ff] my-5 text-left text-balance">
          We provide unmatched quality, comfort, and style for property owners
          across the country. Our expert combine form and function in bringing
          your vision to life. Create a room in your own style with our
          collection and make your property a reflection of you and what you
          love.{" "}
        </p>
        <button className="tracking-[.5rem] mt-8 uppercase flex gap-4 items-center">
          shop now <Image src={arrow} />
        </button>
      </div>
      <div className="absolute bottom-0 left-0 flex">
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
  );
};

export default Discover;
