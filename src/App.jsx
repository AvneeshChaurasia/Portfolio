import React from "react";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Project from "./Components/Project";
import Skills from "./Components/Skills"
import Education from "./Components/Education"
import Contact from "./Components/Contact"
import Footer from "./Components/Footer"

const App = () => {
  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "100vh",
          width: "100%",
        }}
      >
        <Hero />
        <About />
        <Project />
        <Skills />
        <Education />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default App;