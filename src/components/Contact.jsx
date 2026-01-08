import React from 'react';
import { Mail, Instagram, Twitter, Linkedin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thanks for reaching out! This is a demo form.");
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container contact-container">
                <div className="contact-info">
                    <h2 className="section-title">Let's Work Together</h2>
                    <p className="contact-desc">
                        Have a project in mind? I'd love to hear about it. Send me a message and let's create something amazing.
                    </p>

                    <div className="contact-links">
                        <a href="#" className="contact-link">
                            <Mail className="icon" /> hello@melportfolio.com
                        </a>
                        <div className="social-grid">
                            <a href="#" className="social-btn"><Instagram /></a>
                            <a href="#" className="social-btn"><Twitter /></a>
                            <a href="#" className="social-btn"><Linkedin /></a>
                        </div>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input type="text" placeholder="Your Name" required />
                    </div>
                    <div className="form-group">
                        <input type="email" placeholder="Your Email" required />
                    </div>
                    <div className="form-group">
                        <textarea placeholder="Tell me about your project" rows="5" required></textarea>
                    </div>
                    <button type="submit" className="btn submit-btn">
                        Send Message <Send size={18} />
                    </button>
                </form>
            </div>

            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} Mel Portfolio. All rights reserved.</p>
            </footer>
        </section>
    );
};

export default Contact;
