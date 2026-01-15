import React, { useState } from "react";

export default function FileUploader() {
  const [fileName, setFileName] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      setProgress(0);

      // Fake progress animation
      let i = 0;
      const interval = setInterval(() => {
        i += 10;
        if (i <= 100) setProgress(i);
        else clearInterval(interval);
      }, 200);
    }
  };

  return (
    <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-8 rounded-2xl shadow-lg text-center">
      <input type="file" id="fileUploader" className="hidden" onChange={handleFile} />
      <label
        htmlFor="fileUploader"
        className="cursor-pointer px-6 py-3 bg-marine-600 text-white rounded-lg hover:bg-marine-700 transition shadow-md"
      >
        Choose File
      </label>

      {fileName && (
        <div className="mt-4">
          <p className="text-white">📂 {fileName}</p>
          <div className="w-full bg-white/30 rounded-full mt-2">
            <div
              className="bg-marine-500 text-xs leading-none py-1 text-center text-white rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            >
              {progress}%
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
