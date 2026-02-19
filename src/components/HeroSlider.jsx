import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Keyboard, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import "./HeroSlider.css";

// ✅ Vite requires leading "/"
const slides = [
    "/images/kedarnath.jpg",
    "/images/b.jpg",
    "/images/badrri.jpg",
];

function HeroSlider() {
    return (
        <Swiper
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"

            coverflowEffect={{
                rotate: 40,
                stretch: 0,
                depth: 200,
                modifier: 1,
                slideShadows: false,
            }}

            autoplay={{ delay: 4000, disableOnInteraction: false }}

            pagination={{
                clickable: true,
                dynamicBullets: true,
            }}

            keyboard={{
                enabled: true,
                onlyInViewport: true,
            }}

            loop={true}
            speed={1000}
            modules={[EffectCoverflow, Pagination, Keyboard, Autoplay]}
            className="hero-slider"
        >
            {slides.map((img, index) => (
                <SwiperSlide key={index}>
                    <div
                        className="slide"
                        style={{ backgroundImage: `url(${img})` }}
                    ></div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

export default HeroSlider;
