import React, { useState } from 'react';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.email && formData.message) {
            // Basic validation assumes checking if inputs aren't empty
            setIsSubmitted(true);
            // Reset form
            setTimeout(() => {
                setIsSubmitted(false);
                setFormData({ name: '', email: '', message: '' });
            }, 3000);
        }
    };

    return (
        <section id="contact" className="contact section-padding">
            <div className="container">
                <SectionHeading
                    title="Get In Touch"
                    subtitle="Contact Us"
                    centered={true}
                />

                <div className="contact-container">
                    <div className="contact-info">
                        <h3>Let's Discuss Your Project</h3>
                        <p className="contact-desc">
                            Whether you need a full enterprise software solution, a scalable web application, or an AI integration, our team is ready to help you engineer the future.
                        </p>

                        <div className="info-items">
                            <div className="info-item">
                                <span className="info-icon">📍</span>
                                <div>
                                    <h4>Headquarters</h4>
                                    <p>123 Innovation Drive, Tech City, TC 10010</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">📞</span>
                                <div>
                                    <h4>Phone</h4>
                                    <p>+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">✉️</span>
                                <div>
                                    <h4>Email</h4>
                                    <p>hello@veloitsolutions.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-wrapper glass-card">
                        {isSubmitted ? (
                            <div className="success-message">
                                <div className="success-icon">✅</div>
                                <h3>Message Sent!</h3>
                                <p>Thank you for reaching out. Our team will get back to you shortly.</p>
                            </div>
                        ) : (
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@company.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        placeholder="Tell us about your project or inquiry..."
                                        rows="5"
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn-primary submit-btn">
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
