import  { useState, useEffect } from "react";

const slidesData = [
  {
    image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=2000",
    tag: "INTELLIGENCE SYSTEM",
    title: "Modernizing the\nCoastal Horizon.",
    description: "Real-time vessel tracking and national maritime data synchronization."
  },
  {
    image: "https://images.unsplash.com/photo-1524522173746-f628baad3644?auto=format&fit=crop&q=80&w=2000",
    tag: "DATA INFRASTRUCTURE",
    title: "Built for the\nNext Generation.",
    description: "A secure, unified database for every port and terminal across the coastline."
  }
];
 
const Slides = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden lg:h-screen">
      {slidesData.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url("${slide.image}")` }}
        >
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-b from-transparent to-black/90 pointer-events-none" />
          <div className="relative z-10 flex flex-col justify-center lg:justify-end px-12 text-white h-full lg:pb-24">
            <div className="mb-8">
              <p className="text-sm font-medium tracking-wider uppercase opacity-95">{slide.tag}</p>
            </div>
            <h1 className="text-5xl font-bold leading-tight mb-6 whitespace-pre-line drop-shadow-lg">
              {slide.title}
            </h1>
            <p className="text-lg opacity-95 max-w-md drop-shadow-sm">
              {slide.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Slides;