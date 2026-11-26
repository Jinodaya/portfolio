import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    number: "01",
    name: "CGPA Calculator",
    category: "Academic / Web Project",
    description: "A simple calculator project designed to help students calculate and keep track of their academic CGPA.",
    details: "The project focuses on taking academic inputs, performing the calculation, and displaying the result in a clear format.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Academic project"
  },
  {
    number: "02",
    name: "RequirementRipple",
    category: "Full Stack Development",
    description: "A web application concept for organizing and managing project requirements in one place.",
    details: "Built while exploring full-stack application structure, frontend and backend communication, and database integration.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    status: "Development project"
  },
  {
    number: "03",
    name: "DeadLink Detective",
    category: "Web Application",
    description: "A project exploring link-checking workflows and processing URLs through a web application.",
    details: "The project setup includes backend processing and queue-related components as part of learning asynchronous workflows.",
    tech: ["Node.js", "React", "Redis", "MongoDB"],
    status: "Development project"
  },
  {
    number: "04",
    name: "Personal Portfolio",
    category: "Frontend Development",
    description: "A personal website to showcase my education, skills, projects, and development interests.",
    details: "Built with React and Vite and styled to adapt to desktop, tablet, and mobile screens.",
    tech: ["React", "Vite", "CSS"],
    status: "Personal project"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-content">
        <p className="eyebrow">WHAT I'VE BEEN WORKING ON</p>
        <h2 className="section-title">My <span>Projects</span></h2>
        <p className="section-lead">
          A collection of academic and personal projects I've worked on while
          learning programming and application development.
        </p>
        <div className="projects-list">
          {projects.map(project => (
            <article className="project-card" key={project.name}>
              <div className="project-top">
                <span>{project.number}</span>
                <a href="https://github.com/Jinodaya" target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <FaGithub /><FaExternalLinkAlt />
                </a>
              </div>
              <p className="project-category">{project.category}</p>
              <h3>{project.name}</h3>
              <span className="project-status">{project.status}</span>
              <p className="project-description">{project.description}</p>
              <p className="project-details">{project.details}</p>
              <div className="project-tech">
                {project.tech.map(t => <span key={t}>{t}</span>)}
              </div>
            </article>
          ))}
        </div>
        <a className="text-link" href="https://github.com/Jinodaya" target="_blank" rel="noreferrer">
          More on GitHub ↗
        </a>
      </div>
    </section>
  );
}
