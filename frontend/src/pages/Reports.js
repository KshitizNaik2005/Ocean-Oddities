import React from "react";

export default function Reports() {
  return (
    <div className="space-y-8 animate-fadeIn">
      <h1 className="text-3xl font-bold text-white drop-shadow-lg">📑 Reports & Export</h1>

      {/* Generate New Report */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-8 rounded-2xl shadow-lg">
        <p className="text-white/90">Generate downloadable reports for decision makers.</p>
        <button className="mt-4 px-6 py-3 bg-marine-600 hover:bg-marine-700 text-white rounded-lg transition shadow-lg hover:scale-105">
          ⬇ Download PDF Report
        </button>
      </div>

      {/* Past Reports */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-8 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold text-white mb-4">📜 Past Reports</h2>
        <ul className="space-y-2 text-white/90">
          <li>📄 Fisheries_Insights_Jan2025.pdf</li>
          <li>📄 Ocean_Temperature_Trends_2024.pdf</li>
        </ul>
      </div>
    </div>
  );
}
