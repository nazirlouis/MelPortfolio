import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="hero-content">
                <h1 className="hero-title">
                    Visual <br /> Storytelling.
                </h1>
                <p className="hero-subtitle">
                    Capturing moments with cinematic precision. I creat visuals that leave a lasting impact.
                </p>
                <button className="btn hero-cta" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                    Let's Create <ArrowRight size={20} className="icon" />
                </button>
            </div>

            <div className="hero-video-container">
                {/* Placeholder Video - Replace with user's video */}
                <video
                    className="hero-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                    src="/videos/BREE FINAL.mp4"
                />
                <div className="video-overlay"></div>
            </div>
        </section>
    );
};

export default Hero;
