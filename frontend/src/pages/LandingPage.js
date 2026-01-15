import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./LandingPage.css";

const features = [
  {
    icon: "🌐",
    title: "Unified Data",
    description:
      "Integrates oceanographic, fisheries, and molecular data in one platform.",
  },
  {
    icon: "🤖",
    title: "AI Insights",
    description:
      "AI-powered predictions of fish stocks, biodiversity & ecosystem health.",
  },
  {
    icon: "📊",
    title: "Visual Maps",
    description: "Interactive maps and charts for researchers and policymakers.",
  },
];

const steps = [
  { num: 1, title: "Upload data", text: "Drop CSVs for eDNA, otolith, or ocean data." },
  { num: 2, title: "Run models", text: "Our models classify species and forecast conditions." },
  { num: 3, title: "Get insights", text: "View maps, confidence scores, and exportable reports." },
];

export default function LandingPage() {
  return (
    <div className="w-full text-white font-sans">

      {/* HERO SECTION (Underwater image theme) */}
      <section
        className="relative min-h-screen flex items-center underwater-hero px-6"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,10,20,0.35), rgba(0,10,20,0.55)), url('/bg1.jpg')",
        }}
      >
        {/* Top-left logo */}
        <Link to="/" className="absolute top-4 left-4 z-20 flex items-center">
          <img src="/logo.png" alt="Ocean Oddities" className="h-20 w-20 rounded" />
        </Link>
        <div className="absolute inset-0 bg-black/25"></div>
        <motion.div
          className="relative z-10 px-6 max-w-3xl md:ml-auto text-left md:text-right"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-wide mb-4 drop-shadow-xl">
            UNDER WATER
            <br />
            EXPLORE
          </h1>
          <p className="text-base md:text-lg text-blue-100 mb-8 max-w-xl">
            Dive beyond the surface with AI that turns raw marine datasets into
            instant, decision-ready insights. Upload eDNA, otolith, or ocean
            logs and get clear predictions and reports.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/auth/signup"
              className="px-6 py-3 bg-white text-blue-900 font-semibold rounded-lg shadow hover:shadow-lg hover:-translate-y-0.5 transition"
            >
              Explore Now
            </Link>
          </div>
        </motion.div>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section className="bg-gradient-to-b from-blue-950 to-blue-900 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">From raw files to answers</h2>
            <p className="text-blue-100 mb-4">
              Manual analysis is slow and fragmented. Our platform unifies your
              datasets and runs purpose-built models so you can act quickly and
              confidently.
            </p>
            <ul className="space-y-2 text-blue-100">
              <li>• Broken workflows across tools → one streamlined pipeline</li>
              <li>• Hard-to-interpret outputs → clear confidence scores</li>
              <li>• Static reports → interactive maps and shareable insights</li>
            </ul>
          </div>
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur">
            <div className="text-sm text-blue-100 mb-2">Quick demo</div>
            <div className="border-2 border-dashed border-white/30 rounded-xl p-6 text-center">
              <div className="mb-3 text-white font-semibold">Drop CSV here</div>
              <div className="text-xs text-blue-200">edna_results.csv, otolith_samples.csv</div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
              <div className="bg-white/10 rounded-lg p-3">
                <div className="text-blue-200">eDNA</div>
                <div className="h-2 bg-white/10 rounded mt-2">
                  <div className="h-2 bg-sky-400 rounded" style={{ width: "88%" }}></div>
                </div>
                <div className="text-xs mt-1">Species match 0.88</div>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <div className="text-blue-200">Otolith</div>
                <div className="h-2 bg-white/10 rounded mt-2">
                  <div className="h-2 bg-indigo-400 rounded" style={{ width: "79%" }}></div>
                </div>
                <div className="text-xs mt-1">Prediction 0.79</div>
              </div>
              <div className="bg-white/10 rounded-lg p-3">
                <div className="text-blue-200">Ocean</div>
                <div className="h-2 bg-white/10 rounded mt-2">
                  <div className="h-2 bg-cyan-400 rounded" style={{ width: "64%" }}></div>
                </div>
                <div className="text-xs mt-1">Risk index 0.64</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        className="relative py-20 px-6 bg-cover bg-center"
        style={{ backgroundImage: "url('/bg3.jpg')", filter: "brightness(1.1)" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="relative z-10">Why Choose Ocean Project?</span>
        </motion.h2>

        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              className="bg-white/10 p-8 rounded-2xl backdrop-blur-lg hover:scale-105 transition-all cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <h3 className="text-3xl mb-4">{feature.icon}</h3>
              <h4 className="text-2xl font-semibold mb-2">{feature.title}</h4>
              <p className="text-blue-100">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        className="relative py-16 px-6 bg-cover bg-center"
        style={{ backgroundImage: "url('/bg3.jpg')", filter: "brightness(1.1)" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <h2 className="relative z-10 text-3xl font-bold text-center mb-10">How it works</h2>
        <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.num} className="bg-white/10 rounded-2xl p-6 border border-white/10">
              <div className="text-2xl font-extrabold text-white/90">{s.num}</div>
              <div className="mt-2 font-semibold">{s.title}</div>
              <div className="text-sm text-blue-100 mt-1">{s.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INSIGHTS SECTION (visual) */}
      <section
        className="relative min-h-[70vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/bg2.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <motion.div
          className="relative z-10 text-center max-w-3xl px-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">
            Dive Into Data
          </h2>
          <p className="text-lg md:text-xl text-blue-100 drop-shadow-sm">
            Monitor trends, understand risks, and make informed marine decisions with ease.
          </p>
        </motion.div>
      </section>

      {/* MODEL CARDS */}
      <section className="bg-gradient-to-b from-blue-900 to-blue-900/80 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {["eDNA", "Otolith", "Ocean"].map((m, i) => (
            <div key={m} className="bg-white/10 rounded-2xl p-6 border border-white/10">
              <div className="text-xl font-semibold mb-2">{m} model</div>
              <p className="text-sm text-blue-100 mb-4">Example input → output with confidence and sample metrics.</p>
              <div className="text-xs text-blue-200">F1 ~ {90 - i * 3}% on validation</div>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-blue-800 py-16 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6"
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Ready to explore the ocean data?
        </motion.h2>
        <div className="flex gap-4 justify-center">
          <Link
            to="/auth/signup"
            className="px-8 py-4 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-xl shadow-lg transition-all"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}