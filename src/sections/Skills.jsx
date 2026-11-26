import React from "react";

const groups = [
  { title: "Programming Languages", items: ["C", "C++", "Python", "Java", "JavaScript"] },
  { title: "Frontend Development", items: ["HTML", "CSS", "React", "Bootstrap", "Tailwind CSS"] },
  { title: "Backend Development", items: ["Node.js", "Express.js", "Django", "REST APIs"] },
  { title: "Databases", items: ["MongoDB", "MySQL"] },
  { title: "AI & Machine Learning", items: ["AI/ML Basics", "NumPy", "Pandas", "Data Visualization", "LLM Basics", "Prompt Engineering"] },
  { title: "Tools", items: ["Git", "GitHub", "Postman", "Google AI Studio", "Gemini Gems", "VS Code"] }
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-content skills-content">
        <p className="eyebrow">MY TOOLKIT</p>
        <h2 className="section-title">Skills &amp; <span>Technologies</span></h2>
        <div className="skills-grid">
          {groups.map(group => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-chips">
                {group.items.map(item => <span className="skill-chip" key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
        <div className="profile-links">
          <h3>Profiles</h3>
          <div className="profile-link-list">
            <a href="https://github.com/Jinodaya" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/jinodayadevi25" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
