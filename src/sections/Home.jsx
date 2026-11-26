import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Home() {
  const goAbout = () => document.getElementById("about")?.scrollIntoView({behavior:"smooth"});

  return (
    <section id="home" className="section home-section">
      <div className="home-inner home-no-photo">
        <div className="home-copy">
          <p className="eyebrow">HELLO, I'M JINODAYA</p>
          <h1>Jinodaya Devi</h1>
          <h2>IT Student <span className="accent">&amp; Developer</span></h2>
          <p className="intro">
            I’m an Information Technology student interested in web development,
            software engineering, and AI. I like learning by building things,
            exploring how technologies work, and solving coding problems.
          </p>
          <p className="intro">
            Currently learning, building projects, and looking for internship
            opportunities where I can gain practical experience and grow as a developer.
          </p>
          <div className="home-actions">
            <button className="primary-btn" onClick={goAbout}>More about me</button>
            <a className="social-link" href="https://github.com/Jinodaya" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><FaGithub /></a>
            <a className="social-link" href="https://www.linkedin.com/in/jinodayadevi25" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><FaLinkedinIn /></a>
          </div>
          <div className="hero-facts">
            <div><strong>8.54</strong><span>CGPA</span></div>
            <div><strong>B.Tech IT</strong><span>2024–2028</span></div>
            <div><strong>Web &amp; AI</strong><span>Interests</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
