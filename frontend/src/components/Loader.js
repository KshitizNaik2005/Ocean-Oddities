import React from "react";

export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="relative flex space-x-2">
        <div className="w-4 h-4 bg-cyan-400 rounded-full animate-bounce"></div>
        <div className="w-4 h-4 bg-blue-500 rounded-full animate-bounce delay-150"></div>
        <div className="w-4 h-4 bg-indigo-500 rounded-full animate-bounce delay-300"></div>
      </div>
    </div>
  );
}
