import React from 'react';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import './About.css';

const About = () => {
    const whyChooseUs = [
        {
            title: 'Innovation First',
            description: 'We leverage the latest technologies to build scalable, future-proof solutions.',
            icon: '💡'
        },
        {
            title: 'Expert Team',
            description: 'Our engineers are industry veterans with deep domain expertise.',
            icon: '👨‍💻'
        },
        {
            title: 'Agile Delivery',
            description: 'Rapid iterations and continuous delivery ensure quick time-to-market.',
            icon: '⚡'
        },
        {
            title: 'Security Focus',
            description: 'Enterprise-grade security built into every layer of our applications.',
            icon: '🛡️'
        }
    ];

    return (
        <section id="about" className="about section-padding">
            <div className="container">
                <div className="about-intro">
                    <SectionHeading
                        title="Who We Are"
                        subtitle="About Veloit Solutions"
                    />
                    <div className="about-text glass-card flex-row">
                        <div className="text-content">
                            <p>
                                Veloit Solutions is a premier software development firm dedicated to empowering businesses with transformative digital solutions. We specialize in harnessing the power of Artificial Intelligence, Cloud Computing, and advanced software engineering to solve complex challenges.
                            </p>
                            <p>
                                Our multidisciplinary team of experts partners closely with clients—from high-growth startups to enterprise organizations—to deliver custom software that drives growth, efficiency, and real-world impact.
                            </p>
                        </div>

                        <div className="mission-vision">
                            <div className="mv-card">
                                <h3>Our Mission</h3>
                                <p>To architect and build intelligent software solutions that accelerate digital transformation and unlock new possibilities for our clients.</p>
                            </div>
                            <div className="mv-card">
                                <h3>Our Vision</h3>
                                <p>To be the globally recognized leader in innovative technology solutions, setting new standards for engineering excellence and client success.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="why-choose-us mt-5">
                    <h3 className="section-subtitle">Why Choose Us</h3>
                    <div className="features-grid">
                        {whyChooseUs.map((feature, index) => (
                            <div key={index} className="feature-card glass-card">
                                <div className="feature-icon">{feature.icon}</div>
                                <h4 className="feature-title">{feature.title}</h4>
                                <p className="feature-desc">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
