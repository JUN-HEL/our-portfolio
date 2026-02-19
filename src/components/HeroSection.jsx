import React from "react";
import Navbar from "./Navbar";
import HeroSlider from "./HeroSlider";
import HeroContent from "./HeroContent";


function HeroSection() {
    return (
        <section className="hero">
            <Navbar />
            <HeroSlider />
            <HeroContent />
        </section>
    );
}

export default HeroSection;
