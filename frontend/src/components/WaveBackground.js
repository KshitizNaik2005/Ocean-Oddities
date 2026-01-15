import React from "react";

export default function WaveBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <svg
        className="w-full h-full animate-pulse opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#38bdf8"
          d="M0,224L40,197.3C80,171,160,117,240,122.7C320,128,400,192,480,208C560,224,640,192,720,165.3C800,139,880,117,960,128C1040,139,1120,181,1200,197.3C1280,213,1360,203,1400,197.3L1440,192L1440,0L0,0Z"
        ></path>
      </svg>
    </div>
  );
}
