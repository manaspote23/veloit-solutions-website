import React from 'react';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import './Services.css';

const Services = () => {
    const servicesList = [
        { title: 'AI & Machine Learning', icon: '🤖', desc: 'Custom AI models and machine learning algorithms to automate and optimize your business processes.' },
        { title: 'Web Development', icon: '🌐', desc: 'High-performance, scalable web applications built with modern frontend and backend technologies.' },
        { title: 'Mobile App Development', icon: '📱', desc: 'Native and cross-platform mobile experiences that engage users on iOS and Android devices.' },
        { title: 'Cloud Solutions', icon: '☁️', desc: 'Cloud architecture design, migration, and management for AWS, Azure, and Google Cloud.' },
        { title: 'Cybersecurity', icon: '🔒', desc: 'Comprehensive security audits, penetration testing, and robust defense systems.' },
        { title: 'Data Analytics', icon: '📊', desc: 'Transforming raw data into actionable insights with advanced analytics and visualization.' },
        { title: 'IoT Systems', icon: '📡', desc: 'End-to-end Internet of Things solutions connecting devices, sensors, and cloud infrastructure.' },
        { title: 'Enterprise Software', icon: '🏢', desc: 'Bespoke enterprise resource planning and management software tailored to your organization line.' }
    ];

    return (
        <section id="services" className="services section-padding">
            <div className="container">
                <SectionHeading
                    title="Our Services"
                    subtitle="What We Do"
                    centered={true}
                />

                <div className="services-grid">
                    {servicesList.map((service, index) => (
                        <div key={index} className="service-card glass-card">
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.desc}</p>
                            <div className="service-hover-bar"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
