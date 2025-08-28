import React, { useState } from "react";
import "./Experience.css";
import { FaJava, FaBrain, FaHandsHelping, FaRobot, FaTimes } from "react-icons/fa";

// Certificate images
import certJava from "../assets/java.jpg";
import certML_IoT from "../assets/MLIoT.jpg";
import certAI from "../assets/AI_Apprenticeship.jpg";
import certDS from "../assets/DsML.jpg";

const certificates = [
  {
    name: "Java Mastery",
    tagline: "Advanced Java Concepts",
    icon: <FaJava />,
    image: certJava,
  },
  {
    name: "Advanced Technologies",
    tagline: "ML, DL, IoT, CV & SAP ABAP – Edunet & Partners",
    icon: <FaBrain />,
    image: certML_IoT,
  },
  {
    name: "AI Apprenticeship",
    tagline: "Hands-on Learning at Qurinom Solutions (Unpaid)",
    icon: <FaHandsHelping />,
    image: certAI,
  },
  {
    name: "Data Science & ML",
    tagline: "Analyzing Data, Building Intelligent Systems",
    icon: <FaRobot />,
    image: certDS,
  },
];

const Experience = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedImage("");
  };

  return (
    <section className="experience-section" id="experience">
      <h2 className="experience-title">Certificates & Achievements 🏆</h2>
      <div className="cards-container">
        {certificates.map((cert, index) => (
          <div key={index} className="flip-card">
            <div className="flip-card-inner">
              {/* Front Side */}
              <div className="flip-card-front">
                <div className="cert-icon">{cert.icon}</div>
                <h3 className="cert-name">{cert.name}</h3>
                <p className="cert-tagline">{cert.tagline}</p>
              </div>
              {/* Back Side */}
              <div
                className="flip-card-back"
                onClick={() => handleImageClick(cert.image)}
              >
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="cert-image clickable"
                />
                <p className="click-text">Click to enlarge</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <span className="modal-close">
            <FaTimes size={30} />
          </span>
          <img src={selectedImage} alt="certificate" className="modal-image" />
        </div>
      )}
    </section>
  );
};

export default Experience;
