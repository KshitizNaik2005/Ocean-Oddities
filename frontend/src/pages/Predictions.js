

// // // import React, { useState } from "react";

// // // export default function Predictions() {
// // //   const [oceanInput, setOceanInput] = useState({
// // //     temperature: "",
// // //     salinity: "",
// // //     chlorophyll: "",
// // //     dissolved_oxygen: "",
// // //   });

// // //   const [otolithInput, setOtolithInput] = useState({
// // //   age: "",
// // //   otolith_length: "",
// // //   otolith_width: "",
// // //   otolith_weight: "",
// // //   fish_length: "",
// // //   fish_weight: "",
// // // });


// // //   const [ednaInput, setEdnaInput] = useState({
// // //     temperature: "",
// // //     pH: "",
// // //     oxygen: "",
// // //     nitrates: "",
// // //     phosphates: "",
// // //   });

// // //   const [results, setResults] = useState({
// // //     ocean: null,
// // //     otolith: null,
// // //     edna: null,
// // //   });

// // //   const handleChange = (setter) => (e) => {
// // //     const { name, value } = e.target;
// // //     setter((prev) => ({ ...prev, [name]: value }));
// // //   };

// // //   const handlePredict = async (model) => {
// // //     let inputData;
// // //     let url = "";

// // //     if (model === "ocean") {
// // //       inputData = oceanInput;
// // //       url = "http://localhost:8000/ocean/predict";
// // //     } else if (model === "otolith") {
// // //       inputData = otolithInput;
// // //       url = "http://localhost:8000/otolith/predict";
// // //     } else if (model === "edna") {
// // //       inputData = ednaInput;
// // //       url = "http://localhost:8000/edna/predict";
// // //     }

// // //     try {
// // //       const res = await fetch(url, {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify(inputData),
// // //       });
// // //       const data = await res.json();
// // //       setResults((prev) => ({ ...prev, [model]: data.prediction }));
// // //     } catch (err) {
// // //       console.error(err);
// // //       setResults((prev) => ({ ...prev, [model]: "Error" }));
// // //     }
// // //   };

// // //   return (
// // //     <div className="space-y-8 animate-fadeIn">
// // //       <h1 className="text-3xl font-bold text-white drop-shadow-lg">🤖 AI Predictions</h1>

// // //       {/* Ocean Model */}
// // //       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
// // //         <h2 className="font-semibold text-marine-200">Ocean Biodiversity</h2>
// // //         <div className="grid grid-cols-2 gap-2 mt-2">
// // //           {["temperature", "salinity", "chlorophyll", "dissolved_oxygen"].map((field) => (
// // //             <input
// // //               key={field}
// // //               type="number"
// // //               name={field}
// // //               placeholder={field}
// // //               value={oceanInput[field]}
// // //               onChange={handleChange(setOceanInput)}
// // //               className="p-2 rounded-md text-black"
// // //             />
// // //           ))}
// // //         </div>
// // //         <button
// // //           onClick={() => handlePredict("ocean")}
// // //           className="mt-2 px-4 py-2 bg-marine-600 text-white rounded-md"
// // //         >
// // //           Predict Ocean
// // //         </button>
// // //         {results.ocean && <p className="mt-2 text-white">Prediction: {results.ocean}</p>}
// // //       </div>

// // //       {/* Otolith Model */}
// // //       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
// // //         <h2 className="font-semibold text-marine-200">Otolith Growth</h2>
// // //         <div className="grid grid-cols-2 gap-2 mt-2">
// // //           {["age", "length", "width", "weight"].map((field) => (
// // //             <input
// // //               key={field}
// // //               type="number"
// // //               name={field}
// // //               placeholder={field}
// // //               value={otolithInput[field]}
// // //               onChange={handleChange(setOtolithInput)}
// // //               className="p-2 rounded-md text-black"
// // //             />
// // //           ))}
// // //         </div>
// // //         <button
// // //           onClick={() => handlePredict("otolith")}
// // //           className="mt-2 px-4 py-2 bg-marine-600 text-white rounded-md"
// // //         >
// // //           Predict Otolith
// // //         </button>
// // //         {results.otolith && <p className="mt-2 text-white">Prediction: {results.otolith}</p>}
// // //       </div>

// // //       {/* eDNA Model */}
// // //       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
// // //         <h2 className="font-semibold text-marine-200">eDNA Species</h2>
// // //         <div className="grid grid-cols-2 gap-2 mt-2">
// // //           {["temperature", "pH", "oxygen", "nitrates", "phosphates"].map((field) => (
// // //             <input
// // //               key={field}
// // //               type="number"
// // //               name={field}
// // //               placeholder={field}
// // //               value={ednaInput[field]}
// // //               onChange={handleChange(setEdnaInput)}
// // //               className="p-2 rounded-md text-black"
// // //             />
// // //           ))}
// // //         </div>
// // //         <button
// // //           onClick={() => handlePredict("edna")}
// // //           className="mt-2 px-4 py-2 bg-marine-600 text-white rounded-md"
// // //         >
// // //           Predict eDNA
// // //         </button>
// // //         {results.edna && <p className="mt-2 text-white">Prediction: {results.edna}</p>}
// // //       </div>
// // //     </div>
// // //   );
// // // }



// // import React, { useState } from "react";

// // export default function Predictions() {
// //   // --- Ocean Model Inputs ---
// //   const [oceanInput, setOceanInput] = useState({
// //     temperature: "",
// //     salinity: "",
// //     chlorophyll: "",
// //     dissolved_oxygen: "",
// //   });
// //   const [oceanPrediction, setOceanPrediction] = useState(null);

// //   // --- Otolith Model Inputs ---
// //   const [otolithInput, setOtolithInput] = useState({
// //     age: "",
// //     otolith_length: "",
// //     otolith_width: "",
// //     otolith_weight: "",
// //     fish_length: "",
// //     fish_weight: "",
// //   });
// //   const [otolithPrediction, setOtolithPrediction] = useState(null);

// //   // --- eDNA Model Inputs ---
// //   const [ednaInput, setEdnaInput] = useState({
// //     temperature: "",
// //     pH: "",
// //     oxygen: "",
// //     nitrates: "",
// //     phosphates: "",
// //   });
// //   const [ednaPrediction, setEdnaPrediction] = useState(null);

// //   // --- Common API call function ---
// //   const handlePredict = async (model) => {
// //     let input, setPrediction;
// //     if (model === "ocean") {
// //       input = oceanInput;
// //       setPrediction = setOceanPrediction;
// //     } else if (model === "otolith") {
// //       input = otolithInput;
// //       setPrediction = setOtolithPrediction;
// //     } else if (model === "edna") {
// //       input = ednaInput;
// //       setPrediction = setEdnaPrediction;
// //     }

// //     try {
// //       const response = await fetch(`http://127.0.0.1:8000/${model}/predict`, {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify(input),
// //       });
// //       const data = await response.json();
// //       setPrediction(data.prediction);
// //     } catch (err) {
// //       console.error(`Error predicting ${model}:`, err);
// //       setPrediction("Error connecting to ML service");
// //     }
// //   };

// //   return (
// //     <div className="space-y-8 animate-fadeIn">
// //       <h1 className="text-3xl font-bold text-white drop-shadow-lg">
// //         🤖 AI Predictions
// //       </h1>

// //       {/* Ocean Model */}
// //       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
// //         <h2 className="font-semibold text-marine-200 text-lg">🌊 Ocean Biodiversity</h2>
// //         <div className="grid grid-cols-2 gap-4 mt-3">
// //           {["temperature", "salinity", "chlorophyll", "dissolved_oxygen"].map((key) => (
// //             <input
// //               key={key}
// //               type="number"
// //               placeholder={key}
// //               value={oceanInput[key]}
// //               onChange={(e) =>
// //                 setOceanInput({ ...oceanInput, [key]: parseFloat(e.target.value) })
// //               }
// //               className="p-2 rounded-lg text-black"
// //             />
// //           ))}
// //         </div>
// //         <button
// //           onClick={() => handlePredict("ocean")}
// //           className="mt-4 bg-marine-600 text-white px-4 py-2 rounded-lg hover:bg-marine-700 transition"
// //         >
// //           Predict Ocean Biodiversity
// //         </button>
// //         {oceanPrediction !== null && (
// //           <p className="mt-2 text-white">Prediction: {oceanPrediction}</p>
// //         )}
// //       </div>

// //       {/* Otolith Model */}
// //       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
// //         <h2 className="font-semibold text-marine-200 text-lg">🐟 Otolith Growth</h2>
// //         <div className="grid grid-cols-2 gap-4 mt-3">
// //           {Object.keys(otolithInput).map((key) => (
// //             <input
// //               key={key}
// //               type="number"
// //               placeholder={key}
// //               value={otolithInput[key]}
// //               onChange={(e) =>
// //                 setOtolithInput({ ...otolithInput, [key]: parseFloat(e.target.value) })
// //               }
// //               className="p-2 rounded-lg text-black"
// //             />
// //           ))}
// //         </div>
// //         <button
// //           onClick={() => handlePredict("otolith")}
// //           className="mt-4 bg-marine-600 text-white px-4 py-2 rounded-lg hover:bg-marine-700 transition"
// //         >
// //           Predict Otolith Growth
// //         </button>
// //         {otolithPrediction !== null && (
// //           <p className="mt-2 text-white">Prediction: {otolithPrediction}</p>
// //         )}
// //       </div>

// //       {/* eDNA Model */}
// //       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
// //         <h2 className="font-semibold text-marine-200 text-lg">🧬 eDNA Species Prediction</h2>
// //         <div className="grid grid-cols-2 gap-4 mt-3">
// //           {Object.keys(ednaInput).map((key) => (
// //             <input
// //               key={key}
// //               type="number"
// //               placeholder={key}
// //               value={ednaInput[key]}
// //               onChange={(e) =>
// //                 setEdnaInput({ ...ednaInput, [key]: parseFloat(e.target.value) })
// //               }
// //               className="p-2 rounded-lg text-black"
// //             />
// //           ))}
// //         </div>
// //         <button
// //           onClick={() => handlePredict("edna")}
// //           className="mt-4 bg-marine-600 text-white px-4 py-2 rounded-lg hover:bg-marine-700 transition"
// //         >
// //           Predict eDNA Species
// //         </button>
// //         {ednaPrediction !== null && (
// //           <p className="mt-2 text-white">Prediction: {ednaPrediction}</p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }



// // src/pages/Predictions.jsx
// import React, { useState } from "react";

// export default function Predictions() {
//   // --- Inputs for all three models ---
//   const [oceanInput, setOceanInput] = useState({
//     temperature: "",
//     salinity: "",
//     chlorophyll: "",
//     dissolved_oxygen: "",
//   });

//   const [otolithInput, setOtolithInput] = useState({
//     age: "",
//     otolith_length: "",
//     otolith_width: "",
//     otolith_weight: "",
//     fish_length: "",
//     fish_weight: "",
//   });

//   const [ednaInput, setEdnaInput] = useState({
//     temperature: "",
//     pH: "",
//     oxygen: "",
//     nitrates: "",
//     phosphates: "",
//   });

//   // --- Prediction results ---
//   const [oceanPrediction, setOceanPrediction] = useState("...");
//   const [otolithPrediction, setOtolithPrediction] = useState("...");
//   const [ednaPrediction, setEdnaPrediction] = useState("...");

//   const [loading, setLoading] = useState(false);

//   // --- Handle input change ---
//   const handleInputChange = (e, model, setModel) => {
//     setModel({ ...model, [e.target.name]: e.target.value });
//   };

//   // --- Fetch prediction from ML-service ---
//   const fetchPrediction = async (endpoint, input, setState) => {
//     try {
//       const res = await fetch(`http://127.0.0.1:8000/${endpoint}/predict`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(input),
//       });
//       const data = await res.json();
//       setState(data.prediction);
//     } catch (err) {
//       console.error(`Error fetching ${endpoint} prediction:`, err);
//       setState("Error");
//     }
//   };

//   const handlePredict = async () => {
//     setLoading(true);
//     await Promise.all([
//       fetchPrediction("ocean", oceanInput, setOceanPrediction),
//       fetchPrediction("otolith", otolithInput, setOtolithPrediction),
//       fetchPrediction("edna", ednaInput, setEdnaPrediction),
//     ]);
//     setLoading(false);
//   };

//   return (
//     <div className="space-y-8 animate-fadeIn">
//       <h1 className="text-3xl font-bold text-white drop-shadow-lg">🤖 AI Predictions</h1>

//       {/* --- Ocean Prediction Form --- */}
//       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
//         <h2 className="font-semibold text-marine-200 text-lg mb-3">Ocean Biodiversity</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {["temperature", "salinity", "chlorophyll", "dissolved_oxygen"].map((key) => (
//             <input
//               key={key}
//               type="number"
//               name={key}
//               placeholder={key.replace("_", " ")}
//               value={oceanInput[key]}
//               onChange={(e) => handleInputChange(e, oceanInput, setOceanInput)}
//               className="p-2 rounded-md bg-white/70"
//             />
//           ))}
//         </div>
//         <p className="mt-2 text-white font-bold">Prediction: {oceanPrediction}</p>
//       </div>

//       {/* --- Otolith Prediction Form --- */}
//       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
//         <h2 className="font-semibold text-marine-200 text-lg mb-3">Otolith Growth</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {["age", "otolith_length", "otolith_width", "otolith_weight", "fish_length", "fish_weight"].map((key) => (
//             <input
//               key={key}
//               type="number"
//               name={key}
//               placeholder={key.replace("_", " ")}
//               value={otolithInput[key]}
//               onChange={(e) => handleInputChange(e, otolithInput, setOtolithInput)}
//               className="p-2 rounded-md bg-white/70"
//             />
//           ))}
//         </div>
//         <p className="mt-2 text-white font-bold">Prediction: {otolithPrediction}</p>
//       </div>

//       {/* --- eDNA Prediction Form --- */}
//       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
//         <h2 className="font-semibold text-marine-200 text-lg mb-3">eDNA Species</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {["temperature", "pH", "oxygen", "nitrates", "phosphates"].map((key) => (
//             <input
//               key={key}
//               type="number"
//               name={key}
//               placeholder={key.replace("_", " ")}
//               value={ednaInput[key]}
//               onChange={(e) => handleInputChange(e, ednaInput, setEdnaInput)}
//               className="p-2 rounded-md bg-white/70"
//             />
//           ))}
//         </div>
//         <p className="mt-2 text-white font-bold">Prediction: {ednaPrediction}</p>
//       </div>

//       {/* --- Predict Button --- */}
//       <button
//         onClick={handlePredict}
//         disabled={loading}
//         className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-2xl shadow-lg transition-all duration-300 disabled:opacity-50"
//       >
//         {loading ? "Predicting..." : "Predict"}
//       </button>
//     </div>
//   );
// }


// import React, { useEffect, useState } from "react";

// export default function Predictions() {
//   const [oceanPrediction, setOceanPrediction] = useState("...");
//   const [otolithPrediction, setOtolithPrediction] = useState("...");
//   const [ednaPrediction, setEdnaPrediction] = useState("...");

//   // Example static input for demonstration
//   const oceanInput = { temperature: 28, salinity: 35, chlorophyll: 2.5, dissolved_oxygen: 5 };
//   const otolithInput = { age: 3, otolith_length: 3.0, otolith_width: 1.5, otolith_weight: 0.1, fish_length: 13.5, fish_weight: 18 };
//   const ednaInput = { temperature: 28, pH: 7.5, oxygen: 5, nitrates: 0.3, phosphates: 0.05 };

//   useEffect(() => {
//     const fetchPrediction = async (endpoint, input, setState) => {
//       try {
//         const res = await fetch(`http://127.0.0.1:8000/${endpoint}/predict`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(input),
//         });
//         const data = await res.json();
//         setState(data.prediction);
//       } catch {
//         setState("Error");
//       }
//     };

//     fetchPrediction("ocean", oceanInput, setOceanPrediction);
//     fetchPrediction("otolith", otolithInput, setOtolithPrediction);
//     fetchPrediction("edna", ednaInput, setEdnaPrediction);
//   }, []);

//   return (
//     <div className="space-y-8 animate-fadeIn">
//       <h1 className="text-3xl font-bold text-white drop-shadow-lg">🤖 AI Predictions</h1>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//         <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
//           <h2 className="font-semibold text-marine-200">Ocean Biodiversity</h2>
//           <p className="mt-3 text-white text-xl">{oceanPrediction}</p>
//         </div>

//         <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
//           <h2 className="font-semibold text-marine-200">Otolith Growth</h2>
//           <p className="mt-3 text-white text-xl">{otolithPrediction}</p>
//         </div>

//         <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
//           <h2 className="font-semibold text-marine-200">eDNA Species</h2>
//           <p className="mt-3 text-white text-xl">{ednaPrediction}</p>
//         </div>
//       </div>
//     </div>
//   );
// }














// // src/pages/Predictions.jsx
// import React, { useState } from "react";

// export default function Predictions() {
//   // --- Inputs for all three models ---
//   const [oceanInput, setOceanInput] = useState({
//     temperature: "",
//     salinity: "",
//     chlorophyll: "",
//     dissolved_oxygen: "",
//   });

//   const [otolithInput, setOtolithInput] = useState({
//     age: "",
//     otolith_length: "",
//     otolith_width: "",
//     otolith_weight: "",
//     fish_length: "",
//     fish_weight: "",
//   });

//   const [ednaInput, setEdnaInput] = useState({
//     temperature: "",
//     pH: "",
//     oxygen: "",
//     nitrates: "",
//     phosphates: "",
//   });

//   // --- Prediction results ---
//   const [oceanPrediction, setOceanPrediction] = useState("...");
//   const [otolithPrediction, setOtolithPrediction] = useState("...");
//   const [ednaPrediction, setEdnaPrediction] = useState("...");

//   const [loading, setLoading] = useState(false);

//   // --- Handle input change ---
//   const handleInputChange = (e, model, setModel) => {
//     setModel({ ...model, [e.target.name]: parseFloat(e.target.value) });
//   };

//   // --- Fetch prediction from ML-service ---
//   const fetchPrediction = async (endpoint, input, setState) => {
//     try {
//       const res = await fetch(`http://127.0.0.1:8000/${endpoint}/predict`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(input),
//       });
//       const data = await res.json();
//       // Use the correct key returned by your FastAPI backend
//       const predictionKey = Object.keys(data)[0]; 
//       setState(data[predictionKey]);
//     } catch (err) {
//       console.error(`Error fetching ${endpoint} prediction:`, err);
//       setState("Error");
//     }
//   };

//   const handlePredict = async () => {
//     setLoading(true);
//     await Promise.all([
//       fetchPrediction("ocean", oceanInput, setOceanPrediction),
//       fetchPrediction("otolith", otolithInput, setOtolithPrediction),
//       fetchPrediction("edna", ednaInput, setEdnaPrediction),
//     ]);
//     setLoading(false);
//   };

//   return (
//     <div className="space-y-8 animate-fadeIn">
//       <h1 className="text-3xl font-bold text-white drop-shadow-lg">🤖 AI Predictions</h1>

//       {/* --- Ocean Prediction Form --- */}
//       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
//         <h2 className="font-semibold text-marine-200 text-lg mb-3">Ocean Biodiversity</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {["temperature", "salinity", "chlorophyll", "dissolved_oxygen"].map((key) => (
//             <input
//               key={key}
//               type="number"
//               name={key}
//               placeholder={key.replace("_", " ")}
//               value={oceanInput[key]}
//               onChange={(e) => handleInputChange(e, oceanInput, setOceanInput)}
//               className="p-2 rounded-md bg-white/70"
//             />
//           ))}
//         </div>
//         <p className="mt-2 text-white font-bold">Prediction: {oceanPrediction}</p>
//       </div>

//       {/* --- Otolith Prediction Form --- */}
//       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
//         <h2 className="font-semibold text-marine-200 text-lg mb-3">Otolith Growth</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {["age", "otolith_length", "otolith_width", "otolith_weight", "fish_length", "fish_weight"].map((key) => (
//             <input
//               key={key}
//               type="number"
//               name={key}
//               placeholder={key.replace("_", " ")}
//               value={otolithInput[key]}
//               onChange={(e) => handleInputChange(e, otolithInput, setOtolithInput)}
//               className="p-2 rounded-md bg-white/70"
//             />
//           ))}
//         </div>
//         <p className="mt-2 text-white font-bold">Prediction: {otolithPrediction}</p>
//       </div>

//       {/* --- eDNA Prediction Form --- */}
//       <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
//         <h2 className="font-semibold text-marine-200 text-lg mb-3">eDNA Species</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {["temperature", "pH", "oxygen", "nitrates", "phosphates"].map((key) => (
//             <input
//               key={key}
//               type="number"
//               name={key}
//               placeholder={key.replace("_", " ")}
//               value={ednaInput[key]}
//               onChange={(e) => handleInputChange(e, ednaInput, setEdnaInput)}
//               className="p-2 rounded-md bg-white/70"
//             />
//           ))}
//         </div>
//         <p className="mt-2 text-white font-bold">Prediction: {ednaPrediction}</p>
//       </div>

//       {/* --- Predict Button --- */}
//       <button
//         onClick={handlePredict}
//         disabled={loading}
//         className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-2xl shadow-lg transition-all duration-300 disabled:opacity-50"
//       >
//         {loading ? "Predicting..." : "Predict"}
//       </button>
//     </div>
//   );
// }













// src/pages/Predictions.jsx
import React, { useState } from "react";

export default function Predictions() {
  // --- Inputs for all three models ---
  const [oceanInput, setOceanInput] = useState({
    temperature: "",
    salinity: "",
    chlorophyll: "",
    dissolved_oxygen: "",
  });

  const [otolithInput, setOtolithInput] = useState({
    age: "",
    otolith_length: "",
    otolith_width: "",
    otolith_weight: "",
    fish_length: "",
    fish_weight: "",
  });

  const [ednaInput, setEdnaInput] = useState({
    temperature: "",
    pH: "",
    oxygen: "",
    nitrates: "",
    phosphates: "",
  });

  // --- Prediction results ---
  const [oceanPrediction, setOceanPrediction] = useState("...");
  const [otolithPrediction, setOtolithPrediction] = useState("...");
  const [ednaPrediction, setEdnaPrediction] = useState("...");

  const [loading, setLoading] = useState(false);

  // --- Handle input change ---
  const handleInputChange = (e, model, setModel) => {
    setModel({ ...model, [e.target.name]: parseFloat(e.target.value) });
  };

  // --- Simple interpretation helpers ---
  const interpretOcean = (value) => {
    if (value === "..." || value === "Error") return "";
    if (value < 30) return "🌑 Low biodiversity";
    if (value < 70) return "🌊 Moderate biodiversity";
    return "🐠 High biodiversity";
  };

  const interpretOtolith = (value) => {
    if (value === "..." || value === "Error") return "";
    if (value < 3) return "❌ Poor growth";
    if (value < 7) return "⚖️ Average growth";
    return "✅ Good growth";
  };

  const interpretEdna = (value) => {
    if (value === "..." || value === "Error") return "";
    if (value < 15) return "🌱 Low species richness";
    if (value < 30) return "🌿 Moderate species richness";
    return "🌳 High species richness";
  };

  // --- Fetch prediction from ML-service ---
  const fetchPrediction = async (endpoint, input, setState) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/${endpoint}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      const predictionKey = Object.keys(data)[0]; 
      setState(parseFloat(data[predictionKey]).toFixed(2)); // round to 2 decimals
    } catch (err) {
      console.error(`Error fetching ${endpoint} prediction:`, err);
      setState("Error");
    }
  };

  const handlePredict = async () => {
    setLoading(true);
    await Promise.all([
      fetchPrediction("ocean", oceanInput, setOceanPrediction),
      fetchPrediction("otolith", otolithInput, setOtolithPrediction),
      fetchPrediction("edna", ednaInput, setEdnaPrediction),
    ]);
    setLoading(false);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <h1 className="text-3xl font-bold text-white drop-shadow-lg">🤖 AI Predictions</h1>

      {/* --- Ocean Prediction Form --- */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
        <h2 className="font-semibold text-marine-200 text-lg mb-3">Ocean Biodiversity</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["temperature", "salinity", "chlorophyll", "dissolved_oxygen"].map((key) => (
            <input
              key={key}
              type="number"
              name={key}
              placeholder={key.replace("_", " ")}
              value={oceanInput[key]}
              onChange={(e) => handleInputChange(e, oceanInput, setOceanInput)}
              className="p-2 rounded-md bg-white/70"
            />
          ))}
        </div>
        <p className="mt-2 text-white font-bold">
          Prediction: {oceanPrediction} {interpretOcean(oceanPrediction)}
        </p>
      </div>

      {/* --- Otolith Prediction Form --- */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
        <h2 className="font-semibold text-marine-200 text-lg mb-3">Otolith Growth</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["age", "otolith_length", "otolith_width", "otolith_weight", "fish_length", "fish_weight"].map((key) => (
            <input
              key={key}
              type="number"
              name={key}
              placeholder={key.replace("_", " ")}
              value={otolithInput[key]}
              onChange={(e) => handleInputChange(e, otolithInput, setOtolithInput)}
              className="p-2 rounded-md bg-white/70"
            />
          ))}
        </div>
        <p className="mt-2 text-white font-bold">
          Prediction: {otolithPrediction} {interpretOtolith(otolithPrediction)}
        </p>
      </div>

      {/* --- eDNA Prediction Form --- */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 p-6 rounded-2xl shadow-lg">
        <h2 className="font-semibold text-marine-200 text-lg mb-3">eDNA Species</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["temperature", "pH", "oxygen", "nitrates", "phosphates"].map((key) => (
            <input
              key={key}
              type="number"
              name={key}
              placeholder={key.replace("_", " ")}
              value={ednaInput[key]}
              onChange={(e) => handleInputChange(e, ednaInput, setEdnaInput)}
              className="p-2 rounded-md bg-white/70"
            />
          ))}
        </div>
        <p className="mt-2 text-white font-bold">
          Prediction: {ednaPrediction} {interpretEdna(ednaPrediction)}
        </p>
      </div>

      {/* --- Predict Button --- */}
      <button
        onClick={handlePredict}
        disabled={loading}
        className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-2xl shadow-lg transition-all duration-300 disabled:opacity-50"
      >
        {loading ? "Predicting..." : "Predict"}
      </button>
    </div>
  );
}
