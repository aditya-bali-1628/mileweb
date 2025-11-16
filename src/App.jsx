import React from "react";
import Navbar from "./components/Navbar";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import './index.css';
import RepeatingTransition from "./components/RepeatingTransition";


export default function App() {
  return (
    <div className="w-full min-h-screen bg-white text-black font-sans">
      <Navbar />

      {/* Image Explosion Animation */}
      <RepeatingTransition />

      <Gallery />
      <Footer />
    </div>
  );
}
