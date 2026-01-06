import { painPoints } from "../../data/content";

const iconComponents = {
  anxiety: (
    <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="28" fill="#FEF3C7" />
      <circle cx="22" cy="26" r="4" fill="#0F172A" />
      <circle cx="42" cy="26" r="4" fill="#0F172A" />
      <path d="M22 42C22 42 27 38 32 38C37 38 42 42 42 42" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
      <path d="M16 18L24 22M48 18L40 22" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  time: (
    <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="28" fill="#DBEAFE" />
      <circle cx="32" cy="32" r="20" stroke="#0891B2" strokeWidth="3" />
      <path d="M32 18V32L40 38" stroke="#0891B2" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
  money: (
    <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="28" fill="#D1FAE5" />
      <rect x="14" y="22" width="36" height="24" rx="4" stroke="#0891B2" strokeWidth="3" />
      <circle cx="32" cy="34" r="6" stroke="#0891B2" strokeWidth="2" />
      <path d="M20 28V28.01M44 40V40.01" stroke="#0891B2" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
};

export const Empathy = () => {
  return (
    <section className="py-20" style={{ background: 'linear-gradient(180deg, #F0FDFA 0%, #ECFEFF 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>
            Kami Paham Kekhawatiran Anda
          </h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto" style={{ color: '#6B7280' }}>
            Dan kami sudah menyiapkan solusinya
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="mb-6">
                {iconComponents[point.icon]}
              </div>

              {/* Problem */}
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#0F172A' }}>
                {point.problem}
              </h3>

              {/* Solution */}
              <p className="leading-relaxed mb-6" style={{ color: '#4B5563' }}>
                {point.solution}
              </p>

              {/* Stat */}
              <div
                className="rounded-xl p-4"
                style={{ backgroundColor: 'rgba(8, 145, 178, 0.08)' }}
              >
                <p className="text-sm font-medium" style={{ color: '#0891B2' }}>
                  {point.stat}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Empathy;
