import React, { useState } from "react";

export default function DataUpload() {
  const [fileName, setFileName] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    setFileName(file.name);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <h1 className="text-3xl font-bold text-white drop-shadow-lg">📂 Upload Marine Data</h1>

      {/* Upload Box */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-10 rounded-2xl shadow-lg border-dashed text-center hover:scale-105 transition">
        <input type="file" id="fileUpload" className="hidden" onChange={handleFile} />
        <label
          htmlFor="fileUpload"
          className="cursor-pointer px-6 py-3 bg-marine-600 text-white rounded-lg hover:bg-marine-700 transition shadow-md"
        >
          Choose File
        </label>
        {fileName && <p className="mt-4 text-white">✅ File selected: {fileName}</p>}
      </div>

      {/* Recent Uploads */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-8 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold text-white mb-4">📜 Recent Uploads</h2>
        <ul className="space-y-2 text-white/90">
          <li>🌊 ocean_data_2025.csv — ✅ Validated</li>
          <li>🐟 fisheries_2024.csv — ✅ Cleaned</li>
          <li>🧬 dna_sequences.fasta — ✅ Indexed</li>
        </ul>
      </div>
    </div>
  );
}
