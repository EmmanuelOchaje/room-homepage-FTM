import React from "react";
import ImageCont from "./ImageComp";
import aboutImgdk from "../../images/image-about-dark.jpg";
import aboutImglh from "../../images/image-about-light.jpg";

const About = (props) => {
  return (
    <div className="grid grid-cols-3">
      <ImageCont prop={aboutImgdk} />
      <div className=" py-10 px-6 md:px-2">
        <h2 className="tracking-[.5rem] text-xs uppercase font-extrabold">
          about our furniture
        </h2>
        <p className="text-[#a1a1a1ff] mt-3 text-left text-balance">
          Our multifunctional collection blends design and function to suit your
          individual taste. Make each room unique, or pick a cohesive theme that
          best express you interests and what inspires you. Find the furniture
          pieces you need, from traditional to contemporary styles or anything
          in between. Product specialists are available to help you create your
          dream space.
        </p>
      </div>
      <ImageCont prop={aboutImglh} />
    </div>
  );
};

export default About;
