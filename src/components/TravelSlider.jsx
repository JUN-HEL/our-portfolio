import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./TravelSlider.css";

const destinations = [
    {
        name: "Paris",
        desc: "The City of Light",
        img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
    },
    {
        name: "Bali",
        desc: "Tropical Paradise",
        img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    {
        name: "Dubai",
        desc: "Luxury & Future",
        img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c"
    },
];

export default function TravelSlider() {
    return (
        <div className="travel-slider">

            {/* Rotating Planet */}
            <div className="planet-bg"></div>

            <Swiper
                modules={[Pagination, EffectFade]}
                pagination={{ clickable: true }}
                effect="fade"
                speed={800}
                className="travelSwiper"
            >
                {destinations.map((place, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className="slide"
                            style={{ backgroundImage: `url(${place.img})` }}
                        >
                            <div className="overlay">
                                <h2>{place.name}</h2>
                                <p>{place.desc}</p>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
