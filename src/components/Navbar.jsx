import React, { useRef } from "react";
import myImage from "../assets/myimage.jpg";
import "./Navbar.css";

function Navbar() {
  const particleContainerRef = useRef(null);

  // particle effect
  const handleButtonClick = (e) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();

    for (let i = 0; i < 6; i++) {
      const particle = document.createElement("span");
      particle.className = "particle";

      const x = rect.left + Math.random() * rect.width;
      const y = rect.top + rect.height / 2;

      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;

      const size = Math.random() * 10 + 8;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.background = ["red", "#61dafb", "#2563eb"][
        Math.floor(Math.random() * 3)
      ];

      particleContainerRef.current.appendChild(particle);

      setTimeout(() => {
        particle.remove();
      }, 3000);
    }
  };

  // navigation + particles
  const handleNavigation = (sectionId, e) => {
    handleButtonClick(e); // run particles first
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* Particle container */}
      <div ref={particleContainerRef} className="particle-container"></div>

      <nav className="navbar">
        {/* Title */}
        <h1 className="navbar-title">Portfolio</h1>

        {/* Navigation Buttons */}
        <div className="nav-buttons">
          <button className="nav-button" onClick={(e) => handleNavigation("home", e)}>Home</button>
          <button className="nav-button" onClick={(e) => handleNavigation("about", e)}>About</button>
          <button className="nav-button" onClick={(e) => handleNavigation("experience", e)}>Experience</button>
          <button className="nav-button" onClick={(e) => handleNavigation("contact", e)}>Contact me</button>
        </div>

        {/* Centered Circular Image */}
        <div className="profile-container">
          <img src={myImage} alt="logo" className="profile-image" />
        </div>

        {/* Hero Section */}
        <section  className="hero-section">
          <h1 className="hero-title">
            Hi, I’m <span className="highlight">Devaraj</span>
          </h1>

          <h2 className="hero-subtitle">
            Software Developer @ Nimblix Technologies
          </h2>

          <p className="hero-text">
  Crafting robust <span className="highlight">Java solutions</span> and exploring the power of <span className="highlight">Python & AI</span>.<br />
  Passionate about <span className="highlight">Machine Learning & NLP</span>, turning data into smart decisions.<br />
  Always enhancing my Java mastery to build scalable, intelligent, and future-ready systems.
</p>

        </section>
      </nav>
    </div>
  );
}

export default Navbar;
