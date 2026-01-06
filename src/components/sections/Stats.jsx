import { useState, useEffect, useRef } from "react";
import { stats } from "../../data/content";

const CounterAnimation = ({ value }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  // Parse the value to get numeric part
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, "")) || 0;
  const prefix = value.match(/^[^0-9]*/)?.[0] || "";
  const valueSuffix = value.match(/[^0-9.]*$/)?.[0] || "";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = numericValue / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(increment * currentStep);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isVisible, numericValue]);

  const displayValue =
    numericValue % 1 !== 0 ? count.toFixed(1) : Math.floor(count).toLocaleString();

  return (
    <span ref={ref}>
      {prefix}
      {displayValue}
      {valueSuffix}
    </span>
  );
};

export const Stats = () => {
  return (
    <section
      className="py-20"
      style={{ background: 'linear-gradient(135deg, #0891B2 0%, #155E75 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
                <CounterAnimation value={stat.value} />
              </div>
              <p className="text-sm md:text-base" style={{ color: 'rgba(255,255,255,0.8)' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
