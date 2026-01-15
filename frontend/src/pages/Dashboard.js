

// import React, { useEffect, useState } from "react";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import { Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";

// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend
// );

// export default function Dashboard() {
//   const [backendMessage, setBackendMessage] = useState("Loading...");

//   // ML Predictions
//   const [oceanPrediction, setOceanPrediction] = useState("...");
//   const [otolithPrediction, setOtolithPrediction] = useState("...");
//   const [ednaPrediction, setEdnaPrediction] = useState("...");

//   // Example static input for predictions
//   const oceanInput = { temperature: 28, salinity: 35, chlorophyll: 2.5, dissolved_oxygen: 5 };
//   const otolithInput = { age: 3, otolith_length: 3.0, otolith_width: 1.5, otolith_weight: 0.1, fish_length: 13.5, fish_weight: 18 };
//   const ednaInput = { temperature: 28, pH: 7.5, oxygen: 5, nitrates: 0.3, phosphates: 0.05 };

//   useEffect(() => {
//     // Backend test route
//     fetch("http://localhost:5000/api/test")
//       .then((res) => res.json())
//       .then((result) => setBackendMessage(result.message))
//       .catch(() => setBackendMessage("❌ Could not connect to backend"));

//     // Fetch ML predictions
//     const fetchPrediction = async (endpoint, input, setState) => {
//       try {
//         const res = await fetch(`http://127.0.0.1:8000/${endpoint}/predict`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(input),
//         });
//         const data = await res.json();
//         setState(data.prediction); // Use 'prediction' key from API
//       } catch {
//         setState("Error");
//       }
//     };

//     fetchPrediction("ocean", oceanInput, setOceanPrediction);
//     fetchPrediction("otolith", otolithInput, setOtolithPrediction);
//     fetchPrediction("edna", ednaInput, setEdnaPrediction);
//   }, []);

//   const chartData = {
//     labels: ["2019", "2020", "2021", "2022", "2023"],
//     datasets: [
//       {
//         label: "Fish Stock Index",
//         data: [120, 150, 170, 140, 180],
//         borderColor: "#0077b6",
//         backgroundColor: "rgba(0,119,182,0.2)",
//       },
//     ],
//   };

//   return (
//     <div className="space-y-6">
//       <h1 className="text-white text-4xl">Dashboard Loaded 🚀</h1>
//       <p className="text-green-400 text-lg font-semibold">
//         Backend Status: {backendMessage}
//       </p>

//       <h1 className="text-2xl font-bold text-marine-700">
//         🌊 Ocean Monitoring Dashboard
//       </h1>

//       {/* KPI Widgets */}
//       <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
//         <div className="bg-gradient-to-r from-marine-500 to-marine-700 text-white p-6 rounded-xl shadow-lg">
//           <h2 className="text-lg">Ocean Biodiversity</h2>
//           <p className="text-3xl font-bold mt-2">{oceanPrediction}</p>
//         </div>
//         <div className="bg-gradient-to-r from-green-400 to-green-600 text-white p-6 rounded-xl shadow-lg">
//           <h2 className="text-lg">Otolith Growth</h2>
//           <p className="text-3xl font-bold mt-2">{otolithPrediction}</p>
//         </div>
//         <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-6 rounded-xl shadow-lg">
//           <h2 className="text-lg">eDNA Species</h2>
//           <p className="text-3xl font-bold mt-2">{ednaPrediction}</p>
//         </div>

//         {/* Original static widgets */}
//         <div className="bg-gradient-to-r from-marine-500 to-marine-700 text-white p-6 rounded-xl shadow-lg">
//           <h2 className="text-lg">Species Monitored</h2>
//           <p className="text-3xl font-bold mt-2">1,245</p>
//         </div>
//         <div className="bg-gradient-to-r from-green-400 to-green-600 text-white p-6 rounded-xl shadow-lg">
//           <h2 className="text-lg">Healthy Zones</h2>
//           <p className="text-3xl font-bold mt-2">86%</p>
//         </div>
//         <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white p-6 rounded-xl shadow-lg">
//           <h2 className="text-lg">Critical Alerts</h2>
//           <p className="text-3xl font-bold mt-2">5</p>
//         </div>
//       </div>

//       {/* Map + Chart */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="h-80 rounded-xl overflow-hidden shadow-lg">
//           <MapContainer center={[20.5937, 78.9629]} zoom={4} style={{ height: "100%", width: "100%" }}>
//             <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
//             <Marker position={[9.9312, 76.2673]}><Popup>CMLRE Kochi - Marine Research Site</Popup></Marker>
//             <Marker position={[19.076, 72.8777]}><Popup>Mumbai Coast Monitoring</Popup></Marker>
//           </MapContainer>
//         </div>

//         <div className="bg-white rounded-xl shadow-lg p-4">
//           <h2 className="text-lg font-semibold text-marine-700 mb-2">Fish Stock Trend</h2>
//           <Line data={chartData} />
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useNavigate } from "react-router-dom";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const [backendMessage, setBackendMessage] = useState("Loading...");
  const navigate = useNavigate();

  useEffect(() => {
    // Backend test route
    fetch("http://localhost:5000/api/test")
      .then((res) => res.json())
      .then((result) => setBackendMessage(result.message))
      .catch(() => setBackendMessage("❌ Could not connect to backend"));
  }, []);

  const chartData = {
    labels: ["2019", "2020", "2021", "2022", "2023"],
    datasets: [
      {
        label: "Fish Stock Index",
        data: [120, 150, 170, 140, 180],
        borderColor: "#0077b6",
        backgroundColor: "rgba(0,119,182,0.2)",
      },
    ],
  };

  return (
    <div className="space-y-6">
      <h1 className="text-white text-4xl">Dashboard Loaded 🚀</h1>
      <p className="text-green-400 text-lg font-semibold">
        Backend Status: {backendMessage}
      </p>

      <h1 className="text-2xl font-bold text-marine-700">
        🌊 Ocean Monitoring Dashboard
      </h1>

      {/* Predict Button */}
      <button
        onClick={() => navigate("/dash/predictions")}
        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-2xl shadow-lg transition-all duration-300"
      >
        Go to AI Predictions
      </button>

      {/* Map + Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="h-80 rounded-xl overflow-hidden shadow-lg">
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={4}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <Marker position={[9.9312, 76.2673]}>
              <Popup>CMLRE Kochi - Marine Research Site</Popup>
            </Marker>
            <Marker position={[19.076, 72.8777]}>
              <Popup>Mumbai Coast Monitoring</Popup>
            </Marker>
          </MapContainer>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4">
          <h2 className="text-lg font-semibold text-marine-700 mb-2">
            Fish Stock Trend
          </h2>
          <Line data={chartData} />
        </div>
      </div>
    </div>
  );
}
