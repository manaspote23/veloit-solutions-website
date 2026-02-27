import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-bg-elements">
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
                <div className="shape shape-3"></div>
            </div>

            <div className="container hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Engineering the <span className="highlight">Future</span> with Intelligent Software
                    </h1>
                    <p className="hero-subtitle">
                        Veloit Solutions is a cutting-edge software development company driving innovation and digital transformation through AI, Cloud, and Enterprise technology.
                    </p>
                    <div className="hero-cta">
                        <a href="#services" className="btn-primary">Explore Services</a>
                        <a href="#contact" className="btn-secondary">Get a Free Consultation</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
