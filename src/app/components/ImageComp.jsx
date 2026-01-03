import Image from "next/image";
import React from "react";

const ImageCont = ({ prop }) => {
  return <Image src={prop} className="w-fit" />;
};

export default ImageCont;
