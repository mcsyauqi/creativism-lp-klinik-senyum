import { useState, useRef } from "react";
import { beforeAfterCases } from "../../data/content";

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
      className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-ew-resize select-none shadow-xl"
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
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            style={{ color: '#0891B2' }}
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
      <div
        className="absolute bottom-4 right-4 text-white px-3 py-1 rounded-full text-sm font-medium"
        style={{ backgroundColor: '#0891B2' }}
      >
        After
      </div>
    </div>
  );
};

export const BeforeAfter = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-20" style={{ backgroundColor: '#F0FDFA' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Transformasi Senyum Nyata
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-2" style={{ color: '#6B7280' }}>
            Hasil kerja tim kami yang berbicara lebih keras dari kata-kata
          </p>
          <p className="text-sm" style={{ color: '#9CA3AF' }}>
            *Hasil dapat bervariasi untuk setiap individu
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Slider Navigation */}
          <div className="space-y-4 order-2 lg:order-1">
            {beforeAfterCases.map((caseItem, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-full text-left p-4 rounded-2xl transition-all duration-300 ${
                  activeIndex === index
                    ? "text-white shadow-lg"
                    : "bg-white hover:bg-gray-50 shadow-md"
                }`}
                style={activeIndex === index ? { backgroundColor: '#0891B2' } : {}}
              >
                <h4
                  className="font-bold text-lg mb-1"
                  style={{ color: activeIndex === index ? 'white' : '#0F172A' }}
                >
                  {caseItem.treatment}
                </h4>
                <p
                  className="text-sm"
                  style={{ color: activeIndex === index ? 'rgba(255,255,255,0.8)' : '#6B7280' }}
                >
                  {caseItem.details}
                </p>
              </button>
            ))}
          </div>

          {/* Active Case Display */}
          <div className="order-1 lg:order-2">
            <ComparisonSlider
              beforeImage={beforeAfterCases[activeIndex].beforeImage}
              afterImage={beforeAfterCases[activeIndex].afterImage}
              title={beforeAfterCases[activeIndex].treatment}
            />

            {/* Case Details */}
            <div className="mt-6 bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <span
                  className="px-3 py-1 rounded-full text-sm font-medium"
                  style={{ backgroundColor: 'rgba(8, 145, 178, 0.1)', color: '#0891B2' }}
                >
                  {beforeAfterCases[activeIndex].treatment}
                </span>
                <span className="text-sm" style={{ color: '#6B7280' }}>
                  {beforeAfterCases[activeIndex].duration}
                </span>
              </div>

              <blockquote className="italic mb-4" style={{ color: '#4B5563' }}>
                "{beforeAfterCases[activeIndex].testimonial}"
              </blockquote>

              <p className="text-sm" style={{ color: '#6B7280' }}>
                Ditangani oleh:{" "}
                <span className="font-medium" style={{ color: '#0F172A' }}>
                  {beforeAfterCases[activeIndex].doctor}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
