import React from "react";
import type { LogoProps } from "./Logo.types";

const Logo: React.FC<LogoProps> = ({ title }) => {
  return (
    <h1 className="text-white font-semibold dark:text-red-700 text-lg sm:text-2xl tracking-wide">
      {title}
    </h1>
  );
};

export default Logo;
