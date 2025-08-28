import React from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Experience from "./components/Experience";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App-relative">
  <div className="content">
    <Navbar />
    <About />
    <Experience />
    <Footer />
  </div>
</div>

  );
}

export default App;
