import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import './Work.css';

const projects = [
    { id: 0, title: 'Cinematic Reel', category: 'Showcase', image: '/videos/BREE FINAL.mp4' },
    { id: 1, title: 'Linkedin Pro', category: 'Professional', image: '/videos/Linkedin Pro.mp4' },
    { id: 2, title: 'Neon Nights', category: 'Documentary', image: 'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { id: 3, title: 'Mountain Echoes', category: 'Travel', image: 'https://images.pexels.com/photos/1266810/pexels-photo-1266810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { id: 4, title: 'Fashion Week', category: 'Event', image: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
];

const Work = () => {
    const [selectedVideo, setSelectedVideo] = useState(null);

    const handleWorkClick = (project) => {
        if (project.image.endsWith('.mp4')) {
            setSelectedVideo(project.image);
        } else {
            // For images, we could also open a lightbox, or just do nothing for now
            alert("This is an image project. Video playback available for video items.");
        }
    };

    return (
        <section id="work" className="work-section">
            <h2 className="section-title">Selected Works</h2>

            <div className="work-grid">
                {projects.map((project) => (
                    <div key={project.id} className="work-item" onClick={() => handleWorkClick(project)}>
                        {project.image.endsWith('.mp4') ? (
                            <video
                                src={project.image}
                                className="work-image"
                                muted
                                loop
                                playsInline
                                onMouseOver={event => event.target.play()}
                                onMouseOut={event => event.target.pause()}
                            />
                        ) : (
                            <img src={project.image} alt={project.title} className="work-image" />
                        )}
                        <div className="work-overlay">
                            <div className="play-button">
                                <Play size={32} fill="white" />
                            </div>
                            <div className="work-info">
                                <h3>{project.title}</h3>
                                <p>{project.category}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedVideo && (
                <div className="lightbox" onClick={() => setSelectedVideo(null)}>
                    <button className="close-lightbox" onClick={() => setSelectedVideo(null)}>
                        <X size={32} />
                    </button>
                    <div className="lightbox-content" onClick={e => e.stopPropagation()}>
                        <video
                            src={selectedVideo}
                            controls
                            autoPlay
                            className="lightbox-video"
                        />
                    </div>
                </div>
            )}
        </section>
    );
};

export default Work;
