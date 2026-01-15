import React, { useState } from "react";

export default function Classification() {
  const [species, setSpecies] = useState(null);

  const handleFile = () => {
    setSpecies("🎉 Identified: Sardinella longiceps (Indian Oil Sardine)");
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <h1 className="text-3xl font-bold text-white drop-shadow-lg">🐟 Species Classification</h1>

      <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-10 rounded-2xl shadow-lg border-dashed text-center hover:scale-105 transition">
        <input type="file" id="classifyUpload" className="hidden" onChange={handleFile} />
        <label
          htmlFor="classifyUpload"
          className="cursor-pointer px-6 py-3 bg-marine-600 text-white rounded-lg hover:bg-marine-700 transition shadow-md"
        >
          Upload Otolith / DNA File
        </label>
        {species && <p className="mt-4 text-white">{species}</p>}
      </div>
    </div>
  );
}
