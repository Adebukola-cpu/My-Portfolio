import React from "react";
import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom'
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Footer from "./pages/Footer";
import Navbar from "./pages/Navbar";
import Contact from "./pages/Contact";
import Project from "./pages/Project";
import Hero from "./pages/Hero";




const App =() => {
  return (
    
      <>
      <Navbar />

      <Routes>
        <Route path="" element={<Navigate to="/Home" replace />} />
        <Route path="/Home" element={<>
            <Hero />
          <Footer />
        </>}/>
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
  </>
  )
}
export default App;