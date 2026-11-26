import React from "react";

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-content about-no-photo">
        <p className="eyebrow">ABOUT ME</p>
        <h2 className="section-title">A little about <span>me</span></h2>

        <p>
          I'm pursuing B.Tech in Information Technology at Velammal Engineering
          College, with a CGPA of 8.54. I enjoy developing web applications,
          exploring new technologies, and working on programming problems.
        </p>

        <p>
          I've been learning both frontend and backend development and have worked
          with technologies such as React, JavaScript, Node.js, Python, and
          databases. I'm also familiar with Django and continue to improve my
          development skills by building projects and experimenting with tools.
        </p>

        <p>
          Along with development, I have a basic understanding of AI and machine
          learning concepts. I practice coding on LeetCode and CodeChef to improve
          my problem-solving and algorithmic thinking, and I'm looking forward to
          gaining experience through internships and real-world projects.
        </p>

        <div className="education-card">
          <div>
            <h3>B.Tech — Information Technology</h3>
            <p>Velammal Engineering College · 2024–2028</p>
            <strong>CGPA: 8.54 / 10</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
