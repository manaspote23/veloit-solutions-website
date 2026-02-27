import React from 'react';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: 'Aura Health AI',
            category: 'AI & Healthcare',
            desc: 'An intelligent predictive diagnostics platform used by top-tier hospitals.',
            tech: ['Python', 'TensorFlow', 'React', 'AWS'],
            image: 'bg-project-1'
        },
        {
            id: 2,
            title: 'FinEdge Finance',
            category: 'Fintech & Web',
            desc: 'Next-generation blockchain-based trading application with real-time analytics.',
            tech: ['Node.js', 'React', 'PostgreSQL', 'Docker'],
            image: 'bg-project-2'
        },
        {
            id: 3,
            title: 'SmartCity Grid',
            category: 'IoT & Data',
            desc: 'City-wide infrastructure management dashboard powered by real-time IoT sensors.',
            tech: ['Vue', 'Python', 'MongoDB', 'IoTCore'],
            image: 'bg-project-3'
        },
        {
            id: 4,
            title: 'Enterprise Sync',
            category: 'Enterprise Software',
            desc: 'A unified collaboration and resource management suite for Fortune 500 companies.',
            tech: ['Java', 'Angular', 'AWS', 'Kubernetes'],
            image: 'bg-project-4'
        }
    ];

    return (
        <section id="projects" className="projects section-padding">
            <div className="container">
                <SectionHeading
                    title="Featured Projects"
                    subtitle="Our Work"
                    centered={true}
                />

                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.id} className="project-card">
                            <div className={`project-image ${project.image}`}></div>
                            <div className="project-overlay">
                                <div className="project-content">
                                    <span className="project-category">{project.category}</span>
                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-desc">{project.desc}</p>
                                    <div className="project-tech">
                                        {project.tech.map((t, i) => (
                                            <span key={i} className="tech-tag">{t}</span>
                                        ))}
                                    </div>
                                    <button className="btn-primary project-btn">View Case Study</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
