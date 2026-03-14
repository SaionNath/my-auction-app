import React from "react";
import navImg from "../../assets/images/logo.png";
import coinImg from "../../assets/images/dollar-1.png";

const Navbar = ({ balance }) => {
  return (
    <div className="navbar max-w-[1350px] mx-auto my-5">
      <div className="flex-1">
        <a className="text-xl">
          <img className="w-[70px] h-[70px]" src={navImg} alt="" />
        </a>
      </div>
      <div className="flex items-center">
        <span>{balance}</span>
        <span className="mx-1"> coin</span>
        <img src={coinImg} alt="" />
      </div>
    </div>
  );
};

export default Navbar;
