import React from "react";
import "./About.css";
import { 
  FaIceCream, 
  FaNewspaper, 
  FaTruck, 
  FaSun, 
  FaUniversity, 
  FaMotorcycle, 
  FaHeart, 
  FaRobot, 
  FaLaptopCode 
} from "react-icons/fa";

const About = () => {
  return (
    <section 
    id = 'about'
    className="about-section">
      <h2 className="about-title">My Journey 🚀</h2>
      <div className="timeline">
        <div className="timeline-item">
          <FaHeart className="icon" />
          <div className="content">
            <h3>Helping Family 💪</h3>
            <p>Started helping my father financially since 8th grade, learning responsibility and perseverance.</p>
          </div>
        </div>

        <div className="timeline-item">
          <FaIceCream className="icon" />
          <div className="content">
            <h3>Ice Cream Seller 🍦</h3>
            <p>Began selling ice creams to support my family.</p>
          </div>
        </div>

        <div className="timeline-item">
          <FaNewspaper className="icon" />
          <div className="content">
            <h3>Paper Boy 🗞️</h3>
            <p>Delivered newspapers till 10th grade, building discipline and time management skills.</p>
          </div>
        </div>

        <div className="timeline-item">
          <FaTruck className="icon" />
          <div className="content">
            <h3>Labor Work 🏗️</h3>
            <p>Worked in the industry loading/unloading cool drink boxes from trucks and lorries.</p>
          </div>
        </div>

        <div className="timeline-item">
          <FaSun className="icon" />
          <div className="content">
            <h3>Early Morning Labor ⏰</h3>
            <p>Worked from 2 AM to 8 AM in Akshaya Patra contract, learning dedication and hard work.</p>
          </div>
        </div>

        <div className="timeline-item">
          <FaUniversity className="icon" />
          <div className="content">
            <h3>Studies 🎓</h3>
            <p>Continued my education through Intermediate and B.Tech while balancing work responsibilities.</p>
          </div>
        </div>

        <div className="timeline-item">
          <FaMotorcycle className="icon" />
          <div className="content">
            <h3>Rapido Captain 🛵</h3>
            <p>Became a Rapido captain and contributed all earnings to support my father.</p>
          </div>
        </div>

        <div className="timeline-item">
          <FaRobot className="icon" />
          <div className="content">
            <h3>AI Apprenticeship 🤖</h3>
            <p>Completed an unpaid AI apprenticeship at Qurinom Solutions. It greatly enhanced my skills and helped me grow professionally.</p>
          </div>
        </div>

        <div className="timeline-item">
          <FaLaptopCode className="icon" />
          <div className="content">
            <h3>Software Developer 💻</h3>
            <p>Started my new career at Nimblix Technologies as a Software Developer, continuing my journey in the tech industry.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
