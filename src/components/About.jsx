import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <div className="about-grid">
                    <div className="about-image-container">
                        <img
                            src="/images/AboutMePhoto.jpeg"
                            alt="Melvin Alvarez Jr."
                            className="about-image"
                        />
                        <div className="about-decoration"></div>
                    </div>

                    <div className="about-content">
                        <h2 className="section-title">Who I Am</h2>
                        <p className="about-text">
                            I’m Melvin Alvarez Jr., a passionate videographer and creative storyteller dedicated to transforming ideas into visually compelling narratives as the founder of Namiko Productions. I craft dynamic content that captures the essence of each moment. From filming high-energy events like Curlfest to serving as the video producer for Swaggy Sie's Encore.
                        </p>
                        <p className="about-text">
                            Whether behind the camera, guiding a team, or pitching innovative concepts. As I embark on my next chapter, I’m eager to join a dynamic creative agency where I can merge my technical expertise and artistic vision to produce impactful, cinematic content.
                        </p>
                        <div className="stats-grid">
                            <div className="stat-item">
                                <span className="stat-number">50+</span>
                                <span className="stat-label">Projects</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">5+</span>
                                <span className="stat-label">Years Exp.</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">100%</span>
                                <span className="stat-label">Client Satisfaction</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
