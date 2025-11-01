import React from "react";
import type { LoadingProps } from "./Loading.types";

const Loading: React.FC<LoadingProps> = ({ label }) => {
  return (
    <div className="flex flex-col justify-center items-center h-64 text-gray-500">
      <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-3"></div>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  );
};

export default Loading;
