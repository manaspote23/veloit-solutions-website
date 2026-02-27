import React from 'react';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import './TechStack.css';

const TechStack = () => {
    const technologies = [
        { name: 'React', icon: '⚛️' },
        { name: 'Node.js', icon: '🟢' },
        { name: 'Python', icon: '🐍' },
        { name: 'AWS', icon: '☁️' },
        { name: 'Docker', icon: '🐳' },
        { name: 'TensorFlow', icon: '🧠' },
        { name: 'MongoDB', icon: '🍃' },
        { name: 'PostgreSQL', icon: '🐘' }
    ];

    return (
        <section className="tech-stack section-padding">
            <div className="container">
                <SectionHeading
                    title="Technologies We Use"
                    subtitle="Our Tech Stack"
                    centered={true}
                />

                <div className="tech-grid">
                    {technologies.map((tech, index) => (
                        <div key={index} className="tech-item glass-card">
                            <span className="tech-icon">{tech.icon}</span>
                            <span className="tech-name">{tech.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
