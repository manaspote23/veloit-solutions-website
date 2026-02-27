import React from 'react';
import './Careers.css';

const Careers = () => {
    return (
        <section id="careers" className="careers section-padding">
            <div className="container">
                <div className="careers-content glass-card">
                    <div className="careers-text">
                        <span className="subtitle">Join Our Team</span>
                        <h2>Build the Future With Us</h2>
                        <p>
                            We are always looking for passionate engineers, designers, and innovators who want to solve complex problems and build meaningful software. At Veloit Solutions, you will tackle challenging projects, learn continuously, and grow your career.
                        </p>
                        <div className="benefits-list">
                            <span>✓ Remote-first culture</span>
                            <span>✓ Health & Wellness</span>
                            <span>✓ Learning Budget</span>
                            <span>✓ Stock Options</span>
                        </div>
                        <button className="btn-primary careers-btn">View Open Positions</button>
                    </div>
                    <div className="careers-image">
                        <div className="image-placeholder">
                            <span className="placeholder-icon">🚀</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Careers;
