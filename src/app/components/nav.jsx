import React from "react";
import Image from "next/image";
import logo from "../../images/logo.svg";

const Nav = (props) => {
  return (
    <div className="flex absolute top-10 left-7.5 w-fit h-fit inset-0 z-10">
      <div className="flex gap-1 md:hidden flex-col">
        <div className="border border-white w-5"></div>
        <div className="border w-5 border-white"></div>
        <div className="border w-5 border-white"></div>
      </div>
      <Image src={logo} className="ml-25 md:ml-10 w-18 h-4" />
      <div className="hidden cursor-pointer md:flex gap-5 ml-15 text-white">
        {["home", "shop", "about", "contact"].map((item) => (
          <button>{item}</button>
        ))}
      </div>
    </div>
  );
};

export default Nav;
