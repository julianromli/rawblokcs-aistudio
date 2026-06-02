import { ArrowRight } from "@phosphor-icons/react";
import { useState, useEffect } from "react";

const slides = [
  { id: "01", title: "Limited Drops, Maximum Impact" },
  { id: "02", title: "Built for the Streets" },
  { id: "03", title: "Art Meets Attitude" },
  { id: "04", title: "Future-Ready Fashion" },
  { id: "05", title: "Community-Driven Culture" },
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(4); // 5th item "05" is active based on the image

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="px-4 md:px-8 pb-8 relative w-full pt-4">
      <div className="relative w-full h-[600px] md:h-[700px] xl:h-[800px] rounded-[32px] overflow-hidden bg-[#111]">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1920"
          alt="Community-Driven Culture"
          className="absolute inset-0 w-full h-full object-cover object-top opacity-80"
        />
        
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 lg:px-24 pb-32">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tight leading-[1.1] mb-6 font-heading">
              Community-Driven<br />Culture
            </h1>
            <p className="text-lg md:text-xl text-neutral-200 mb-10 font-medium max-w-lg">
              More than just a brand, we're a movement—connecting creatives, skaters, and trendsetters who define the streets.
            </p>
            <button className="bg-white text-black hover:bg-gray-100 transition-colors rounded-full py-2 px-3 pl-8 flex items-center space-x-6 text-sm font-semibold group h-14">
              <span>Shop now</span>
              <div className="bg-black text-white w-10 h-10 rounded-full flex items-center justify-center transform group-hover:translate-x-1 transition-transform">
                <ArrowRight size={18} weight="bold" />
              </div>
            </button>
          </div>
        </div>

        {/* Bottom Slider Indication */}
        <div className="absolute bottom-10 left-8 right-8 md:left-16 md:right-16 lg:left-24 lg:right-24 flex space-x-2 md:space-x-4">
          {slides.map((slide, index) => {
            const isActive = index === activeSlide;
            return (
              <div
                key={slide.id}
                className={`flex-1 flex flex-col hero-slider-item cursor-pointer ${isActive ? 'active' : ''}`}
                onClick={() => setActiveSlide(index)}
              >
                <div className="hero-slider-bar w-full h-0.5 mb-4 relative">
                  {isActive && (
                     <div className="absolute top-0 left-0 h-full w-full bg-white origin-left animate-[progress_5s_linear]"></div>
                  )}
                </div>
                <span className="text-white text-lg font-bold mb-1">{slide.id}</span>
                <span className="text-neutral-400 text-xs hidden md:block whitespace-nowrap overflow-hidden text-ellipsis">
                  {slide.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <style>{`
        @keyframes progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}
