import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Consultancy from "./components/Consultancy";
import AgricultureInfo from "./components/AgricultureIbfo";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Gallery />
      <Consultancy />
      <AgricultureInfo />
    </>
  );
}

export default App;