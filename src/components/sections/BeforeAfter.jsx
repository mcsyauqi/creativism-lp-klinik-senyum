import { useState, useRef } from "react";
import { beforeAfterCases } from "../../data/content";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";

const ComparisonSlider = ({ beforeImage, afterImage, title }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-ew-resize select-none"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {/* After Image (Background) */}
      <img
        src={afterImage}
        alt={`${title} - After`}
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={beforeImage}
          alt={`${title} - Before`}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: `${100 / (sliderPosition / 100)}%`, maxWidth: "none" }}
          draggable={false}
        />
      </div>

      {/* Slider Line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize"
        style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
      >
        {/* Slider Handle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
          <svg
            className="w-6 h-6 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 9l4-4 4 4m0 6l-4 4-4-4"
            />
          </svg>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
        Before
      </div>
      <div className="absolute bottom-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
        After
      </div>
    </div>
  );
};

export const BeforeAfter = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-20 bg-background">
      <Container>
        <SectionHeader
          title="Transformasi Senyum Nyata"
          subtitle="Hasil kerja tim kami yang berbicara lebih keras dari kata-kata"
        />
        <p className="text-center text-sm text-gray-500 -mt-8 mb-12">
          *Hasil dapat bervariasi untuk setiap individu
        </p>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Slider Navigation */}
          <div className="space-y-4">
            {beforeAfterCases.map((caseItem, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ${
                  activeIndex === index
                    ? "bg-primary text-white shadow-lg"
                    : "bg-white hover:bg-gray-50"
                }`}
              >
                <h4
                  className={`font-bold text-lg mb-1 ${
                    activeIndex === index ? "text-white" : "text-secondary"
                  }`}
                >
                  {caseItem.treatment}
                </h4>
                <p
                  className={`text-sm ${
                    activeIndex === index ? "text-white/80" : "text-gray-500"
                  }`}
                >
                  {caseItem.details}
                </p>
              </button>
            ))}
          </div>

          {/* Active Case Display */}
          <div>
            <ComparisonSlider
              beforeImage={beforeAfterCases[activeIndex].beforeImage}
              afterImage={beforeAfterCases[activeIndex].afterImage}
              title={beforeAfterCases[activeIndex].treatment}
            />

            {/* Case Details */}
            <div className="mt-6 bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  {beforeAfterCases[activeIndex].treatment}
                </span>
                <span className="text-gray-500 text-sm">
                  {beforeAfterCases[activeIndex].duration}
                </span>
              </div>

              <blockquote className="text-gray-600 italic mb-4">
                "{beforeAfterCases[activeIndex].testimonial}"
              </blockquote>

              <p className="text-sm text-gray-500">
                Ditangani oleh:{" "}
                <span className="font-medium text-secondary">
                  {beforeAfterCases[activeIndex].doctor}
                </span>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default BeforeAfter;
