import React from "react";
import "./HeroContent.css";

function HeroContent() {
    return (
        <div className="hero-content">

            <h4 className="hero-subtitle">
                ✦ DevBoomi Digital Studio
            </h4>

            <h1>
                We Design Powerful Websites & Cinematic Videos That Make Brands Stand Out
            </h1>

            <p>
                Modern web development and high-impact video editing crafted to elevate ambitious brands.
            </p>

            <div className="hero-buttons">
                <button className="primary-btn">
                    View Our Work
                </button>

                <button className="secondary-btn">
                    Let’s Collaborate
                </button>
            </div>

        </div>
    );
}

export default HeroContent;
