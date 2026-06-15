import React, { useEffect, useState } from "react";
import { arr } from "../assets/imageExport";

const AUTO_PLAY_MS = 4000;

const Carousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % arr.length);
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + arr.length) % arr.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % arr.length);
  };

  return (
    <section className="mx-auto w-full max-w-screen-xl px-2 py-6 md:px-4">
      <div className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {arr.map((image, index) => (
            <div className="w-full flex-shrink-0" key={image}>
              <img
                src={image}
                alt={`Featured shoe ${index + 1}`}
                className="h-[240px] w-full object-cover sm:h-[340px] lg:h-[460px]"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={showPrevious}
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-xl text-slate-900 shadow transition hover:bg-white"
          aria-label="Previous slide"
        >
          {"<"}
        </button>

        <button
          type="button"
          onClick={showNext}
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-xl text-slate-900 shadow transition hover:bg-white"
          aria-label="Next slide"
        >
          {">"}
        </button>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-slate-900/25 px-3 py-2 backdrop-blur-sm">
          {arr.map((_, index) => (
            <button
              type="button"
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2.5 w-2.5 rounded-full transition ${
                index === activeIndex ? "bg-white" : "bg-white/45"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Carousel;
