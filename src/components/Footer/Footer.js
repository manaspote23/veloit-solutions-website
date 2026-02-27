import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-col brand-col">
                    <div className="footer-logo">
                        Veloit <span>Solutions</span>
                    </div>
                    <p className="footer-description">
                        Engineering the Future with Intelligent Software. Providing cutting-edge technology solutions across multiple domains to drive innovation and digital transformation.
                    </p>
                </div>

                <div className="footer-col links-col">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#projects">Our Projects</a></li>
                    </ul>
                </div>

                <div className="footer-col links-col">
                    <h3>Company</h3>
                    <ul>
                        <li><a href="#careers">Careers</a></li>
                        <li><a href="#contact">Contact</a></li>
                        <li><a href="#privacy">Privacy Policy</a></li>
                        <li><a href="#terms">Terms of Service</a></li>
                    </ul>
                </div>

                <div className="footer-col contact-col">
                    <h3>Connect</h3>
                    <div className="social-links">
                        {/* SVG placeholders for social icons */}
                        <a href="#twitter" aria-label="Twitter">
                            <span className="social-icon">🐦</span>
                        </a>
                        <a href="#linkedin" aria-label="LinkedIn">
                            <span className="social-icon">💼</span>
                        </a>
                        <a href="#github" aria-label="GitHub">
                            <span className="social-icon">🐙</span>
                        </a>
                        <a href="#instagram" aria-label="Instagram">
                            <span className="social-icon">📸</span>
                        </a>
                    </div>
                    <p className="contact-email">hello@veloitsolutions.com</p>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Veloit Solutions. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
