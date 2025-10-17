import React from 'react';

const AboutMe = () => {
  return (
    <div className="about-container">
      <div className="about-card animated-fade-in">
        <div className="about-header">
          <img
            src="https://avatars.githubusercontent.com/u/102932134?v=4"
            alt="Om Vijay Mangate"
            className="about-avatar glow-on-hover"
          />
          <h1 className="slide-in-top">Om Vijay Mangate</h1>
          <h2 className="slide-in-top delay">Full-Stack Developer | Cloud & AI Enthusiast</h2>
        </div>

        <div className="about-section">
          <p className="fade-in">
            Hi, I'm <strong>Om Vijay Mangate</strong>, a passionate software developer and computer science student.
            I build with <span className="highlight">Java, Spring Boot, React, Node.js, MongoDB</span> and currently
            exploring <span className="highlight">AWS Cloud</span> & <span className="highlight">AI/ML</span>.
          </p>

          <h3 className="fade-in">🚀 Projects</h3>
          <ul className="project-list fade-in delay">
            <li>🧠 <strong>NeuraArm</strong> – Brain-controlled robotic arm using EEG</li>
            <li>🚉 <strong>IoT Railway Surveillance</strong> – Smart monitoring with cloud integration</li>
            <li>🍽️ <strong>Canteen Management System</strong> – Full-stack app with admin panel & QR</li>
          </ul>

          <h3 className="fade-in">⚽ About Me</h3>
          <p className="fade-in delay">
            I'm a <span className="highlight">state-level football player</span>, love traveling, and binge historical series.
            I believe in <strong>consistency</strong> and <strong>growth</strong>, aiming for top SDE roles.
          </p>

          <h3 className="fade-in">📫 Let’s Connect</h3>
          <p className="fade-in delay">📧 <a href="mailto:omvijaymangate@gmail.com">omvijaymangate@gmail.com</a></p>
        </div>

        <div className="contact-btn-container">
          <a href="mailto:omvijaymangate@gmail.com" className="contact-btn">
            Contact Me
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
